# Constitution

Principles every feature, plan and line of code must respect. Changing one needs the owner's approval and a note in the change log below.

1. **The counter never stops.** Billing, printing and taking payment work without internet. No sale waits for a server.
2. **Stock and money are ledgers.** Every change is a new dated entry with a user, a reason and a source document. Balances are calculated from entries. Posted entries are reversed, never edited or deleted.
3. **Money is exact.** Amounts are held in whole paise, never floating-point numbers. The rounding rule is written down once and used everywhere.
4. **Tax is data, not code.** GST rates and rules are configurable and carry effective dates. An old invoice always reprints with the rates it was issued under.
5. **Access is checked where data changes.** Hiding a button is not a permission. Sensitive actions are recorded in the audit log.
6. **Speed is a requirement.** The success criteria in each spec are tested on modest hardware with a realistic catalogue, not on a developer's machine.
7. **The shop owns its data.** Full export is always available, including after a subscription ends. Customer data is collected only for a stated purpose.
8. **One shop today, many tomorrow.** Every record belongs to a business and a location from the first release, even though multi-branch screens come later.
9. **No AI features.** Nothing in scope may depend on an AI model. Purchase entry, reordering and product descriptions have complete manual workflows.
10. **Original work.** We match useful capabilities. We do not copy Retail Daddy's name, logo, text, images, screen designs or code.
11. **Specs come first.** Each requirement has a testable outcome, and each test names the requirement it proves.
12. **Start simple.** Build the smallest version that satisfies the spec. Leave out anything no spec asks for.

## Quality gates

| Gate | Passes when |
|---|---|
| Spec to Plan | No open question blocks the feature, and the owner has approved the spec |
| Plan to Tasks | The plan covers every requirement in the release and breaks no principle above |
| Tasks to Done | Every acceptance scenario passes, success criteria are measured, and the spec matches what was built |

## Change log

- 2026-12-31: first draft
