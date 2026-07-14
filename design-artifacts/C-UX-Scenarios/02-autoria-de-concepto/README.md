# Scenario 02: 02 Autoría de Concepto

**Description:** El Administrador Global de Nómina crea y edita la definición canónica de un concepto con formulario guiado y disclosure progresivo por modo.

**Trigger Map:** [Link to trigger map]()

---

## Pages

| # | Page | File | Status |
|---|------|------|--------|
| 01 | 01 Nuevo concepto | [01-nuevo-concepto.md](01-nuevo-concepto/01-nuevo-concepto.md) | Complete |
| 02 | 02 Editar concepto | [02-editar-concepto.md](02-editar-concepto/02-editar-concepto.md) | Complete |

---

## Notes

- Add pages with: `node src/scripts/wds-init-page.js --scenario "02 Autoría de Concepto" --page "01 Start"`
- Update navigation after adding pages: `node src/scripts/wds-nav.js --scenario "02 Autoría de Concepto"`
- Validate pages: `node src/scripts/wds-validate.js --scenario "02 Autoría de Concepto"`
