# ENDICEX · Catálogo de datasets

**[Diccionario de datos y metadatos](../05_metadatos/README.md)** · [Explorador interactivo](https://endicex.github.io/Endicex/#diccionario-datos).


Los cuatro Excel publicados desempeñan funciones distintas. Para reproducir los análisis, empieza por el **Excel mixto ya integrado**. La muestra demostrativa del INE no se fusiona con él.

[FAQ y guía de usuario](../FAQ_ENDICEX.md) · [Pipeline](../ENDICEX_PIPELINE.md) · [Notebooks](../02_notebooks/)

| Archivo exacto | Contenido y función | Uso |
| --- | --- | --- |
| [`ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx`](ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx) | Base mixta de 111 entidades con datos socioeconómicos y financieros disponibles, sin imputaciones de END HAB. | Entrada del [notebook 2](../02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb). |
| [`ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx`](ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) | Base preparada; ocho imputaciones de endeudamiento por habitante y hojas de auditoría. | Entrada del [notebook 3](../02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) y del [EDA](../02_notebooks/analisis_exploratorio/ENDICEX_EDA_4_Bloques_Colab.ipynb). |
| [`ENDICEX_Resultados_PCA_Kmeans_K5.xlsx`](ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) | Resultados PCA y K-means: 101 entidades clasificadas y 10 sin asignación. | Entrada del [notebook 4](../02_notebooks/ENDICEX_Graficos_Clusters_GH.ipynb) y del [geoespacial](../02_notebooks/ENDICEX_Mapa_Geoespacial_GH.ipynb). |
| [`ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx`](ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx) | Muestra demostrativa y obtención de indicadores INE. | Salida del [notebook 1](../02_notebooks/ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb); ruta independiente. |

## Descargas directas

- [`ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx`](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx)
- [`ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx`](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx)
- [`ENDICEX_Resultados_PCA_Kmeans_K5.xlsx`](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx)
- [`ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx`](https://raw.githubusercontent.com/endicex/Endicex/main/01_datos/ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx)

## Controles y alcance

- Comprueba las 111 entidades iniciales, las ocho imputaciones y las 101 entidades clasificadas.
- La distribución de referencia es K1=13, K2=48, K3=32, K4=4, K5=4.
- Consulta las hojas de auditoría del Excel imputado y las hojas `Resumen`, `101_municipios`, `Base_111` y `Metodologia` del Excel final.
- Los identificadores seudónimos pueden variar entre versiones. La guía del pipeline documenta las limitaciones de equivalencia literal entre los Excel; utiliza códigos INE únicamente para contraste técnico en un entorno apropiado.
- Revisa las condiciones de titularidad y licencia, y evita difundir cruces o salidas identificativas. La investigación es exploratoria, no representativa y no constituye resultados de fiscalización.

[Volver al proyecto](../)
