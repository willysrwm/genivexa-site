# GeniVexa Evaluation Lab

## Purpose

Turn product research into reproducible, decision-useful evidence. The lab exists to help a reader choose a solution for a defined job—not to produce generic star ratings or promotional rankings.

**Publication rule:** no product is described as tested or validated until the corresponding evidence record is complete and reviewed.

## Evidence states

| State | Minimum evidence | Public wording |
|---|---|---|
| Listed | Provider identified; official product URL recorded | Listed |
| Evaluated | Official documentation, plans, terms, privacy/security claims and limitations reviewed for a named use case | Evaluated for [use case] |
| Tested | A practical test was run and its setup, steps, observations and limitations were recorded | Tested on [date] for [scenario] |
| Validated | Test results meet pre-declared success criteria and are independently checked against the record | Validated for [specific use case and conditions] |

These states are not universal quality grades. A product can perform well for one scenario and poorly for another. Affiliate status is not evidence and must never change the result or shortlist order.

## Standard workflow

1. **Define the job.** Describe the user, task, desired outcome, current workflow, constraints, budget, technical level and data sensitivity.
2. **Research primary sources.** Start with provider documentation, pricing, terms, privacy policy, security documentation, supported integrations and release notes. Record access dates and URLs.
3. **Assess suitability and risk.** Identify required plan, setup effort, data handling, regional availability, export/cancellation constraints, lock-in and hidden costs.
4. **Write the test plan before testing.** State the hypothesis, environment, test data, steps, success criteria and stop conditions. Do not adjust criteria after seeing results without documenting why.
5. **Run the test.** Use dummy or non-sensitive data. Record product version/plan, date, environment, exact steps, elapsed time, errors and screenshots or other evidence where permitted.
6. **Repeat where practical.** Repeat critical steps at least twice. Separate reproducible behavior from one-off observations.
7. **Compare and conclude.** Explain who benefits, who should avoid it, alternatives, limitations and confidence level. Never convert missing evidence into a positive claim.
8. **Review before publication.** A second reviewer checks source freshness, arithmetic, evidence links, affiliate disclosures, wording and whether conclusions match the record.
9. **Recheck time-sensitive facts.** Revisit pricing, plan limits, integrations and material product claims before publication and on a scheduled review.

## Test design rules

- Use a realistic, narrow scenario rather than a vague “overall quality” test.
- Define success criteria before the run. Examples: task completed, required fields preserved, output exportable, no critical errors, and total setup time below a pre-set limit.
- Use the same scenario and scoring rubric when comparing competing products.
- Record the plan and any trial restrictions; do not imply a free-tier result applies to paid tiers.
- Distinguish observed facts, provider claims, reviewer judgment and unknowns.
- Never enter customer, medical, financial, credential or other sensitive data into a test account.
- Do not bypass paywalls, access controls, rate limits or terms of service.
- Do not publish screenshots containing personal data, tokens, account identifiers or private workspace content.
- If a feature cannot be tested safely or without a paid plan, mark it **Not tested** and explain why.

## Scoring rubric (optional; never a substitute for evidence)

Score only criteria relevant to the defined job. Use 1–5 and include a short evidence note for every score.

- Task fit and output quality
- Ease of setup and learning
- Reliability and error recovery
- Integration and portability
- Privacy/security transparency
- Total cost for the scenario
- Accessibility and support

Do not calculate a single overall score unless weights are declared before testing and justified for the target user. Show important trade-offs instead of hiding them in an average. Mark unavailable evidence as **Not assessed**, not zero.

## Required test record

Copy `TEST-RECORD-TEMPLATE.md` for every product/scenario. Keep source links, evidence files and reviewer notes together. Each record must include:

- Product, provider, official URL and affiliate relationship (if any)
- Test ID, reviewer, test date, product version, plan and region
- User profile and exact use case
- Hypothesis and pre-declared success criteria
- Hardware, browser/OS, integrations and test-data description
- Numbered test steps and expected result
- Actual observations, timings, errors and repeatability
- Costs, limits, setup effort and data/export behavior
- Privacy/security review and unresolved questions
- Evidence links or filenames, with sensitive data removed
- Limitations, conclusion, confidence and next review date
- Reviewer's sign-off

## Publication checklist

- [ ] The page states the exact use case and date.
- [ ] Every material factual claim has a primary source or test evidence.
- [ ] Plan, region, trial and version are stated where relevant.
- [ ] Provider claims are labelled as provider claims.
- [ ] Observed results are separated from interpretation.
- [ ] Important failures and limitations are not omitted.
- [ ] Competitors were tested on equivalent scenarios, or the comparison says otherwise.
- [ ] Affiliate relationship is disclosed clearly.
- [ ] Affiliate status did not affect scoring, evidence status or ordering.
- [ ] No sensitive data, private screenshots or unsupported superlatives appear.
- [ ] A reviewer has checked the record and the public wording.

## First pilot: Make automation scenario (proposed, not yet tested)

**Why this candidate:** Make is a confirmed GeniVexa affiliate partner and workflow automation is a core problem area. Choosing it allows a concrete test of a common small-business task. The partnership is disclosed but does not confer a favorable result.

**Scenario:** capture a fictional enquiry from a form, add the structured record to a spreadsheet, and send a notification email. Use dummy names and addresses only.

**Questions to answer:**
1. Can a new user build the workflow from official documentation without custom code?
2. Are required fields mapped accurately and consistently?
3. What happens when a field is missing or a downstream step fails?
4. Can the workflow be inspected, retried and safely disabled?
5. What are the operations/credits consumed by a normal run and a failed run?
6. Which features or limits require a paid plan?
7. What data is sent to each connected service, and what controls are available?

**Pre-declared acceptance criteria:**
- A valid dummy enquiry creates exactly one correctly mapped spreadsheet row.
- A notification is sent with the correct non-sensitive fields.
- A repeated submission does not silently create unintended duplicates, or the limitation is documented.
- A failed downstream step is visible and recoverable without data loss, or the limitation is documented.
- The workflow can be disabled and test data removed.
- Actual operation consumption and plan restrictions are recorded from the account UI.

**Stop conditions:** unexpected real-world emails, any exposure of real personal data, unexplained duplicate actions, unexpected charges, or a permission request broader than the test requires. Stop and record the issue rather than continuing.

**Current status:** test plan drafted only. No practical run has been performed. Do not publish this pilot as Tested or Validated until a completed record has been reviewed.
