---
name: handoff
description: Cierra la conversación del proyecto Tallar Taller. Actualiza HANDOFF.md, PLAN.md y DECISIONS.md, verifica, hace commit y entrega el prompt listo para la siguiente conversación.
disable-model-invocation: true
argument-hint: '[notas extra opcionales]'
---

# /handoff — dejar todo listo para una conversación nueva

Trabaja con lo que ya sabes de esta conversación más `git`. **No releas archivos que ya leíste ni recorras el repo.**

## 1. Reunir el estado (barato)

```bash
git status --short
git diff --stat HEAD
git log --oneline -10
```

## 2. Verificar (solo si cambió código en `web/` o `studio/`)

Corre `pnpm check` y `pnpm build`. Reporta el resultado **tal cual**. Si fallan, no los escondas: van en "Pendientes / problemas".

## 3. Reescribir `docs/HANDOFF.md` (máx. ~60 líneas, con esta plantilla exacta)

```markdown
# HANDOFF — <YYYY-MM-DD>

## Fase actual

Fase N — <nombre> · subpaso <N.x>

## Hecho en la última sesión

- <bullet por cambio relevante, con ruta de archivo>

## Estado de verificación

- pnpm check: ✅/❌ (<detalle si falla>) · pnpm build: ✅/❌ · (o "sin cambios de código")

## Siguiente paso (exacto)

1. <acción concreta, con archivos involucrados>
2. …

## Preguntas abiertas / bloqueos

- <qué se necesita del usuario o cliente>

## Contexto útil (no obvio en el código)

- <gotchas, decisiones a medias, trucos; omitir si no hay>
```

Escribe para alguien que **no vio esta conversación**: nada de "lo que hablamos". Rutas exactas, sin pegar código.

## 4. Actualizar el resto de los docs

- `docs/PLAN.md`: marca `[x]`/`[~]`, actualiza "Fase actual" y agrega a "Pendientes sueltos" lo que haya surgido fuera de fase.
- `docs/DECISIONS.md`: una fila por cada decisión nueva (fecha · decisión · por qué). Si no hubo, no toques el archivo.
- `docs/DESIGN.md` / `docs/CONTENT-MODEL.md`: solo si cambió algo de diseño o de modelo.
- `docs/ARQUITECTURA.md`: si aparecieron archivos, carpetas o flujos nuevos (mapa, flujo de datos, guía de depuración).
- Si `$ARGUMENTS` trae notas, intégralas donde correspondan.

## 5. Commit

Agrega los archivos cambiados **por nombre** (nunca `.env` ni secretos). Si hay código y docs, haz un commit por cada uno con mensajes convencionales en inglés (`feat(web): …`, `docs: update handoff`). **Sin `Co-Authored-By` ni ninguna atribución a Claude.** Después haz siempre `git push` (si existe `origin`). Si el push falla (rechazado, sin red, sin permisos), no fuerces nada: repórtalo tal cual en la entrega.

## 6. Entregar al usuario

Responde con:

1. Un resumen de 2–3 líneas de lo que quedó.
2. El prompt para la siguiente conversación en un bloque de código, así:
   ```
   /retomar <objetivo de la próxima sesión en una línea>
   ```
   (El detalle vive en HANDOFF.md, así que el prompt queda corto. Si conviene adjuntar algo, como fotos o fuentes, dilo en una línea aparte.)
3. Recordatorio: "Abre una conversación nueva (o `/clear`) y pega el prompt".
