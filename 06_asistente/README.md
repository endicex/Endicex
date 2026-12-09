# ENDICEX AI · Asistente híbrido v1.0

**Estado:** recuperación documental estática preparada para GitHub Pages; conexión generativa no desplegada ni activada. Endpoint público comunicado por el titular: `https://endicex.endicex2026.workers.dev/api/ask`. El código mantiene AI_ENABLED=false hasta confirmación del plan Free. No se ha verificado el despliegue privado de Cloudflare.

[Web](https://endicex.github.io/Endicex/#endicex-ai) · [FAQ](../FAQ_ENDICEX.md) · [Metadatos](../05_metadatos/)

## Arquitectura

76 documentos (17 FAQ, 53 fichas, 6 notas metodológicas) sin registros individuales de entidades. Recuperación léxica ponderada con normalización del español, sinónimos y umbral de coincidencia. No usa embeddings. La interfaz incluye referencias, caché temporal en memoria (hasta 20 respuestas generativas), consentimiento y respaldo local. El Worker recupera las fuentes en el servidor y usa Workers AI; el control de formato de citas no certifica la fidelidad factual de la respuesta.

## Activación en Cloudflare Free

Requiere que el titular cree o use una cuenta Cloudflare y confirme que permanece en **Workers Free**. No pasar a Paid. La cuota Workers AI es compartida por cuenta: [10.000 Neurons al día](https://developers.cloudflare.com/workers-ai/platform/pricing/), reinicio 00:00 UTC. El exceso en Free se rechaza; también aplican los límites de Workers y Durable Objects. Confirmar disponibilidad del [modelo Mistral Small 3.1](https://developers.cloudflare.com/workers-ai/models/mistral-small-3.1-24b-instruct/) en la cuenta. Llama 3.1 8B FP8 está marcado como obsoleto desde 20/11/2026.

Desde un equipo con Git, Node.js y npm:

```bash
git clone https://github.com/endicex/Endicex.git
cd Endicex
node 06_asistente/test-retrieval.mjs
cd 06_asistente
npx wrangler login
npx wrangler deploy --config wrangler.json
npx wrangler secret put RATE_LIMIT_SECRET --config wrangler.json
```

Introducir un secreto aleatorio privado de al menos 32 caracteres generado con un gestor de contraseñas; no subirlo a GitHub ni compartirlo por chat. El primer despliegue mantiene AI_ENABLED=false. Confirmar cuenta Free y bindings AI y QUOTA. Editar `wrangler.json` poniendo AI_ENABLED en "true" y volver a desplegar. La URL real aparecerá en Wrangler o el panel. No hace falta API de OpenAI.

Prueba (sustituir WORKER_REAL por su URL HTTPS):

```bash
curl -X POST "WORKER_REAL/api/ask" -H 'Origin: https://endicex.github.io' -H 'Content-Type: application/json' -d '{"question":"¿Cómo se ha calculado el PCA financiero?"}'
```

Verificar mode=generativo, citas [1]–[3], fuentes reales y respuesta científicamente correcta. Si falla, revisar bindings, secreto, cuota y modelo. Probar también límites, errores de red, preguntas fuera de alcance y prompt injection. Publicar en main `docs/assistant-config.json` con endpoint igual a URL real + /api/ask. La generación requiere consentimiento del visitante. Si no consiente, usa el modo documental. Para desactivar, vaciar endpoint y poner AI_ENABLED=false.

## Límites, privacidad y coste

- 60 intentos generativos diarios globales, 8 por conexión (IP) y separación mínima de 10 segundos; cada intento reservado cuenta aunque falle. No equivalen a Neurons; la cuota del proveedor puede agotarse antes. Configuración de límites acotada a 100 y 20 respectivamente. Pregunta máx. 600 caracteres, cuerpo 4096 bytes, contexto 4100 caracteres, salida 400 tokens.
- El modo documental no consume IA; no hay embeddings de pago. Si se agota una cuota o falla el modelo, se muestran documentos. **Si se cambia a Paid, no se garantiza coste cero.** Confirmar plan y consumo.
- IP transformada mediante HMAC con secreto y fecha UTC. No se guarda IP en claro ni pregunta en el backend de la aplicación. Contadores eliminados al cambiar de día mediante alarma o consulta posterior. No es anonimización. El proveedor puede tener registros y condiciones propios. Revisar privacidad antes del uso público. CORS no autentica; ante abuso evaluar Turnstile. Caché en memoria del navegador, eliminada al limpiar o recargar.
- No se añaden registros individuales al corpus. No identificar entidades concretas ni extrapolar. Enlaces obtenidos de fuentes, no del LLM. Revisión humana y evaluación de respuestas reales pendientes.

## Actualización

Actualizar FAQ y diccionario estructurados, revisar methodology-notes.json y ejecutar desde raíz:

```bash
node 06_asistente/build-corpus.mjs
node 06_asistente/test-retrieval.mjs
```

Publicar corpus regenerado. Si el Worker está activo, redesplegarlo para mantener sincronía. No añadir Excel con registros individuales.

## Conexión del titular

El nombre de Worker en `wrangler.json` es `endicex`, para corresponder a la URL comunicada. Si Cloudflare está conectado a GitHub, verificar que el último despliegue de main es correcto, con directorio `06_asistente`. La ruta pública [estado del servicio](https://endicex.endicex2026.workers.dev/api/health) no ejecuta el modelo; devuelve indicadores de configuración (sin secretos). No certifica el plan de facturación. Confirmar Workers Free antes de activar AI_ENABLED; después comprobar una consulta generativa real. El modo documental local sigue disponible incluso si Cloudflare falla.
