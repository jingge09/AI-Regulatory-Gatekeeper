# Usability testing protocol

**Status:** Proposed protocol; no participants have been recruited or tested.  
**Target:** 3–5 actual target users for a formative pilot, not a representative study.  
**Estimated session:** 20 minutes, remote or in person.  
**Facilitator:** Project applicant. Do not imply Mozilla funding, endorsement or partnership.

## 1. Purpose

Learn whether target users can understand the simulator’s scope, distinguish statutory rule mapping from assumptions, interpret the synthetic burden comparison without treating it as a safety or exclusion result, and identify missing inputs or useful policy questions. This is a small usability pilot; it cannot establish population-level views, policy impact or market effects.

## 2. Participant screening

Recruit 3–5 people who are adults and have direct experience in at least one group:

- open-source model maintainer or model-development contributor;
- small AI developer, startup or independent technical builder;
- nonprofit or public-interest AI practitioner;
- academic/policy researcher who studies AI governance, standards or regulation.

Aim for perspectives from at least three groups, and include varied organization sizes or regions where feasible. Do not recruit people solely because they are likely to support the project. Ask only for role-level information, not employer-confidential facts. Participation must be voluntary; there is no claim of any existing participant or partner.

## 3. Before recruiting

- If the activity is for scholarly research, publication, generalizable findings or the applicant’s university work, ask FIU’s human-subjects office whether review or a determination is required before contacting participants. Do not make the determination yourself.
- Prepare the plain-language introduction below and obtain consent before taking notes or recording. Recording is not required; default is no audio/video recording.
- Do not collect real company compute, revenue, compliance-cost or customer information. Keep scenarios fictional.
- Provide an accessible way to participate, including keyboard navigation and alternatives to speaking aloud.
- Decide on a secure retention/deletion period before starting. Keep contact details separately from feedback, if any are needed to schedule a session.

## 4. Invitation email (English)

**Subject:** 20-minute feedback request — open AI regulation simulator

Hi [Name],

I’m developing AI Regulatory Gatekeeper, an early, local prototype for exploring how selected EU AI Act duties and hypothetical costs appear across different types of model developers. It is a research tool, not compliance advice. The example organizations and cost figures are invented.

Would you be willing to spend about 20 minutes trying a few tasks and telling me what is clear, confusing, useful or missing? Participation is voluntary. I will not record the session or publish identifying comments without separate permission. You can skip any question or stop at any time. I am seeking candid feedback, including reasons the tool may not be useful.

If you are interested, please reply with a time that works and a broad role category (for example, open-source maintainer or policy researcher). Please do not send confidential organizational information.

Thank you,  
[Your name]

## 5. Opening script and consent

“Thank you for considering this. I am testing the prototype, not you. The rules are simplified, the profiles and costs are invented, and the tool is not legal advice. I would like to take anonymous notes about task completion and your comments. You may skip anything or stop at any time. May I take notes? Separately, may I retain de-identified feedback? Separately, may I quote a comment anonymously? I will not record audio or video unless you explicitly agree in advance. Please do not share confidential information.”

Record each consent separately in `feedback_template.csv`. If a person declines note-taking or retention, do not record their comments. Ask separately for permission before using any quote.

## 6. Session steps and tasks (about 20 minutes)

1. **First impression (2 min):** Ask the person to explain what they think the tool does and who it is for.
2. **Profile comparison (4 min):** “Compare the small-company profile under baseline and alternative. What changed? What do you think the chart’s percentages mean?”
3. **Rule and exception (4 min):** “Select the open-weights research profile. Find which Article 53 duties remain. Change one open-source condition and explain what changes.”
4. **Safety boundary (3 min):** “If the alternative shows a lower cost, what—if anything—can you infer about safety? What additional evidence would you need?”
5. **Uncertainty and source trace (3 min):** “Adjust the compute margin. Does the trigger change across endpoints? Find the legal source for one displayed duty.”
6. **Reproducibility (2 min):** “Export the scenario. What would you expect someone else to need to reproduce the same comparison?”
7. **Reflection (2 min):** Ask what decision this could help with, what is misleading or missing, and whether they would use it again.

Do not coach during a task. If help is required, offer a neutral hint and record the task as assisted. Stop if the participant is uncomfortable.

## 7. Feedback questionnaire

After tasks, ask:

1. In your own words, what is the tool designed to help someone explore?
2. Which result did you find easiest to understand? Why?
3. Which result, assumption or legal label was confusing or potentially misleading?
4. Does the interface make clear that costs are hypothetical and not observed market effects? What gave you that impression?
5. Does it make clear that lower costs do not establish equivalent safety? Please explain what you think it does and does not say.
6. How useful would this tool be for your work? (1 = not useful; 5 = very useful.) Why?
7. How easy was it to complete the tasks? (1 = very difficult; 5 = very easy.)
8. What important actor, rule, jurisdiction or type of evidence is missing?
9. Would you use or recommend this tool again? Why or why not?
10. Is there anything you would like removed from your notes or not quoted?

## 8. Recording and analysis

Use random IDs such as `P01`; do not include names, emails, employers or exact job titles. Record each task as independent / assisted / not completed, then separately capture useful, critical and ambiguous comments. Do not convert a small convenience sample into representative percentages. Report denominator and numerator for task outcomes and medians for ordinal ratings, if any. Preserve negative feedback and note participant count, recruitment path, role categories and study limitations.

Store the CSV in a restricted location. Delete scheduling emails separately from research notes. Before publication, check consent and relevant ethics guidance; remove any details that could identify a participant through a rare role or quotation.

## 9. Pre-registered iteration triggers

- If any participant interprets a lower cost as proof of equal or higher safety, strengthen the display and retest it.
- If any participant mistakes synthetic costs for observed company costs, revise labels and test again.
- If users cannot find a provision source or distinguish law from an input assumption, revise traceability before adding features.
- Record all changes in the changelog and label whether a change was prompted by feedback, legal review, accessibility review or engineering review.

These are planned decision rules; none has yet been observed or achieved.
