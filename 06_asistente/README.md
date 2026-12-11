# ENDICEX AI · Asistente conversacional v2.0

**Configuración de despliegue:** el fichero [wrangler.json](../wrangler.json) de la raíz apunta expresamente a `06_asistente/worker.mjs`, evitando la detección automática de un sitio exclusivamente estático. El fichero de esta carpeta es equivalente, con rutas relativas adaptadas. Ambos conservan la web estática de docs y envían /api/* al Worker primero. No modificar uno sin sincronizar el otro. La web principal sigue en GitHub Pages.

[Web principal](https://endicex.github.io/Endicex/#endicex-ai) · [Estado del Worker](https://endicex.endicex2026.workers.dev/api/health) · [FAQ](../FAQ_ENDICEX.md) · [Metadatos](../05_metadatos/)

## Despliegue automático

La cuenta titular debe permanecer en **Workers Free**. No pasar a Paid. En Workers Builds, si la configuración anterior sigue desplegando exclusivamente archivos estáticos, ajustar:

| Parámetro | Valor |
|---|---|
| Production branch | main |
| Root directory | raíz del repositorio (vacío o / según interfaz) |
| Build command | vacío |
| Deploy command | npx wrangler deploy --config wrangler.json |

Alternativa: Root directory = 06_asistente, mismo deploy command. No usar un comando que solo suba assets sin ejecutar el archivo de entrada. La configuración raíz declara explícitamente main, bindings AI y QUOTA, migración SQLite, assets y run_worker_first. El modelo está habilitado en el código; solo podrá ejecutar IA si los bindings y el limitador están operativos.

## Seguridad y coste

- La clave HMAC diaria del limitador se genera mediante crypto.getRandomValues en el Durable Object SQLite; no se necesita configurar RATE_LIMIT_SECRET manualmente. El Worker pasa la IP de conexión de Cloudflare al Durable Object interno, que obtiene un identificador diario HMAC y no persiste la IP en claro. La clave y contadores de días anteriores se eliminan mediante alarma o consulta posterior. No es anonimización; el proveedor puede tener registros propios.
- 60 intentos generativos diarios globales, 8 por conexión (IP) y separación mínima de 10 segundos; cada intento reservado cuenta aunque falle. No equivalen a Neurons; la cuota del proveedor puede agotarse antes. Límites máximos configurables acotados a 100 y 20. Pregunta máx. 600 caracteres, cuerpo 4096 bytes, contexto 4100 caracteres, salida 400 tokens. Si falla el control de cuotas, no se invoca el modelo.
- [Workers AI Free](https://developers.cloudflare.com/workers-ai/platform/pricing/): 10.000 Neurons al día por cuenta, reinicio UTC; el exceso en Free se rechaza. Si se cambia a Paid, no se garantiza coste cero. También aplican los límites de Workers y Durable Objects. Sin OpenAI API ni embeddings de pago.
- CORS permite la web oficial; el acceso mismo origen en el dominio del Worker también está permitido. No es autenticación ni una garantía absoluta contra abuso; valorar Turnstile si hay abuso. No introducir datos personales ni información reservada. No se guarda la pregunta en el backend de la aplicación. Caché generativa solo en memoria del navegador.
- 76 documentos de referencia sin registros individuales de entidades. Recuperación léxica ponderada con sinónimos (no embeddings). No se permite extrapolar, identificar entidades o emitir juicios fiscalizadores. Enlaces obtenidos de fuentes, no del LLM; validación sintáctica de citas, no de fidelidad factual.

## Verificación

1. Abrir la ruta /api/health: debe mostrar service ENDICEX AI, version 2.0, mode ready, ai_binding true, quota_binding true y rate_limit_configured true. Es una comprobación de configuración, no de generación ni facturación.
2. En la web oficial, activar voluntariamente «Usar IA generativa» y preguntar libremente, por ejemplo «¿Por qué se eligió K=5 si K=6 tenía mayor silueta?».
3. La respuesta debe mostrar «Respuesta generativa · verificar fuentes» y las referencias numeradas. Si no hay evidencia suficiente, cuota o conexión, el modo documental sigue disponible.
4. Prueba directa (una consulta consume cuota gratuita si el modelo está disponible):

```bash
curl -X POST 'https://endicex.endicex2026.workers.dev/api/ask' -H 'Origin: https://endicex.github.io' -H 'Content-Type: application/json' -d '{"question":"¿Cómo se ha calculado el PCA financiero?"}'
```

La respuesta debe tener mode generativo, citas válidas y fuentes reales; revisar contenido científicamente. Las pruebas de recuperación no certifican el funcionamiento real del modelo. El plan debe comprobarse en el panel del titular.

## Actualización

Actualizar FAQ y diccionario estructurados, revisar methodology-notes.json y ejecutar desde raíz:

```bash
node 06_asistente/build-corpus.mjs
node 06_asistente/test-retrieval.mjs
```

Publicar corpus regenerado y volver a desplegar Worker para mantener sincronía. No añadir Excel con registros individuales.

## Mejora de recuperación v1.3

Se normalizan variantes morfológicas y expresiones de raíz de dos, se reducen falsos negativos en preguntas largas y se reconocen saludos localmente sin consumo de IA. La activación de la IA sigue requiriendo marcar la casilla de consentimiento. La consulta generativa se verifica en servidor, incluso cuando el buscador local no encuentra coincidencias. Se conservan las restricciones de dominio y cuota.

## Interfaz conversacional 2.0

El asistente muestra el modelo devuelto por /api/health, el modo activo y la procedencia de cada respuesta. El historial y la caché permanecen en memoria del navegador; recargar o Nueva conversación los elimina. El modo generativo requiere consentimiento explícito; en consultas de seguimiento se transmite la pregunta temática anterior (máximo 600 caracteres), nunca respuestas previas del modelo como evidencia. La recuperación de contexto reconoce referencias explícitas y preguntas breves dependientes; una consulta independiente inicia un nuevo tema. No es memoria conversacional ilimitada. Se mantienen los límites originales y las referencias recuperadas por el servidor. La prueba pública realiza dos consultas separadas al menos 11 segundos; no aumenta los límites.
