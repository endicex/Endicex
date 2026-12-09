# ENDICEX · Preguntas frecuentes y guía de reproducibilidad

**[Diccionario de datos y metadatos](05_metadatos/README.md)** · [Explorador interactivo](https://endicex.github.io/Endicex/#diccionario-datos).


Ciencia de datos aplicada a la fiscalización de entidades locales.

Esta guía permite localizar los archivos necesarios, ejecutar los notebooks en el orden adecuado y contrastar los resultados con los publicados. Está dirigida a profesionales del control externo, investigadores y usuarios interesados en reproducir o adaptar el análisis.

[Volver al proyecto](README.md) · [Guía metodológica y de trazabilidad](ENDICEX_PIPELINE.md) · [Datasets](01_datos/) · [Notebooks](02_notebooks/)

## Inicio rápido

**Para reproducir el análisis publicado, comienza por el dataset mixto ya integrado.** No es necesario ejecutar el notebook de muestreo del INE ni combinar manualmente sus resultados con datos financieros.

| Etapa | Entrada | Notebook | Salida |
| --- | --- | --- | --- |
| Muestreo opcional | Fuentes INE | [`ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb`](02_notebooks/ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb) · [Abrir en Colab](https://colab.research.google.com/github/endicex/Endicex/blob/main/02_notebooks/ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb) | [`ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx`](01_datos/ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx) |
| Imputación | [`ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx`](01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx) | [`ENDICEX_Imputacion_mediana. GH.ipynb`](02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb) · [Abrir en Colab](https://colab.research.google.com/github/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb) | [`ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx`](01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) |
| Análisis multivariante | [`ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx`](01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) | [`ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb`](02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [Abrir en Colab](https://colab.research.google.com/github/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) | [`ENDICEX_Resultados_PCA_Kmeans_K5.xlsx`](01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) |
| Gráficos | [`ENDICEX_Resultados_PCA_Kmeans_K5.xlsx`](01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) | [`ENDICEX_Graficos_Clusters_GH.ipynb`](02_notebooks/ENDICEX_Graficos_Clusters_GH.ipynb) · [Abrir en Colab](https://colab.research.google.com/github/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Graficos_Clusters_GH.ipynb) | [Figuras publicadas](04_graficos/) |
| EDA (complementario) | [`ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx`](01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) | [`ENDICEX_EDA_4_Bloques_Colab.ipynb`](02_notebooks/analisis_exploratorio/ENDICEX_EDA_4_Bloques_Colab.ipynb) · [Abrir en Colab](https://colab.research.google.com/github/endicex/Endicex/blob/main/02_notebooks/analisis_exploratorio/ENDICEX_EDA_4_Bloques_Colab.ipynb) | [Figuras y tablas](03_resultados/analisis_exploratorio/) |
| Cartografía (complementaria) | [`ENDICEX_Resultados_PCA_Kmeans_K5.xlsx`](01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) + `lineas_limite.zip` | [`ENDICEX_Mapa_Geoespacial_GH.ipynb`](02_notebooks/ENDICEX_Mapa_Geoespacial_GH.ipynb) · [Abrir en Colab](https://colab.research.google.com/github/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Mapa_Geoespacial_GH.ipynb) | [Mapas publicados](03_resultados/) |

```mermaid
flowchart TD
    N1["Notebook 1: muestreo (opcional)"] --> M["Excel demostrativo de muestra"]
    A["Excel mixto integrado"] --> N2["Notebook 2: imputación"]
    N2 --> B["Excel imputado"]
    B --> N3["Notebook 3: PCA y K-means"]
    B --> E["Notebook EDA: figuras y tablas"]
    N3 --> C["Excel final de resultados"]
    C --> N4["Notebook 4: gráficos"]
    C --> G["Notebook geoespacial"]
    I["IGN/CNIG: lineas_limite.zip"] --> G
```

La ruta demostrativa es independiente de la ruta operativa. Los análisis complementarios pueden ejecutarse directamente desde sus respectivos datasets publicados.

## Índice

- [Inicio y obtención de datos](#inicio-y-obtención-de-datos)
- [Preparación y tratamiento de datos](#preparación-y-tratamiento-de-datos)
- [Análisis exploratorio](#análisis-exploratorio)
- [Análisis multivariante](#análisis-multivariante)
- [Visualización de resultados](#visualización-de-resultados)
- [Reproducibilidad y soporte](#reproducibilidad-y-soporte)

## Inicio y obtención de datos

<details>
<summary><strong>1. ¿Por dónde debo empezar para reproducir los análisis de ENDICEX?</strong></summary>

Descarga el Excel mixto integrado y cárgalo en el notebook de imputación. Contiene los datos socioeconómicos y económico-financieros disponibles de las 111 entidades. No necesitas reconstruir la muestra.

- **Dataset de entrada:** [`ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx`](01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx)
- **Notebook que debes ejecutar:** [`ENDICEX_Imputacion_mediana. GH.ipynb`](02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb) · [Abrir en Colab](https://colab.research.google.com/github/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb)
- **Salida de referencia:** [`ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx`](01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx)
- **Documentación metodológica:** [`ENDICEX_PIPELINE.md`](ENDICEX_PIPELINE.md)

**Siguiente paso:** utilizar el Excel imputado en el notebook de PCA y K-means (pregunta 7).

</details>

<details>
<summary><strong>2. ¿Cómo puedo reproducir la selección de la muestra y la obtención de datos del INE?</strong></summary>

Ejecuta el notebook demostrativo de muestreo. Utiliza fuentes del INE (Padrón 2025 y ADRH 2024) y genera una muestra ilustrativa de 111 entidades (109 ayuntamientos, Ceuta y Melilla). Las consultas actuales pueden diferir del corte temporal publicado.

- **Notebook demostrativo:** [`ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb`](02_notebooks/ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb) · [Abrir en Colab](https://colab.research.google.com/github/endicex/Endicex/blob/main/02_notebooks/ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb)
- **Dataset de salida de referencia:** [`ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx`](01_datos/ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx)

**Importante:** no hay que fusionar este resultado con el Excel mixto ni utilizarlo como entrada del notebook 2.

</details>

<details>
<summary><strong>3. ¿Tengo que integrar manualmente los datos socioeconómicos y financieros?</strong></summary>

No. El dataset mixto ya reúne los indicadores socioeconómicos y la información económico-financiera disponible de fuentes institucionales (PICEX, IDECAL y Eustat, según corresponda).

- **Dataset integrado:** [`ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx`](01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx)
- **Documentación de fuentes y proceso:** [`ENDICEX_PIPELINE.md`](ENDICEX_PIPELINE.md)

Para iniciar el análisis, carga este fichero directamente en [`ENDICEX_Imputacion_mediana. GH.ipynb`](02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb) · [Abrir en Colab](https://colab.research.google.com/github/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb).

</details>


## Preparación y tratamiento de datos

<details>
<summary><strong>4. ¿Cómo puedo reproducir la imputación de los valores ausentes?</strong></summary>

Abre el notebook 2 en Colab, carga el dataset mixto (hoja `Muestra_111`) y ejecuta las celdas en orden. El procedimiento sustituye las ocho marcas `MEDIANA` de endeudamiento por habitante (`END HAB`) por la mediana de los ayuntamientos donantes del estrato poblacional correspondiente. Ceuta y Melilla no actúan como donantes.

- **Dataset de entrada:** [`ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx`](01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx)
- **Notebook:** [`ENDICEX_Imputacion_mediana. GH.ipynb`](02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb) · [Abrir en Colab](https://colab.research.google.com/github/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb)
- **Dataset de salida de referencia:** [`ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx`](01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx)

**Validación:** comprueba que únicamente se han imputado las celdas previstas y que se han generado las hojas de control. Conserva el Excel de tu ejecución para continuar con PCA o EDA.

</details>

<details>
<summary><strong>5. ¿Cómo puedo comprobar las imputaciones realizadas?</strong></summary>

Consulta las hojas `Auditoria_END_HAB`, `Control_Donantes` y `Detalle_Donantes` del fichero imputado para revisar las sustituciones y los criterios utilizados.

- **Dataset con hojas de auditoría:** [`ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx`](01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx)
- **Código de imputación:** [`ENDICEX_Imputacion_mediana. GH.ipynb`](02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb) · [Abrir en Colab](https://colab.research.google.com/github/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb)
- **Dataset original para contraste:** [`ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx`](01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx)

</details>


## Análisis exploratorio

<details>
<summary><strong>6. ¿Cómo puedo reproducir el análisis exploratorio de datos (EDA)?</strong></summary>

Carga el Excel imputado en el notebook EDA y ejecuta sus celdas. No es necesario ejecutar PCA ni K-means. Se analizan tres indicadores sociales para 111 entidades y cuatro financieros para 101 entidades con cuentas rendidas.

- **Dataset de entrada:** [`ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx`](01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx)
- **Notebook:** [`ENDICEX_EDA_4_Bloques_Colab.ipynb`](02_notebooks/analisis_exploratorio/ENDICEX_EDA_4_Bloques_Colab.ipynb) · [Abrir en Colab](https://colab.research.google.com/github/endicex/Endicex/blob/main/02_notebooks/analisis_exploratorio/ENDICEX_EDA_4_Bloques_Colab.ipynb)
- **Carpeta de salida:** `ENDICEX_EDA_4_BLOQUES_SALIDAS/`, con subcarpetas `figuras/` y `tablas/`.
- **Documentación:** [README del EDA](02_notebooks/analisis_exploratorio/README.md).
- **Resultados de referencia:** [14 fichas gráficas en PNG y SVG y tablas descriptivas](03_resultados/analisis_exploratorio/).

**Validación:** comprueba los recuentos de 111 y 101 entidades, las ocho imputaciones y las 14 fichas. El notebook puede generar una tabla de trazabilidad con códigos INE: no debe publicarse sin revisión de confidencialidad.

</details>


## Análisis multivariante

<details>
<summary><strong>7. ¿Cómo puedo reproducir el análisis de componentes principales y K-means?</strong></summary>

Abre el notebook 3 y carga el Excel imputado. Ejecuta las celdas en orden: el procedimiento construye tres componentes analíticas y clasifica 101 entidades en cinco conglomerados.

- **Dataset de entrada:** [`ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx`](01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx)
- **Notebook:** [`ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb`](02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [Abrir en Colab](https://colab.research.google.com/github/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb)
- **Dataset de salida de referencia:** [`ENDICEX_Resultados_PCA_Kmeans_K5.xlsx`](01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx)

**Siguiente paso:** emplear el Excel de resultados generado como entrada del notebook 4 o del notebook geoespacial.

</details>

<details>
<summary><strong>8. ¿En qué archivo se encuentran los resultados definitivos de PCA y K-means?</strong></summary>

El libro final contiene las hojas `Resumen`, `101_municipios`, `Base_111` y `Metodologia`.

- **Dataset de resultados:** [`ENDICEX_Resultados_PCA_Kmeans_K5.xlsx`](01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx)
- **Notebook que lo genera:** [`ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb`](02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [Abrir en Colab](https://colab.research.google.com/github/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb)

Es el fichero de entrada de los notebooks de gráficos y cartografía.

</details>

<details>
<summary><strong>9. ¿Cómo puedo verificar los resultados obtenidos mediante K-means?</strong></summary>

Contrasta tus resultados con el Excel publicado. De las 111 entidades, 101 se clasifican y 10 quedan sin asignación.

| Perfil | Entidades |
| --- | ---: |
| K1 | 13 |
| K2 | 48 |
| K3 | 32 |
| K4 | 4 |
| K5 | 4 |
| **Total** | **101** |

Comprueba también los componentes PCA, los centroides, las siluetas y las versiones de los ficheros. Los tamaños por sí solos no garantizan la equivalencia del modelo.

- **Dataset de referencia:** [`ENDICEX_Resultados_PCA_Kmeans_K5.xlsx`](01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx)
- **Notebook:** [`ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb`](02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [Abrir en Colab](https://colab.research.google.com/github/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb)
- **Guía de controles y trazabilidad:** [`ENDICEX_PIPELINE.md`](ENDICEX_PIPELINE.md)

</details>


## Visualización de resultados

<details>
<summary><strong>10. ¿Cómo puedo reproducir los gráficos de los cinco perfiles?</strong></summary>

Carga el Excel final de PCA y K-means en el notebook 4 (hoja `Base_111`, encabezados en la cuarta fila). El notebook utiliza los resultados existentes sin reajustar el modelo.

- **Dataset de entrada:** [`ENDICEX_Resultados_PCA_Kmeans_K5.xlsx`](01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx)
- **Notebook:** [`ENDICEX_Graficos_Clusters_GH.ipynb`](02_notebooks/ENDICEX_Graficos_Clusters_GH.ipynb) · [Abrir en Colab](https://colab.research.google.com/github/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Graficos_Clusters_GH.ipynb)

Entre las salidas definidas en el código figuran:

- `ENDICEX_Comparacion_PCS_PCF1_PCF2.png`
- `ENDICEX_Comparacion_PCS_PCF1_PCF2.svg`
- `ENDICEX_Figura5_Interactiva_K5.html`
- `ENDICEX_Radiografia_Clusters_K1_K5.html`

Consulta las [figuras publicadas](04_graficos/) y los [resultados](03_resultados/). Algunos productos definidos en el código pueden no estar publicados como archivos independientes.

</details>

<details>
<summary><strong>11. ¿Cómo puedo reproducir el análisis de las entidades que no rindieron cuentas?</strong></summary>

Consulta el bloque 5 del notebook de gráficos y carga el Excel final de resultados. Examina la componente social de las diez entidades que no disponían de cuentas rendidas de 2024 en el momento del análisis. No se les asignan componentes financieros ni conglomerados.

- **Dataset de entrada:** [`ENDICEX_Resultados_PCA_Kmeans_K5.xlsx`](01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx)
- **Notebook (bloque 5):** [`ENDICEX_Graficos_Clusters_GH.ipynb`](02_notebooks/ENDICEX_Graficos_Clusters_GH.ipynb) · [Abrir en Colab](https://colab.research.google.com/github/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Graficos_Clusters_GH.ipynb)

No se pueden establecer relaciones causales entre vulnerabilidad y no rendición a partir de este análisis descriptivo.

</details>

<details>
<summary><strong>12. ¿Cómo puedo reproducir el mapa geoespacial?</strong></summary>

El notebook geoespacial requiere el libro final (hoja `Base_111`) y la cartografía oficial del IGN/CNIG. Sigue las instrucciones de descarga incluidas en el propio cuaderno.

- **Dataset de entrada:** [`ENDICEX_Resultados_PCA_Kmeans_K5.xlsx`](01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx)
- **Archivo adicional obligatorio:** `lineas_limite.zip` (IGN/CNIG; no incluido en el repositorio).
- **Notebook:** [`ENDICEX_Mapa_Geoespacial_GH.ipynb`](02_notebooks/ENDICEX_Mapa_Geoespacial_GH.ipynb) · [Abrir en Colab](https://colab.research.google.com/github/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Mapa_Geoespacial_GH.ipynb)
- **Salidas:** mapas PNG y JPG y un ZIP de resultados; consulta los [mapas publicados](03_resultados/).

No se recalculan PCA ni K-means. Revisa las salidas antes de difundirlas por su potencial identificativo.

</details>


## Reproducibilidad y soporte

<details>
<summary><strong>13. ¿Puedo ejecutar un notebook sin haber ejecutado los anteriores?</strong></summary>

Sí. Puedes comenzar en la etapa que te interese utilizando el dataset publicado correspondiente.

- Para imputación: [`ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx`](01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx).
- Para EDA o PCA y K-means: [`ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx`](01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx).
- Para gráficos o cartografía: [`ENDICEX_Resultados_PCA_Kmeans_K5.xlsx`](01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx).
- Para cartografía necesitas además `lineas_limite.zip`.

Consulta la [`ENDICEX_PIPELINE.md`](ENDICEX_PIPELINE.md) para comprobar las dependencias.

</details>

<details>
<summary><strong>14. ¿Qué hago si Google Colab no encuentra el fichero de entrada?</strong></summary>

Comprueba que has cargado el archivo en la sesión actual, que su nombre coincide exactamente con el esperado (incluidos espacios y puntos) y que has ejecutado las celdas de preparación. Algunos notebooks solicitan la carga manual mediante funciones de Colab.

- Notebook 2: [`ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx`](01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx).
- Notebook 3 y EDA: [`ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx`](01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx).
- Notebook 4 y geoespacial: [`ENDICEX_Resultados_PCA_Kmeans_K5.xlsx`](01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx).
- Geoespacial: también `lineas_limite.zip`.

Si el navegador renombra un archivo descargado añadiendo un sufijo, comprueba el nombre antes de cargarlo. Guarda los resultados antes de cerrar o reiniciar la sesión de Colab.

</details>

<details>
<summary><strong>15. ¿Dónde puedo consultar las dependencias y los requisitos técnicos?</strong></summary>

El entorno recomendado es [Google Colab](https://colab.research.google.com/). Los enlaces de esta guía abren los cuadernos mediante las rutas de GitHub. Si utilizas Jupyter Notebook o JupyterLab localmente, revisa las dependencias y adapta las funciones de carga y descarga propias de Colab.

- [`requirements.txt`](requirements.txt)
- [`environment.yml`](environment.yml)
- **Guía de ejecución:** [`ENDICEX_PIPELINE.md`](ENDICEX_PIPELINE.md)

Los enlaces de apertura no garantizan por sí solos la compatibilidad del entorno ni la ejecución integral.

</details>

<details>
<summary><strong>16. ¿Está garantizada la reproducción exacta de todos los archivos publicados?</strong></summary>

No se ha acreditado la identidad literal de los Excel mixto e imputado publicados como par entrada/salida de una misma ejecución. La guía documenta continuidad de entidades y variables, pero también diferencias en identificadores seudónimos y estructura de hojas.

- **Guía de ejecución y trazabilidad:** [`ENDICEX_PIPELINE.md`](ENDICEX_PIPELINE.md)
- **Dataset mixto publicado:** [`ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx`](01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx)
- **Dataset imputado publicado:** [`ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx`](01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) · [Descargar Excel](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx)

Para contrastes técnicos entre versiones utiliza `codigo_ine` en un entorno adecuado; no presupongas la estabilidad de `id_aleatorio`. Evita difundir datos identificativos. Las diferencias de versionado no requieren fusionar la salida del notebook 1 con el dataset mixto.

</details>

<details>
<summary><strong>17. ¿Dónde puedo comunicar una incidencia o proponer una mejora?</strong></summary>

Utiliza [Issues de ENDICEX](https://github.com/endicex/Endicex/issues). Indica el nombre exacto del notebook, el nombre del archivo de entrada, la versión o commit utilizado, el entorno de ejecución y el mensaje de error. No incluyas información identificativa ni datos de acceso.

</details>


---

**Alcance:** investigación exploratoria, muestra no representativa. Los perfiles no constituyen calificaciones de desempeño, hallazgos de fiscalización ni evidencia causal. La disponibilidad pública de los archivos no implica autorización general para reutilizarlos; consulta las condiciones de titularidad y licencia.

[Volver al proyecto](README.md) · [Consultar el pipeline completo](ENDICEX_PIPELINE.md)
