---
name: retomar
description: Arranca una conversación nueva del proyecto Tallar Taller con el contexto justo (HANDOFF + fase actual del PLAN), sin releer todo el repo. Úsalo al inicio de cada conversación.
disable-model-invocation: true
argument-hint: '[objetivo opcional de la sesión]'
---

# /retomar — retomar el trabajo con contexto mínimo

`CLAUDE.md` ya está cargado en el contexto; **no lo vuelvas a leer.**

## Pasos

1. Lee `docs/HANDOFF.md` completo.
2. En `docs/PLAN.md`, lee **solo** la línea "Fase actual" y la sección de esa fase (busca el encabezado con Grep y lee ese rango). No leas las demás fases.
3. Verifica que el repo coincida con el handoff:
   `git status --short && git log --oneline -5`
   Si hay cambios sin commit o commits que el handoff no menciona, dilo.
4. **No abras** `docs/DESIGN.md`, `docs/CONTENT-MODEL.md`, los PDFs ni código todavía. Ábrelos más adelante solo si la tarea lo pide, y entonces solo la sección relevante (Grep → Read con offset/limit).
5. Responde en **máximo 6 líneas**:
   - Dónde vamos (fase y último paso hecho).
   - Siguiente paso concreto según el handoff (o según `$ARGUMENTS`, si se dio un objetivo).
   - Bloqueos o preguntas abiertas que afecten este paso.
6. Si `$ARGUMENTS` trae un objetivo claro y no hay bloqueos, empieza a trabajar de inmediato. Si no, espera la confirmación del usuario.
