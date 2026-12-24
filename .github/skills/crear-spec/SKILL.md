---
name: crear-spec
description: Crea una spec SDD en specs/ del repo demofront y su issue de GitHub. Úsala cuando Alberto pida una nueva spec, feature o sección para su portafolio.
Crear spec (SDD) — demofront
Cuando Alberto describa una idea para su portafolio:
Revisa `specs/` y toma el siguiente número libre (001, 002, ...). Nombre: `specs/NNN-<slug>.md`.
Escribe la spec con este formato exacto:
`# Spec NNN: <título>`
Objetivo: una o dos frases.
Contexto: dónde encaja (landing, Componentes, etc.), datos en Firestore si aplica.
Requisitos: numerados, concretos, sin ambigüedad. Si es un patrón de diseño, exige implementación real en TypeScript (interfaz + clases), nada de ifs.
Fuera de alcance: lo que no se toca.
Criterios de aceptación: verificables uno por uno en la UI o en el código.
Respeta AGENTS.md: datos en Firestore nunca hardcodeados, estilo de la landing, sin librerías nuevas salvo que la spec lo pida, responsive en móvil.
Crea el issue en GitHub (zodiak2290/demofront) titulado `Spec NNN: <título>`, con el cuerpo enlazando el archivo de la spec y el orden de implementación si depende de otra spec.
Commit de la spec a master (o PR si hay rama en curso) antes de asignar el issue, para que el agente la vea.
Reporta: número de spec, ruta del archivo y número de issue. No implementes la spec en este paso; eso va en su propio issue/rama.
