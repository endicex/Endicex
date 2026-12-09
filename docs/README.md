# ENDICEX · Web interactiva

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
