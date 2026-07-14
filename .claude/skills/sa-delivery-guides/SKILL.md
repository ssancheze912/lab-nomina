---
name: sa-delivery-guides
description: Consolidate the per-feature user-guide documents indexed in the mcp-siesa-docs MCP into ONE coherent, end-user friendly guide per project — a folder of linked Spanish markdown files with a central index. Use this skill when a delivery team member needs to turn the scattered per-feature user guides of a project into a single navigable end-user manual. Always trigger on /sa-delivery-guides. Also trigger when the user says "generar guía de entrega", "consolidar guías de usuario", "guía para el cliente", "documentación de entrega para [project]", "guía consolidada de usuario final", "guía para usuario final", or describes wanting to merge the indexed per-feature user guides into one coherent manual a non-technical client can read.
---

# Delivery Agent Guides — Consolidador

Toma las guías de usuario **por feature** de un proyecto (que viven en el RAG y se consultan vía el MCP `mcp-siesa-docs`) y produce **una guía de usuario final consolidada y coherente**: una **carpeta con el nombre del proyecto** que contiene varios archivos Markdown enlazados entre sí y un `index.md` central que actúa como tabla de contenidos.

El resultado **no** es un solo documento gigante ni una copia 1:1 de cada feature. Es un manual **sintetizado**: se agrupan features afines en capítulos temáticos, se unifican los conceptos repetidos (acceso, navegación, glosario, FAQ) y se redacta una narrativa continua en español, para usuario final no técnico.

**El MCP es la única fuente de contenido. No se escanea el sistema de archivos local.**

---

## Herramientas del MCP disponibles (úsalas tal cual)

El servidor `mcp-siesa-docs` expone **solo tres** herramientas. **No existe `get_document`** — no la llames.

- `list_collections()` → inventario de colecciones. La colección indexada es **`siesa-docs`** (el nombre `mcp-siesa-docs` es el del servidor, no el de la colección).
- `list_projects()` → proyectos indexados con banderas `has_user_guide`, `has_technical_knowledge` y `document_count`. **Esta es la fuente para saber qué proyectos tienen guías de usuario.**
- `search_docs({ query, top_k, filter })` → recuperación híbrida que devuelve **chunks** relevantes (máx. `top_k` = 50). `filter` es un diccionario opcional de pares string→string (p. ej. `{ "project": "<proyecto>" }`).

> ⚠️ Como no hay `get_document`, el contenido de cada guía se reconstruye **a partir de chunks** vía `search_docs`. Por eso se hacen varias búsquedas temáticas con `top_k` alto, en vez de una sola.

---

## Flujo

### Paso 1: Descubrir proyectos con guías de usuario (automático)

Apenas se invoca la skill, sin preguntar primero:

1. **Saluda con un mensaje de bienvenida** antes de cualquier llamada técnica. Una sola frase cálida y no técnica, p. ej.:
   > 👋 Bienvenido al generador de Guías de Usuario de Siesa. Voy a consultar los proyectos disponibles y te dejaré elegir uno para construir su manual de usuario final.

   No narres las llamadas al MCP ("voy a cargar las herramientas", "llamando a list_collections…"). Mantén el tono de cara al usuario: limpio y orientado a negocio.
2. `list_collections()` para confirmar que **`siesa-docs`** está disponible.
3. `list_projects()` y filtra los que tengan **`has_user_guide: true`**.
4. Presenta los proyectos usando la herramienta **`AskUserQuestion`** (menú con selección por flechas, el usuario no escribe su opción):
   - `header`: "Proyecto"
   - `question`: "¿Para cuál proyecto quieres generar la guía consolidada de usuario final?"
   - `options`: una por cada proyecto con `has_user_guide: true`. El `label` es **solo el nombre del proyecto** (sin conteos ni datos técnicos). El `description` puede ser una frase breve y no técnica (p. ej. "Guía de usuario final del sistema {proyecto}").
   - `multiSelect`: false
   - **Nunca** muestres el número de fragmentos ni `document_count` — es un dato técnico que no le interesa al usuario.
5. Toma la respuesta del menú como el proyecto seleccionado.

Si ninguno califica, dilo claramente ("No encontré proyectos con guías de usuario indexadas en el MCP") y detente (no presentes el menú).

---

