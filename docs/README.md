# ENDICEX · Web interactiva

**[Diccionario de datos y metadatos](../05_metadatos/README.md)** · [Explorador interactivo](https://endicex.github.io/Endicex/#diccionario-datos).
La sección se genera a partir de las 53 fichas de metadatos; `data-dictionary.js` controla búsqueda y filtros, `data-dictionary.css` los estilos y `data-dictionary.json`/`.csv` son las copias descargables. Mantenerlas sincronizadas con `05_metadatos/`.


La carpeta `docs/` contiene la web estática de ENDICEX. La guía de usuario se encuentra en la sección `#guia-usuario` de `index.html`.

## FAQ documental

- [FAQ_ENDICEX.md](../FAQ_ENDICEX.md): documento de referencia en GitHub.
- `faq.json`: exportación estructurada de las 17 preguntas, respuestas y enlaces.
- `index.html`: las mismas preguntas en HTML estático para permitir la consulta incluso sin JavaScript.
- `faq.js`: búsqueda, filtro de categorías, expansión y progreso local.
- `faq.css`: diseño adaptable y estilos de la sección.

Al modificar el FAQ de referencia, actualizar también el HTML y el JSON para conservar la coherencia. La versión actual de ambos se ha derivado de las mismas preguntas del Markdown. El progreso se guarda solo en el navegador cuando el almacenamiento local está disponible; no se envía a un servidor.

Los notebooks y los datasets se mantienen en sus carpetas originales. Los enlaces de Colab no implican que se haya verificado una ejecución integral.

[Volver al proyecto](../)

## ENDICEX AI

Interfaz en `#endicex-ai`, recuperación documental local y endpoint inicialmente vacío. Ver [manual de activación](../06_asistente/README.md).
