# ENDICEX · Notebooks

**[Diccionario de datos y metadatos](../05_metadatos/README.md)** · [Explorador interactivo](https://endicex.github.io/Endicex/#diccionario-datos).


[FAQ y guía de usuario](../FAQ_ENDICEX.md) · [Catálogo de datasets](../01_datos/) · [Pipeline detallado](../ENDICEX_PIPELINE.md)

**Ruta principal: notebooks 2, 3 y 4.** El notebook 1 es demostrativo. EDA y cartografía son complementarios. Se recomienda Google Colab; la ejecución local puede exigir adaptar la gestión de archivos y dependencias.

| Notebook (nombre exacto) | Entrada | Salida / referencia |
| --- | --- | --- |
| [`ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb`](ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb) · [Colab](https://colab.research.google.com/github/endicex/Endicex/blob/main/02_notebooks/ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb) | Fuentes INE | [`ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx`](../01_datos/ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx) |
| [`ENDICEX_Imputacion_mediana. GH.ipynb`](ENDICEX_Imputacion_mediana.%20GH.ipynb) · [Colab](https://colab.research.google.com/github/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb) | [`ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx`](../01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx) | [`ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx`](../01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) |
| [`ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb`](ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [Colab](https://colab.research.google.com/github/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) | [`ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx`](../01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) | [`ENDICEX_Resultados_PCA_Kmeans_K5.xlsx`](../01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) |
| [`ENDICEX_Graficos_Clusters_GH.ipynb`](ENDICEX_Graficos_Clusters_GH.ipynb) · [Colab](https://colab.research.google.com/github/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Graficos_Clusters_GH.ipynb) | [`ENDICEX_Resultados_PCA_Kmeans_K5.xlsx`](../01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) | [Gráficos](../04_graficos/) |
| [`ENDICEX_EDA_4_Bloques_Colab.ipynb`](analisis_exploratorio/ENDICEX_EDA_4_Bloques_Colab.ipynb) · [Colab](https://colab.research.google.com/github/endicex/Endicex/blob/main/02_notebooks/analisis_exploratorio/ENDICEX_EDA_4_Bloques_Colab.ipynb) | [`ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx`](../01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) | [14 fichas y tablas](../03_resultados/analisis_exploratorio/) |
| [`ENDICEX_Mapa_Geoespacial_GH.ipynb`](ENDICEX_Mapa_Geoespacial_GH.ipynb) · [Colab](https://colab.research.google.com/github/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Mapa_Geoespacial_GH.ipynb) | [`ENDICEX_Resultados_PCA_Kmeans_K5.xlsx`](../01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) + `lineas_limite.zip` (IGN/CNIG) | [Mapas](../03_resultados/) |

El Excel mixto ya contiene los datos necesarios y no requiere integrar el resultado del notebook demostrativo. Los archivos de salida de referencia permiten comenzar en una etapa intermedia.

Para el EDA consulta su [documentación específica](analisis_exploratorio/README.md). Para dependencias de ejecución local consulta [requirements.txt](../requirements.txt) y [environment.yml](../environment.yml).

**Precaución:** resultados exploratorios, no hallazgos de fiscalización. La ejecución integral y la equivalencia literal entre versiones requieren validación.

[Volver al repositorio](../)
