# Scenario 01: 01 Catálogo de Conceptos

**Description:** Un usuario autenticado navega el catálogo global de conceptos de nómina: lista, búsqueda, filtros y estado resuelto por compañía.

**Trigger Map:** [Link to trigger map]()

---

## Pages

| # | Page | File | Status |
|---|------|------|--------|
| 01 | 01 Lista de conceptos | [01-lista-de-conceptos.md](01-lista-de-conceptos/01-lista-de-conceptos.md) | Complete |

---

## Notes

- Add pages with: `node src/scripts/wds-init-page.js --scenario "01 Catálogo de Conceptos" --page "01 Start"`
- Update navigation after adding pages: `node src/scripts/wds-nav.js --scenario "01 Catálogo de Conceptos"`
- Validate pages: `node src/scripts/wds-validate.js --scenario "01 Catálogo de Conceptos"`
