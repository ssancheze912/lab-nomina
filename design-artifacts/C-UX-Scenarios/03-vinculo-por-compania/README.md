# Scenario 03: 03 Vínculo por Compañía

**Description:** Un usuario con contexto de compañía activa o desactiva conceptos para su empresa mediante el override IsActive, sin tocar la definición global.

**Trigger Map:** [Link to trigger map]()

---

## Pages

| # | Page | File | Status |
|---|------|------|--------|
| 01 | 01 Estado por empresa | [01-estado-por-empresa.md](01-estado-por-empresa/01-estado-por-empresa.md) | Complete |

---

## Notes

- Add pages with: `node src/scripts/wds-init-page.js --scenario "03 Vínculo por Compañía" --page "01 Start"`
- Update navigation after adding pages: `node src/scripts/wds-nav.js --scenario "03 Vínculo por Compañía"`
- Validate pages: `node src/scripts/wds-validate.js --scenario "03 Vínculo por Compañía"`
