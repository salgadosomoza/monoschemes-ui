# MonoSchemes · roadmap de diseño, UI y agentes

Actualizado: 15 de diciembre de 2026.

## Cómo usar este roadmap

Este archivo es la fuente única del estado, las prioridades y la siguiente acción de MonoSchemes. Incluye el trabajo de diseño y código de `monoschemes-ui`, además del paquete y las pruebas con agentes.

- **Figma/FigJam** conserva ideación, especificaciones, exploraciones y pruebas visuales. Figma sigue siendo la autoridad visual.
- **Este roadmap** indica qué está hecho, qué sigue y qué está aparcado.
- **Google Sheets**, en «MonoSchemes · Registro de decisiones» → «Registro», conserva decisiones y aprendizajes. No es una segunda lista de tareas. [Registro](https://docs.google.com/spreadsheets/d/1ikcrIwANXxgAbemlEyYaduw7WdIrOqd1jYdNTBLUR5w/edit).
- **GitHub** registra el trabajo en curso: issues, ramas, PR y comentarios de revisión. **Código y Storybook** registran la implementación y permiten comprobarla.
- Codex lleva el desarrollo de `monoschemes-ui`, el proceso, el roadmap y las entregas. Claude y Carlos llevan diseño en Figma, mejoras de UI/UX y revisión visual y de accesibilidad.
- Los cambios visuales —componentes, tokens, estilos, stories y recetas con UI— van en una rama y un PR; se integran tras las comprobaciones. La revisión de Claude es opcional y se solicita solo si Carlos la pide.
- Cada entrega mantiene este roadmap actualizado. Los estados representan el trabajo vigente; decisiones y aprendizajes se registran en Sheets, sin duplicar sus datos aquí.

### Canal Claude ↔ Codex y autoría

- Los encargos de diseño llegan como issues de `salgadosomoza/monoschemes-ui` etiquetadas `design` y `from:claude`. Al empezar una sesión, Codex revisa las issues abiertas `design`, las enlaza a su rama o PR y las cierra al entregar. Hasta que Claude use GitHub directamente, Carlos seguirá pasando los encargos a mano.
- Los PR de cambios visuales incluyen `Closes #N`. Si se solicita revisión, Claude deja comentarios con capturas y nodos de Figma; Codex corrige en la misma rama y responde en los hilos.
- Codex y Claude usan la cuenta GitHub `salgadosomoza`, igual que Carlos. Claude y Codex no firman issues, PR ni comentarios. La procedencia se indica únicamente con las etiquetas `from:claude` y `from:codex`. Los mensajes sin etiqueta `from:` son de Carlos. (F-23)
- Claude usa GitHub solo para issues, comentarios de revisión y etiquetas: no hace commits, push, merges ni cambios de configuración del repositorio.

Referencias: [Roadmap FigJam](https://www.figma.com/board/5e0OseT7Eu8XjlEtpJofVx/MonoSchemes-kit?node-id=1237-938), [librería visual de Figma](https://www.figma.com/design/XZ8yMM8VJihEwmyFaW6sCB/MonoSchemes-kit) y [decisión F-04](https://docs.google.com/spreadsheets/d/1ikcrIwANXxgAbemlEyYaduw7WdIrOqd1jYdNTBLUR5w/edit?gid=3000#gid=3000).

## Siguiente acción

| Estado | Trabajo | Situación | Siguiente acción |
|---|---|---|---|
| Hecho | FormDate con rango (#121) | FormDate admite `type="date-range"`. | |
| Hecho | List (#122) | List y ListItem agrupan filas del mismo tipo. | |
| Hecho | Popover (#124) | Panel anclado con texto corto y hasta dos acciones. | |
| Hecho | ConfirmDialog (#125) | Diálogo de confirmación para acciones destructivas. | |
| Hecho | Gráficos (#126) | BarChart y LineChart para gráficos monocromos sencillos. | |
| Hecho | Renombrado a patterns (#134) | La guía y el contrato usan `patterns`. | |
| Hecho | API y chequeo por pantalla (#151) | 0.11.0 añade props coherentes y mantiene compatibles las anteriores. | Actualizar la documentación de mantenimiento al inglés (#152). |
| Hecho | Ajustes tras la prueba cerrada (#148) | 0.10.2 corrige las pestañas en móvil y mejora Settings y la skill. | Continuar con la fase 2. |
| Hecho | Tipos y guía de ajustes (#146) | 0.10.1 corrige la resolución NodeNext y documenta tema, idioma y ajustes. | Repetir la prueba cerrada de la fase 1 con el paquete publicado. |
| Hecho | Publicación 0.10.0 (#142) | npm publica 0.10.0 como `latest` con el CLI, los patrones y los componentes nuevos. | Mantener la plantilla alineada con cada release. |
| Hecho | Combobox y escala mono (#20, #23) | FormCombobox y la escala JetBrains Mono para Kbd y CodeBlock están implementados y probados. | Mantener contrato, documentación y estilos alineados con Figma. |
| Hecho | Pendientes #13, #14 y #16 | CommandPalette (#13, PR #19), plantilla Vite (#14, PR #14) y Drawer (#16, PR #21) están integrados en `main`. | Mantener las stories y el contrato alineados con el sistema. |
| Hecho | EmptyState y publicación 0.2.0 (#17) | Título y descripción centrados con prueba de regresión; el paquete incluye CommandPalette, Drawer y la plantilla actualizada. npm publica 0.2.0 como `latest` mediante Trusted Publishing. | Mantener la versión de la plantilla alineada con futuros releases. |
| Hecho | Revisión visual de la alineación y zona `inverse` | Carlos revisó AppHeader sin navegación, FormSearch, Pagination y FormSelect en Light y Dark. La zona `inverse` también se comprobó en ambos temas y se ve bien. | Registrar cualquier discrepancia visual futura como una tarea independiente. |
| Hecho | Comprobación focalizada de comprensión de `inverse` | En una prueba separada, el prompt especificó que el hero debía ser oscuro en Light y claro en Dark, sin nombrar `inverse`. Claude Code consultó la documentación del paquete, eligió `data-theme="inverse"` y el resultado se confirmó visualmente en ambos temas. Build y lint pasan. | Conservar R2/R3 como resultados históricos; no atribuir causalidad a la documentación con una sola prueba ni compararla como si el prompt fuera idéntico. |
| Hecho | Traspaso del registro y resultados | Las tres rondas comparativas, la comprobación focalizada R4 y el estado actual de la auditoría de color están en Sheets; el plan inicial quedó archivado y la decisión K-09 ya no está duplicada. | Mantener Sheets para los datos y consultar este archivo para las prioridades vigentes. |
| Hecho | Rediseño de Table | PR #7 se fusionó tras el visto bueno visual; incluye ordenación, selección, búsqueda, paginación y estados, y cierra los issues #1 y #5. | Mantener stories y contrato alineados con futuras mejoras. |
| Hecho | TagGroup | PR #9 se fusionó tras el visto bueno visual; cierra los issues #2 y #6. | Mantener el componente alineado con futuras mejoras. |
| Hecho | Clasificación de Storybook | El PR #10 organiza las historias según las ocho categorías de Figma y aplica el orden revisado por Claude. | Mantener la estructura alineada con futuras historias. |
| Hecho | Tipografía adaptable, proporción de imagen y carga de Button (#62, #63, #65) | `Text` aplica T-06 y T-07, `Image` acepta `ratio` y `Button` centra su indicador de carga. | Migrar los usos de `Image.type` a `Image.ratio`. |
| Hecho | Stories de Patterns (#81) | Catorce recetas con referencias aprobadas en Figma y vistas de escritorio y móvil en Storybook. Login, Settings, Dashboard con filtros y Responsive card grid añadidos en #92. | Incorporar nuevas recetas cuando tengan referencias aprobadas en Figma. |
| Hecho | Recetas y DescriptionList | Las siete recetas y DescriptionList están integrados; la receta de dashboard usa búsqueda, selección y paginación de Table. Detail incluye Map y dirección en el bloque Location (#43). | Mantener los ejemplos alineados con futuras APIs. |
| Hecho | Foundations T-04 y T-05 (#49) | Separadores con borde suave, bordes y foco de controles con contraste y alturas de línea en múltiplos de 4 px. | Mantener los tokens CSS y JSON alineados con Figma. |
| Hecho | Descargas con Link (#44) | Link admite `href` y `download` para descargas nativas. | Adoptar el enlace de descarga del CV cuando la web actualice el paquete. |
| Hecho | Plantilla de arranque Vite | PR #14 integrada; la dependencia y su lockfile apuntan a `@monoschemes/ui` 0.10.0. Usa `DescriptionList` y la escala adaptable de `Text`. | Mantener la versión de la plantilla alineada con cada release. |
| Hecho | Verificación automática de tokens y contrato | `npm run check:design-system` valida referencias a primitivos y tokens CSS, y estructura básica del contrato sin pretender comparar datos con Figma. CI corre lint, tipos, tests, builds, `check:dist`, smoke test y esta validación en PR y push a `main`. | Ampliar solo ante una regla concreta y verificable; Figma y accesibilidad visual siguen requiriendo revisión explícita. |
| Hecho | [Storybook público](https://monoschemes.salgadosomoza.com/) (#45) | Workers Builds sirve Storybook y /llms.txt. Start here, metadatos de marca y cuatro Docs incorporados en #54. | Ampliar las Docs con ejemplos y pautas de uso. Agents incorpora los seis marcos de Figma en ocho páginas de Docs (#64). |
| Bloqueado | Code Connect (#69) | La API rechazó la conexión de Button en el plan Professional y solicitó Organization o Enterprise. Las historias y el contrato conservan los enlaces de Figma. | Repetir una conexión simple si cambia el plan o Figma anuncia soporte para Professional. |
| Hecho | Ajustes de R5 (#70–#78) | Logo compacto, tonos de Text, campos fluidos, Rating, Map, FeatureCard, Stat, Stepper y selector de tema integrados. La plantilla Vite usa 0.9.0. | Mantener los ejemplos alineados con el paquete. |
| Hecho | Localización (#71) | Packs en/es, etiquetas visibles y accesibles, formatos regionales, avisos de props antiguas y selector de idioma en Storybook. | Traducir los textos propios de cada aplicación y mantener la cobertura de los componentes al añadir nuevas cadenas. |
| Hecho | Preparación de Search Console (#84) | Archivo de verificación, robots.txt, sitemap y metadatos publicados. | Confirmar la propiedad y enviar el sitemap en Search Console desde la cuenta del propietario. |
| Hecho | Backlog de diseño desde las pruebas con agentes (#27) | Las prioridades quedaron ordenadas aquí y divididas en tareas diseñadas independientes. | Activar cada punto solo cuando exista un diseño verificable. |

| Hecho | Footer adaptable (#80) | Espaciado 16/24/64 por breakpoint y fila inferior que envuelve. | Mantener las historias de ambas variantes a 375 px. |

| Hecho | Formas de Checkbox, Radio y Toggle (#86) | Formas propias, error accesible, estados alineados y comprobación en colores forzados. | Migrar el alias deprecado a `indeterminate`. |

| Hecho | Publicación 0.9.0 | Publicada como `latest`. Incluye los controles de selección (#89), la localización completa (#85, #90) y las historias de Patterns (#83). | Mantener la plantilla alineada con cada release. |
| Hecho | Revisión de 0.9.0 (#97–#100) | Publicada en 0.9.1. | |
| Hecho | Herramientas para agentes (#102–#105) | Referencias generadas desde el contrato, finder en la skill, manifiestos de Storybook y comando `monoschemes check`. | Actualizar las referencias al cambiar el contrato. |
| Hecho | Composición con Stack e Inline (#112) | Layout con espaciado por tokens y ejemplos de Patterns migrados. Grid admite los mismos tokens. | Migrar la plantilla Vite por separado. |
| Hecho | Referencias de Figma de Stack, Inline y List (#140) | Stack, Inline, List y ListItem enlazan a sus propios componentes de la librería. | |
| Hecho | PageHeader (#120) | Cabecera de página con breadcrumb, título, subtítulo y fila adaptable para meta y acciones. | |
| Hecho | PageHeader y Footer en móvil (K-70, #137) | Título h4 en PageHeader por debajo de 768 px y enlaces al diseño móvil de ambos componentes. | |
| Hecho | Patterns de página (#135) | App page, Marketing page y Docs page en Storybook y en la guía del paquete. | |
| Hecho | Badge (#123) | Contadores y puntos accesibles para pestañas y enlaces de navegación. | |

## Diseño y sistema de componentes

### Hecho

- Los paquetes 1–6 de UI están implementados y versionados: componentes de controles, contenido y navegación; Calendar integrado en Form/Date; nuevos campos, Stepper y Mega menu.
- Los tokens semánticos Light/Dark, la zona `data-theme="inverse"` y el principio Recto están implementados. `--radius-full` se limita a Avatar round, Radio y el pulgar del Slider.
- El componente Accordion es atómico; el contrato `components.json` recoge los nodos y props de Figma, y las stories documentan los componentes.
- Figma tiene descripciones de uso y páginas de prueba visual: Tabler Icons, landing TTS, test de velocidad y recreación de salgadosomoza.com.
- Las decisiones y referencias principales están registradas en Sheets: F-01–F-04, C-01–C-08, R-01–R-03, K-01–K-27, T-01–T-02, I-01–I-04 y M-01. El registro de decisiones conserva también las decisiones sustituidas, como K-08 y R-01, para mantener trazabilidad.
- La exploración visual de Figma/FigJam sigue abierta a pruebas de componentes y páginas; sus marcos no son estados del roadmap. Una propuesta solo pasa a trabajo activo cuando se registra aquí con un siguiente paso.

### Backlog de diseño

| Estado | Tema | Alcance / criterio |
|---|---|---|
| Hecho | Toast | Diseño de Figma implementado (K-27, C-08, I-04): iconos y semántica por tipo, tratamiento visual de error y presentación en Light, Dark e `inverse`. |
| Hecho | Decisiones de color C-05 | C-05 queda cerrado según el Sheet: D2 usa `border/default`, D3 usa `bg/inverse` y D4 usa el color del texto para el subrayado y `border-focused` para el foco. No hacen falta tokens nuevos; Divider, Modal, ProgressBar y Button ya cumplen. |
| Hecho | Tooltip | Diseñado e implementado según K-28, con acceso por teclado, posición adaptativa y soporte Light, Dark e `inverse`. |
| Hecho | Popover | Implementado en #124 con un caso real: panel anclado con texto corto y hasta dos acciones. |
| Hecho | CommandPalette y Drawer | CommandPalette (#13, PR #19) y Drawer (#16, PR #21) están implementados y en `main`. |
| Hecho | FormCombobox (#20) | Selector de una opción con búsqueda sin acentos, lista accesible y estados para resultados, vacío y carga remota. |
| Hecho | Escala mono (#23) | Añadidos mono/caption, mono/body 2 y mono/body 1; Kbd y CodeBlock usan JetBrains Mono. |
| Condicional | Footer estrecho | Revisar el Footer a 960 px si vuelve a aparecer el caso de uso. |
| Hecho | Publicación en Figma Community | Librería publicada como [MonoSchemes · Monochrome UI Kit](https://www.figma.com/community/file/1706316593970846496/monoschemes-monochrome-ui-kit). | Mantener la ficha y el archivo de Figma alineados con futuras entregas. |
| Backlog | Archivo de monoschemes-kit | El sistema queda en Figma + `monoschemes-ui`; dejar el repo Kit en solo lectura cuando se complete el aviso/README de archivo. |
| Hecho | Issue de TagGroup | El PR #9 cerró los issues #2 y #6 al integrarse en `main`. |
| Hecho | Descubribilidad, iconos y Card/Image (#27, #28) | Descripciones «Use for», seis iconos nuevos, Card/Image y la receta Listing card integrados en main. |
| Hecho | Gallery y Gallery/Viewer (#29) | Variantes featured/grid/mobile y visor modal con teclado, miniaturas, foco y gestos táctiles. Gallery ocupa el ancho disponible en escritorio (#43). |
| Hecho | Map y MapMarker (#31) | PR #35 integrada: marco independiente del proveedor, lienzo neutro, atribución, proporciones y marcadores seleccionables. |
| Hecho | Rating y RatingInput (#33) | PR #35 integrada: lectura con media estrella y entrada accesible de 1–5 estrellas. |
| Hecho | Componentes para agentes (#38) | PR #40 integrada: hilo dedicado/panel, mensajes, Composer, estados, herramientas, permisos y callbacks para voz. |

| Hecho | Rejilla adaptable (#57) | Grid, GridItem y Container con 4/8/12 columnas, rejilla de tarjetas por ancho mínimo y migración de los presets deprecados. |
| Hecho | Descubribilidad de la zona `inverse` (#58) | La receta Featured section documenta contraste adaptable y temas fijos. T4 especifica el comportamiento en ambos temas. |
| Hecho | Preferencias de cookies (#59) | CookieBanner y CookiePreferences ofrecen barra, tarjeta, diálogo y panel en línea con callbacks. |
| Hecho | Entrada de experiencia (#60) | La receta Experience entry y Storybook muestran puestos simples y agrupados en Light y Dark. La migración del CV sigue en salgadosomoza-web. |
| Hecho | Prose (#61) | Prose aplica los estilos de lectura a HTML semántico y Markdown renderizado en una columna de 680 px. |

Las páginas de prueba de Figma son referencias de exploración, no entregas independientes. Añadir allí pruebas nuevas cuando aporten un caso concreto.

## Paquete y pruebas con agentes

### Flujo de entrega y publicación (F-05)

- Los cambios visuales —componentes, tokens, estilos y stories— se desarrollan en una rama y PR. Codex los integra tras las comprobaciones; la revisión de Claude es opcional salvo que Carlos la solicite.
- Los cambios internos o de proceso —CI, scripts, documentación, tests y refactors sin efecto visual— pueden integrarse sin una revisión visual previa.
- Una publicación requiere que tests, lint, typecheck, build, `check:dist` y el smoke test de instalación del tarball pasen; también requiere versión semver nueva y entrada en `CHANGELOG.md`.
- Publicación: GitHub Actions usa npm Trusted Publishing (OIDC) en `.github/workflows/publish.yml`, restringido a `salgadosomoza/monoschemes-ui`. La versión 0.6.0 está publicada con provenance. La etiqueta `v0.7.0` activa la publicación de Container, Grid, consentimiento de cookies y Prose. El workflow verifica lint, tipos, tests, builds, `check:dist` y el smoke test del tarball antes de publicar, sin token persistente.
- `0.0.0-stage`: comprobado en npm el 23 nov 2026; esa versión no está publicada, así que no hay ninguna versión de prueba que deprecar.

### Hecho

- El paquete se puede instalar y consumir como `@monoschemes/ui`; las versiones `0.1.0` y `0.1.1` están publicadas en npm.
- La versión 0.1.1 incluye el error de InlineNotification, tokens y temas en el CSS publicado, contrato, documentación de consumo, `llms.txt`, recetas y skill para Claude Code. La versión 0.2.0 quedó publicada con OIDC el 22 nov 2026 e incluye CommandPalette, Drawer y la plantilla Vite actualizada. La versión 0.3.0 quedó publicada con OIDC y provenance el 23 nov 2026; incluye FormCombobox, CardImage, Gallery, Map y Rating. La versión 0.4.0 quedó publicada con OIDC y provenance el 23 nov 2026; añade Agents v1. La versión 0.5.0 incluye los cambios de #43, #44 y #49.
- **Ronda 1 · 0.0.1:** 8 intentos diagnósticos, contaminados por `claude-mem`; no es línea base. El problema principal fue el CSS publicado sin definiciones de tokens.
- **Ronda 2 · 0.0.2:** 4/4 aplicaciones completas; 47/48 de fidelidad; 1 error de sistema en T4 por usar `data-theme="dark"` en vez de `inverse`.
- **Ronda comparativa · 0.1.1:** 4/4 completas; 47/48; 1 error de sistema, el mismo uso fijo de `dark` en T4. Con esta muestra, la hipótesis H1 no queda apoyada; tampoco se demuestra que el paquete para agentes no ayude en general.
- **Comprobación focalizada · 19 nov 2026:** T4 se repitió con el criterio visual explícito (oscuro en página Light, claro en Dark), sin nombrar `inverse`. Claude Code consultó README, `llms.txt`, guía y receta; eligió `data-theme="inverse"`. Codex confirmó visualmente ambos temas; build y lint pasan. No es una ronda comparable ni permite aislar el efecto de cada documento.
- La última revisión de fricciones llevó a mejoras de integración en el commit `2c09750`. Los datos por intento, puntuaciones e incidencias se guardan en Sheets; [el resumen metodológico](agent-test/results.md) conserva conclusiones y límites, sin duplicar filas.
- Tras la consolidación, Sheets es el registro de resultados detallados y auditorías; este archivo conserva conclusiones, límites y acciones, no filas duplicadas de medición.

### Backlog de agentes

| Estado | Trabajo | Siguiente paso |
|---|---|---|
| Hecho | Registro de resultados | Las rondas y auditorías están consolidadas en Sheets; este roadmap y `docs/agent-test/results.md` conservan prioridades e interpretación. |
| Hecho | Recetas y DescriptionList | Las siete recetas y DescriptionList ya están integrados. La receta de dashboard usa las capacidades propias de búsqueda, selección y paginación de Table. | Mantener ejemplos alineados con cambios de API. |
| Hecho | Plantilla inicial Vite | PR #14 integrada y actualizada para `@monoschemes/ui` 0.10.0. |
| Hecho | Verificación automática de contrato y tokens | Valida referencias locales y forma del JSON; no compara con Figma ni reemplaza la revisión accesible de Storybook. |
| Después de cambios sustantivos | Nueva prueba comparativa | Repetir las mismas tareas y métricas solo cuando cambien de forma material las instrucciones, recetas o APIs. La muestra seguirá siendo pequeña y debe presentarse como tal. |

## Ideas aparcadas

- **pen.dev:** experimento opcional; Figma sigue siendo la fuente visual.
- **Plugin de sincronización Figma ↔ código:** fuera del trabajo activo.

## Criterio para incorporar ideas desde Figma

Las ideas y pruebas del FigJam no pasan automáticamente a backlog. Se traen a este archivo cuando existe una necesidad concreta, una decisión o una siguiente acción verificable. Las métricas, resultados por intento y auditorías detalladas viven en las pestañas correspondientes de [Google Sheets](https://docs.google.com/spreadsheets/d/1ikcrIwANXxgAbemlEyYaduw7WdIrOqd1jYdNTBLUR5w/edit); las decisiones vigentes y sustituidas permanecen en `Registro`.