### Paso 2: Mapear las guías por feature del proyecto

Objetivo: saber qué features/áreas cubre el proyecto, recuperando los chunks de sus guías de usuario.

1. Lanza un barrido de `search_docs` con `filter: { "project": "<proyecto>" }` y `top_k: 50`. Usa varias consultas amplias en español para maximizar cobertura, por ejemplo:
   - `"guía de usuario funcionalidades del sistema"`
   - `"cómo se usa pasos flujos de trabajo"`
   - `"preguntas frecuentes y solución de problemas"`
2. De los resultados, quédate **solo con chunks de guías de usuario** (su `path`/origen está bajo `user-guide/`). Ignora chunks de specs técnicas, arquitectura, stories o épicas aunque aparezcan.
3. Construye la lista de **features/áreas** detectadas (agrupa los chunks por su documento/feature de origen). Conserva los `path` de origen — los citarás al final.

Si el barrido devuelve muy pocos chunks, repite con consultas más específicas por nombre de feature detectado.

---

### Paso 3: Diseñar la estructura del manual (capítulos)

Aplica una arquitectura de información orientada a la **necesidad del usuario** (Diátaxis simplificado), no un archivo por feature suelto:

1. **Agrupa las features afines en capítulos temáticos.** Ejemplo (ilustrativo, depende del proyecto): "Suscripciones y planes", "Saldos y consumo", "Facturación y pagos", "Portal y notificaciones".
2. Define el conjunto de archivos a crear. Estructura recomendada (ajústala al tamaño real del proyecto):
   - `index.md` — portada + tabla de contenidos enlazada
   - `01-introduccion.md` — qué es el sistema y para qué sirve
   - `02-primeros-pasos.md` — acceso, primer ingreso, navegación general
   - `03-{area-1}.md`, `04-{area-2}.md`, … — un archivo por capítulo temático
   - `NN-solucion-de-problemas.md`
   - `NN-preguntas-frecuentes.md`
   - `NN-glosario.md`
3. **Mantén la cantidad de archivos manejable**: agrupa, no generes un archivo por cada feature. Si dos features son pequeñas y relacionadas, van en el mismo capítulo.
4. Muestra al usuario el plan de capítulos propuesto **en una línea por archivo** y continúa (no requiere aprobación explícita salvo que el usuario quiera ajustar).

> ❌ **Nunca** generes un único archivo monolítico (`delivery-guide.md`) con todo el contenido. El entregable es **siempre** la carpeta con varios archivos enlazados. Un solo documento gigante es justo el comportamiento a evitar.

---

### Paso 4: Generar los archivos del manual

Para **cada capítulo temático**, antes de redactar, recupera su contenido con `search_docs` enfocado (consulta con el nombre del área/feature, `filter` del proyecto, `top_k` alto). Luego escribe el archivo `.md` en español, con contenido **coherente y sintetizado** (no copiado por feature).

**Contenido a conservar y reescribir en lenguaje sencillo:**
- Nombre y propósito de cada funcionalidad
- Flujos paso a paso
- Conceptos clave y definiciones (simplificadas)
- Solución de problemas y FAQ
- Advertencias (⚠️) — reformula sin detalle técnico; conserva la implicación práctica

**Contenido a transformar:**
- Diagramas Mermaid → reescríbelos como una o dos frases que describan el flujo. **Nunca emitas sintaxis Mermaid.**

**Contenido a omitir:**
- Placeholders `📸 [Screenshot: ...]`
- Referencias de trazabilidad `[Source: FX Story Y.Z]`
- Tablas de índice de capturas
- Nombres de componentes de implementación (ContactManager, EmptyState, ErrorPanel, etc.) — describe el comportamiento
- Pies `*Generado: ...`

**Coherencia entre archivos (clave de la consolidación):**
- Los conceptos y términos repetidos en varias features se explican **una sola vez** (en `01-introduccion.md` o en `glosario.md`) y los capítulos los referencian con un enlace relativo.
- El acceso/login/navegación va **una vez** en `02-primeros-pasos.md`, no en cada capítulo.
- FAQ y Solución de Problemas se **fusionan** de todas las features en sus archivos únicos, sin repetir preguntas.
- Cada archivo enlaza al anterior/siguiente y de vuelta al `index.md` con enlaces relativos Markdown.

