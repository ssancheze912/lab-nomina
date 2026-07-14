## Spec Acceptance Criteria Coverage (AC-001 … AC-018)

Each of the 18 acceptance criteria from `conceptos-input-specs.md` is reflected in at least one story:

| Spec AC | Description | Epic | Story(ies) |
|---|---|---|---|
| AC-001 | Create basic concept (HTTP 201) | 1-1 | 1-1.03 |
| AC-002 | Unique `code` required | 1-2 | 1-2.01 |
| AC-003 | One concept per single-instance mode | 1-2 | 1-2.02 |
| AC-004 | Earning-only nature/mode restriction | 1-2 | 1-2.03 |
| AC-005 | Deduction-only nature/mode restriction | 1-2 | 1-2.03 |
| AC-006 | Mode 3 mandatory grouping | 1-2 | 1-2.04 |
| AC-007 | Mode 60 uniqueness by product type | 1-2 | 1-2.05 |
| AC-008 | Mode 6 uniqueness by health modality | 1-2 | 1-2.05 |
| AC-009 | Mode 16 uniqueness by pension modality | 1-2 | 1-2.05 |
| AC-010 | Non-critical edits without reference check | 1-3 | 1-3.03 |
| AC-011 | Block critical edit with active reference | 1-3 | 1-3.02 |
| AC-012 | Watched-field list & ~35 reference entities | 1-3 | 1-3.01 |
| AC-013 | Activate concept per company | 1-4 | 1-4.02 |
| AC-014 | Deactivate concept per company | 1-4 | 1-4.03 |
| AC-015 | Company-filtered list (override-then-base) | 1-4 | 1-4.04 |
| AC-016 | `is_base_mode_0` calculated automatically | 1-1 | 1-1.03, 1-1.04 |
| AC-017 | Mode 7 proportional-grouping consistency | 1-2 | 1-2.06 |
| AC-018 | Non-negative decimal fields | 1-2 | 1-2.07 |

**Result:** All 18 spec ACs (AC-001 … AC-018) are covered. No spec AC is left without a supporting story.
