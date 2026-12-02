"""Source-level accessibility regression checks; not a substitute for assistive-tech review."""
from html.parser import HTMLParser
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]

def relative_luminance(color):
    channels=[int(color[i:i+2],16)/255 for i in (1,3,5)]
    linear=[v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in channels]
    return .2126*linear[0]+.7152*linear[1]+.0722*linear[2]

def contrast(foreground, background):
    a,b=relative_luminance(foreground),relative_luminance(background)
    return (max(a,b)+.05)/(min(a,b)+.05)

class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.ids=set(); self.labels=set(); self.controls=[]; self.headings=[]; self.landmarks=set(); self.links=[]; self.buttons=[]; self.stack=[]
    def handle_starttag(self, tag, attrs):
        a=dict(attrs); self.stack.append([tag,a,""])
        if a.get('id'): self.ids.add(a['id'])
        if tag=='label' and a.get('for'): self.labels.add(a['for'])
        if tag in ('input','select','textarea') and a.get('type')!='hidden': self.controls.append((tag,a,any(parent[0]=='label' for parent in self.stack)))
        if re.fullmatch(r'h[1-6]',tag): self.headings.append(int(tag[1]))
        if tag in ('main','nav','header','footer'): self.landmarks.add((tag,a.get('aria-label')))
        if tag=='a': self.links.append(a)
    def handle_data(self,data):
        if self.stack: self.stack[-1][2]+=data
    def handle_endtag(self,tag):
        if not self.stack:return
        item=self.stack.pop()
        if item[0]=='button': self.buttons.append((item[1],item[2].strip()))
        if item[0]=='label':
            for child_tag, attrs, _ in self.stack:
                if child_tag=='input' and attrs.get('id'): self.labels.add(attrs['id'])

class AccessibilityStatic(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.html=(ROOT/'index.html').read_text(); cls.parser=Page(); cls.parser.feed(cls.html)
    def test_landmarks_and_one_main_heading(self):
        self.assertEqual(self.parser.headings.count(1),1)
        self.assertTrue(any(x[0]=='main' for x in self.parser.landmarks))
        self.assertTrue(any(x[0]=='nav' and x[1] for x in self.parser.landmarks))
    def test_inputs_have_explicit_or_wrapping_labels(self):
        for tag,attrs,wrapped in self.parser.controls:
            if attrs.get('type')=='checkbox' and not attrs.get('id'):
                self.assertTrue(attrs.get('aria-label') or attrs.get('aria-labelledby'))
                continue
            control_id=attrs.get('id')
            self.assertTrue(control_id, f'{tag} lacks id: {attrs}')
            self.assertTrue(control_id in self.parser.labels or wrapped or attrs.get('aria-label') or attrs.get('aria-labelledby'), f'{control_id} lacks label')
    def test_focus_and_dynamic_result_live_regions_exist(self):
        css=(ROOT/'styles.css').read_text()
        self.assertIn(':focus-visible',css)
        self.assertIn('prefers-reduced-motion',css)
        self.assertIn('aria-live="polite"',self.html)
        self.assertIn('role="alert"',self.html)
    def test_no_empty_controls_and_external_links_are_safe(self):
        for attrs,text in self.parser.buttons:
            self.assertTrue(text or attrs.get('aria-label') or attrs.get('title'), 'Button has no accessible name')
        for attrs in self.parser.links:
            if attrs.get('target')=='_blank': self.assertIn('noreferrer',attrs.get('rel',''))
    def test_no_horizontal_layout_min_width_or_mozilla_brand_mark(self):
        css=(ROOT/'styles.css').read_text()
        self.assertNotRegex(css,r'body\s*\{[^}]*min-width')
        self.assertNotIn('mozilla-logo',self.html.lower())
        self.assertIn('no Mozilla affiliation or endorsement implied',self.html)
    def test_muted_small_text_palette_meets_normal_text_contrast_on_white(self):
        css=(ROOT/'styles.css').read_text()
        palette=['#60717c','#5d6f78','#586b74','#596b75','#596d76']
        for color in palette:
            self.assertIn(color,css)
            self.assertGreaterEqual(contrast(color,'#ffffff'),4.5, color)
        self.assertNotRegex(css,r'#(?:71818a|6b7c85|77868d|6c7b83|6b7b84)\b')

if __name__=='__main__': unittest.main(verbosity=2)