**Plantilla de un archivo de capítulo:**
```markdown
---
project: {proyecto}
chapter: {nombre del capítulo}
generated_date: {YYYY-MM-DD}
audience: Usuario final no técnico
sources:
  - {mcp-path-1}
  - {mcp-path-2}
---

[⬅️ Índice](index.md)

# {Nombre del Capítulo}

## {Funcionalidad 1}

### ¿Qué es?
Un párrafo. Descripción simple.

### ¿Para qué sirve?
El beneficio práctico para el usuario.

### ¿Cómo se usa?
Pasos numerados. Una acción clara por paso.
Incluye advertencias en línea (⚠️ ...) justo antes del paso que puede causar un problema.

## {Funcionalidad 2}
(misma estructura)

---
[⬅️ Anterior]({archivo-anterior}.md) · [Índice](index.md) · [Siguiente ➡️]({archivo-siguiente}.md)
```

**Plantilla de `index.md`:**
```markdown
---
project: {proyecto}
generated_date: {YYYY-MM-DD}
audience: Usuario final no técnico
type: indice-consolidado
sources:
  - {mcp-path-1}
  - {mcp-path-2}
---

# Guía de Usuario de {Proyecto}

Manual de usuario final. Esta guía reúne, de forma coherente, toda la documentación de uso del sistema.

## ¿Qué es {Proyecto}?
2-3 frases. Qué hace y para quién es. Sin términos técnicos.

## Contenido

1. [Introducción](01-introduccion.md)
2. [Primeros Pasos](02-primeros-pasos.md)
3. [{Capítulo temático 1}](03-{area-1}.md)
4. [{Capítulo temático 2}](04-{area-2}.md)
...
N. [Solución de Problemas](NN-solucion-de-problemas.md)
N. [Preguntas Frecuentes](NN-preguntas-frecuentes.md)
N. [Glosario](NN-glosario.md)
```

**Guías de redacción:**
- Lector cómodo con un smartphone pero sin formación en software.
- Voz activa, instrucciones directas: "Haz clic en...", "Escribe...", "Selecciona..."
- Frases cortas. Si una frase necesita una coma para explicar un concepto técnico, reescríbela.
- Si un concepto no aporta valor práctico al usuario final, elimínalo.

---

### Paso 5: Guardar y confirmar

Guarda todo en la carpeta del proyecto:
```
_bmad-output/documentation-artifacts/delivery-guides/{proyecto}/
├── index.md
├── 01-introduccion.md
├── 02-primeros-pasos.md
├── 03-{area-1}.md
├── ...
├── NN-solucion-de-problemas.md
├── NN-preguntas-frecuentes.md
└── NN-glosario.md
```

Crea la carpeta si no existe.

Luego confirma:
```
Guía consolidada guardada en: _bmad-output/documentation-artifacts/delivery-guides/{proyecto}/

Archivos generados:
  - index.md
  - 01-introduccion.md
  - 02-primeros-pasos.md
  - {capítulos...}
  - NN-glosario.md

Capítulos / features incluidos:
  - {capítulo 1}: {features que agrupa}
  - {capítulo 2}: {features que agrupa}

Fuentes del MCP:
  - {mcp-path-1}
  - {mcp-path-2}
```

---

## Referencia de Transformación

| Elemento técnico | Tratamiento en la guía |
|---|---|
| `deep linking` / URL única por registro | "Cada registro tiene su propia dirección web que puedes guardar o compartir" |
| `ContactManager`, `EmptyState`, `ErrorPanel` | Quita el nombre; describe lo que el usuario ve |
| `NIT/RUC` | Consérvalo — explícalo una vez: "número de identificación tributaria (NIT/RUC)" |
| Notificación `Toast` | "mensaje de confirmación que aparece brevemente en pantalla" |
| Botón Reintentar ante error | "si aparece un error, haz clic en Reintentar" |
| Panel de dos columnas | "La pantalla se divide en dos partes: a la izquierda la lista, a la derecha el detalle" |
| Validación inline | "mensajes de error junto al campo que necesita corrección" |
| Bloque de código Mermaid | Una o dos frases que describan el flujo |
| `[Source: FX Story Y.Z]` | Omitir |
| `📸 [Screenshot: ...]` | Omitir |
