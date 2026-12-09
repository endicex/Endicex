# ENDICEX · Diccionario de datos y metadatos

**Versión 1.0 · 9 de diciembre de 2026.** Referencia de verificación: [commit ae84362d](https://github.com/endicex/Endicex/commit/ae84362d7d6521458c03d8aca73ae1aa2d55629a).

Se documentan **36 campos de las hojas Base_111 y 101_municipios**, 7 de Resumen y 10 de auditoría de imputación (53 fichas contextualizadas). Los encabezados se han contrastado con los Excel publicados; las transformaciones y el modelo, con los notebooks. No se han ejecutado nuevamente los modelos ni conciliado los importes con fuentes primarias.

[JSON](ENDICEX_DATA_DICTIONARY.json) · [CSV para Excel](ENDICEX_DATA_DICTIONARY.csv) · [Trazabilidad](ENDICEX_DATA_LINEAGE.md) · [FAQ](../FAQ_ENDICEX.md) · [Web interactiva](https://endicex.github.io/Endicex/#diccionario-datos)

## Convenciones

- La unidad de observación es la entidad local o ciudad autónoma; 111 iniciales y 101 clasificadas. La cobertura de las fichas indica el ámbito analítico previsto, no una nueva validación de completitud campo a campo.
- INE: Padrón 2025 y ADRH 2024 según las referencias del notebook (confirmar año efectivo de renta y definición exacta del umbral). Datos contables: PICEX, IDECAL y Eustat según entidad. Las definiciones contables precisas, denominadores y perímetros requieren documentación adicional.
- Los diez registros sin rendición de 2024 no aportan datos financieros al modelo; distinguir ausencia, cero observado y valor imputado. El nombre del Excel imputado contiene «Anonimo», pero conserva códigos INE identificativos: no es anónimo.
- Los campos de selección `inclusion_forzosa` y `requiere_fuente_institucional_especifica` están vacíos en las 111 filas de Base_111. No deben completarse por inferencia.
- La codificación de rendición se ha contrastado con las categorías y recuentos del Excel final. Se refiere al momento del análisis y no al estado actual.

## Fuentes de referencia

- [Padrón INE 29005](https://www.ine.es/jaxiT3/Tabla.htm?t=29005) y [ADRH API INE](https://www.ine.es/servergis2/rest/services/ws/ADRH_atlas_de_distribucion_de_renta_de_los_hogares/MapServer/0).
- [Guía del pipeline](../ENDICEX_PIPELINE.md) y [notebooks](../02_notebooks/).
- [Catálogo de datasets](../01_datos/). No se incluye aquí el contenido individual de los libros.

## Identificación territorial

<details>
<summary><strong>Número de registro · <code>numero</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Entero |
| Unidad | — |
| Periodo | Muestra |
| Definición | Identificador ordinal del registro en el libro. |
| Función | Organización de la base |
| Tratamiento | No interviene en PCA ni K-means. |
| Dominio / control | No usar como clave estable entre versiones. |
| Cobertura analítica | 111 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx) · [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx).

</details>

<details>
<summary><strong>Código INE · <code>codigo_ine</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Texto |
| Unidad | 5 dígitos |
| Periodo | Padrón 2025 |
| Definición | Código oficial de identificación territorial de la entidad. |
| Función | Clave de cruce y trazabilidad |
| Tratamiento | Conservar ceros iniciales; normalización a cinco dígitos. |
| Dominio / control | 111 códigos únicos; potencial identificativo. No es anónimo. |
| Cobertura analítica | 111 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb) · [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx).

</details>

<details>
<summary><strong>Identificador seudonimizado · <code>id_aleatorio</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Texto |
| Unidad | — |
| Periodo | Versión del dataset |
| Definición | Identificador alternativo de la entidad. |
| Función | Identificación en archivos y visualización |
| Tratamiento | No asumir estabilidad entre distintas versiones; no equivale a anonimización. |
| Dominio / control | Único en la base; el JSON web utiliza id; no se ha verificado equivalencia literal entre versiones. |
| Cobertura analítica | 111 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | id |

**Documentación:** [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [ENDICEX_PIPELINE.md](https://github.com/endicex/Endicex/blob/main/ENDICEX_PIPELINE.md).

</details>

<details>
<summary><strong>Provincia · <code>provincia</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Categórico nominal |
| Unidad | — |
| Periodo | Muestra |
| Definición | Provincia de pertenencia territorial. |
| Función | Filtro y contexto descriptivo |
| Tratamiento | No se incorpora al modelo. |
| Dominio / control | Categoría territorial. |
| Cobertura analítica | 111 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | provincia |

**Documentación:** [ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx) · [ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb).

</details>

<details>
<summary><strong>Comunidad o ciudad autónoma · <code>comunidad</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Categórico nominal |
| Unidad | — |
| Periodo | Muestra |
| Definición | Comunidad autónoma o ciudad autónoma de referencia. |
| Función | Filtro y contexto descriptivo |
| Tratamiento | No interviene como eje del modelo. |
| Dominio / control | Categoría territorial. |
| Cobertura analítica | 111 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | comunidad |

**Documentación:** [ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx) · [ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb).

</details>

<details>
<summary><strong>Tipo de entidad · <code>tipo_entidad</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Categórico nominal |
| Unidad | — |
| Periodo | Muestra |
| Definición | Clasificación institucional de la entidad. |
| Función | Contexto y selección de donantes |
| Tratamiento | Ceuta y Melilla no son donantes de imputación; participan en el modelo si cumplen criterios. |
| Dominio / control | Ayuntamiento (109); Ciudad autónoma (2). |
| Cobertura analítica | 111 |
| Estado | Codificación contrastada en Excel publicado |
| Equivalencia web (si procede) | tipo |

**Documentación:** [ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx) · [ENDICEX_Imputacion_mediana. GH.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb) · [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb).

</details>

<details>
<summary><strong>Población · <code>poblacion</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Entero |
| Unidad | Habitantes |
| Periodo | Padrón 2025 |
| Definición | Población municipal del Padrón utilizada para muestreo y estratificación. |
| Función | Estratificación y control de ratios |
| Tratamiento | Debe ser positiva; control de gasto por habitante. |
| Dominio / control | No interviene directamente en PCA ni K-means. |
| Cobertura analítica | 111 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | poblacion |

**Documentación:** [ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb) · [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb).

</details>

<details>
<summary><strong>Estrato poblacional · <code>estrato</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Categórico ordinal |
| Unidad | Habitantes |
| Periodo | Padrón 2025 |
| Definición | Categoría de población de la muestra. |
| Función | Muestreo, EDA e imputación |
| Tratamiento | Clasificación en cuatro estratos metodológicos. |
| Dominio / control | <5.000; 5.000–19.999; 20.000–99.999; 100.000 o más. El primer estrato se condiciona por el umbral de selección. |
| Cobertura analítica | 111 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | estrato |

**Documentación:** [ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb) · [ENDICEX_Imputacion_mediana. GH.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb) · [ENDICEX_EDA_4_Bloques_Colab.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/analisis_exploratorio/ENDICEX_EDA_4_Bloques_Colab.ipynb).

</details>

## Económico-financiera

<details>
<summary><strong>Gasto municipal · <code>GASTO MUNICIPAL</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Numérico |
| Unidad | EUR |
| Periodo | Cuentas 2024 |
| Definición | Importe de gasto registrado en la base; fuente institucional según entidad. |
| Función | EDA y control de coherencia |
| Tratamiento | Escala logarítmica en determinadas figuras; comparación de GTO HAB con gasto / población (alerta si diferencia relativa >10 %, bajo condiciones del notebook). |
| Dominio / control | 101 con rendición; no interpretar ceros de no rendición como gasto real. Concepto contable exacto y perímetro por confirmar. |
| Cobertura analítica | 101 |
| Estado | Definición documental pendiente de completar |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx) · [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [ENDICEX_EDA_4_Bloques_Colab.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/analisis_exploratorio/ENDICEX_EDA_4_Bloques_Colab.ipynb).

</details>

<details>
<summary><strong>Gasto por habitante · <code>GTO HAB</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Numérico |
| Unidad | EUR/hab. |
| Periodo | Cuentas 2024 |
| Definición | Gasto expresado por habitante, incorporado desde las fuentes institucionales. |
| Función | Variable activa PCA financiero |
| Tratamiento | Desviación absoluta respecto de mediana, dividida por IQR; posterior StandardScaler. |
| Dominio / control | No imputado por notebook 2. Denominador y concepto contable exactos por confirmar; alerta de conciliación no modifica el dato. |
| Cobertura analítica | 101 |
| Estado | Definición documental pendiente de completar |
| Equivalencia web (si procede) | gasto_hab |

**Documentación:** [ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx) · [ENDICEX_Imputacion_mediana. GH.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb) · [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [ENDICEX_EDA_4_Bloques_Colab.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/analisis_exploratorio/ENDICEX_EDA_4_Bloques_Colab.ipynb).

</details>

<details>
<summary><strong>Endeudamiento por habitante · <code>END HAB</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Numérico (marca MEDIANA en entrada) |
| Unidad | EUR/hab. |
| Periodo | Cuentas 2024 |
| Definición | Endeudamiento por habitante incorporado desde fuentes institucionales. |
| Función | Variable activa PCA financiero |
| Tratamiento | Ocho marcas MEDIANA sustituidas por mediana no ponderada de donantes del estrato (ayuntamientos con cuentas 2024 y valor observado válido), redondeada a dos decimales. PCA: max(0,R(x)). |
| Dominio / control | 101 con rendición; 8 valores imputados. Un cero observado no equivale a ausencia. Concepto de deuda y perímetro exactos por confirmar. |
| Cobertura analítica | 101 |
| Estado | Definición documental pendiente de completar |
| Equivalencia web (si procede) | deuda_hab |

**Documentación:** [ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx) · [ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) · [ENDICEX_Imputacion_mediana. GH.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb) · [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [ENDICEX_EDA_4_Bloques_Colab.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/analisis_exploratorio/ENDICEX_EDA_4_Bloques_Colab.ipynb).

</details>

<details>
<summary><strong>Inversión por habitante · <code>INV POR HAB</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Numérico |
| Unidad | EUR/hab. |
| Periodo | Cuentas 2024 |
| Definición | Inversión municipal expresada por habitante, incorporada desde fuentes institucionales. |
| Función | Variable activa PCA financiero |
| Tratamiento | Desviación absoluta respecto de la mediana, escalada por IQR; posterior StandardScaler. |
| Dominio / control | No imputado por notebook 2. Definición contable, denominador y perímetro exactos por confirmar. |
| Cobertura analítica | 101 |
| Estado | Definición documental pendiente de completar |
| Equivalencia web (si procede) | inversion_hab |

**Documentación:** [ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx) · [ENDICEX_Imputacion_mediana. GH.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb) · [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [ENDICEX_EDA_4_Bloques_Colab.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/analisis_exploratorio/ENDICEX_EDA_4_Bloques_Colab.ipynb).

</details>

## Rendición y selección

<details>
<summary><strong>Indicador de falta de rendición · <code>falta rendición</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Numérico discreto |
| Unidad | Índice |
| Periodo | 2023–2024 |
| Definición | Indicador descriptivo del estado de rendición en ambos ejercicios. |
| Función | Caracterización y control |
| Tratamiento | Codificación contrastada con Estado de rendición y ambos indicadores anuales. |
| Dominio / control | 0 = ambos rendidos (100); 0,5 = solo uno rendido (5); 1 = ninguno rendido (6). No es eje de K-means. |
| Cobertura analítica | 111 |
| Estado | Codificación contrastada en Excel publicado |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx) · [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) · [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb).

</details>

<details>
<summary><strong>Rendición 2024 · <code>cuentas 24</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Binario |
| Unidad | 0/1 |
| Periodo | 2024 |
| Definición | Disponibilidad de cuentas rendidas en el corte utilizado. |
| Función | Elegibilidad de PCA financiero y K-means |
| Tratamiento | 1 = rendida; 0 = no rendida. No se imputan los indicadores financieros de las diez entidades sin rendición. |
| Dominio / control | 101 rendidas y 10 no rendidas; no es una verificación del estado actual. |
| Cobertura analítica | 111 |
| Estado | Codificación contrastada en Excel publicado |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx) · [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) · [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb).

</details>

<details>
<summary><strong>Rendición 2023 · <code>Cuentas 23</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Binario |
| Unidad | 0/1 |
| Periodo | 2023 |
| Definición | Disponibilidad de cuentas rendidas en el corte utilizado. |
| Función | Descriptor de rendición |
| Tratamiento | 1 = rendida; 0 = no rendida. |
| Dominio / control | 104 rendidas y 7 no rendidas; no es un eje del modelo. |
| Cobertura analítica | 111 |
| Estado | Codificación contrastada en Excel publicado |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx) · [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) · [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb).

</details>

<details>
<summary><strong>Inclusión forzosa · <code>inclusion_forzosa</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Categórico; sin datos en salida |
| Unidad | — |
| Periodo | Selección |
| Definición | Campo de trazabilidad de la selección de entidades. |
| Función | Documentación muestral |
| Tratamiento | Presente en la muestra demostrativa y base mixta; ausente en la hoja Muestra_111 imputada y vacío en la salida final. |
| Dominio / control | 111 vacíos en Base_111; no inferir valores ni utilizarlo para segmentar. |
| Cobertura analítica | 0 |
| Estado | Codificación contrastada en Excel publicado |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx) · [ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx) · [ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) · [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx).

</details>

<details>
<summary><strong>Requiere fuente institucional específica · <code>requiere_fuente_institucional_especifica</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Categórico; sin datos en salida |
| Unidad | — |
| Periodo | Selección |
| Definición | Campo de trazabilidad relativo a necesidades de fuente institucional específica. |
| Función | Documentación muestral |
| Tratamiento | Presente en la muestra demostrativa y base mixta; ausente en la hoja imputada y vacío en la salida final. |
| Dominio / control | 111 vacíos en Base_111; no completar por inferencia. |
| Cobertura analítica | 0 |
| Estado | Codificación contrastada en Excel publicado |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx) · [ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx) · [ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) · [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx).

</details>

<details>
<summary><strong>Estado de rendición · <code>Estado de rendición</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Categórico nominal |
| Unidad | — |
| Periodo | 2023–2024 |
| Definición | Categoría combinada de los estados anuales de rendición. |
| Función | Descriptor |
| Tratamiento | Derivado de cuentas 23 y 24. |
| Dominio / control | Ambas cuentas rendidas (100); Sin rendición 2023 y 2024 (6); Solo cuenta 2023 (rendición parcial) (4); Solo cuenta 2024 (rendición parcial) (1). |
| Cobertura analítica | 111 |
| Estado | Codificación contrastada en Excel publicado |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) · [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb).

</details>

<details>
<summary><strong>Incidencia en rendición · <code>Incidencia en rendición</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Categórico binario |
| Unidad | Sí/No |
| Periodo | 2023–2024 |
| Definición | Identifica que no se han rendido ambas cuentas en el corte de referencia. |
| Función | Descriptor |
| Tratamiento | Sí si falta al menos un ejercicio; No si se rindieron ambos. |
| Dominio / control | Sí=11; No=100. No acredita irregularidades por sí mismo. |
| Cobertura analítica | 111 |
| Estado | Codificación contrastada en Excel publicado |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) · [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb).

</details>

<details>
<summary><strong>Participación en clustering 3D · <code>Participa en clustering 3D</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Categórico binario |
| Unidad | Sí/No |
| Periodo | Modelo publicado |
| Definición | Marca de inclusión en la matriz tridimensional del análisis. |
| Función | Elegibilidad |
| Tratamiento | Cuentas 2024 rendidas e indicadores financieros completos, no negativos y válidos. |
| Dominio / control | Sí=101; No=10. |
| Cobertura analítica | 111 |
| Estado | Codificación contrastada en Excel publicado |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) · [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb).

</details>

<details>
<summary><strong>Situación analítica · <code>Situacion analitica</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Categórico nominal |
| Unidad | — |
| Periodo | Modelo publicado |
| Definición | Estado final de inclusión en la segmentación. |
| Función | Descriptor de resultado |
| Tratamiento | Asignado según presencia de etiqueta K5. |
| Dominio / control | Clasificada en K-means (K=5): 101; No participa en K-means: 10. |
| Cobertura analítica | 111 |
| Estado | Codificación contrastada en Excel publicado |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) · [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb).

</details>

## Socioeconómica

<details>
<summary><strong>Renta neta media por persona · <code>renta_media_persona</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Numérico |
| Unidad | EUR/persona |
| Periodo | ADRH 2024 |
| Definición | Renta neta media por persona de la población de referencia. |
| Función | Variable activa PCA social |
| Tratamiento | Inversión del signo, tipificación robusta (mediana/IQR); PCA social orientado hacia mayor pobreza. |
| Dominio / control | 111 entidades; campo fuente dato1 según notebook; verificar año de renta efectivo y metodología INE. |
| Cobertura analítica | 111 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | renta |

**Documentación:** [ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb) · [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [ENDICEX_EDA_4_Bloques_Colab.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/analisis_exploratorio/ENDICEX_EDA_4_Bloques_Colab.ipynb).

</details>

<details>
<summary><strong>Índice de Gini · <code>gini</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Numérico |
| Unidad | Índice 0–100 |
| Periodo | ADRH 2024 |
| Definición | Medida de desigualdad de renta; mayor valor indica mayor desigualdad. |
| Función | Descriptor EDA y perfiles; no variable activa del PCA ni K-means |
| Tratamiento | Sin transformación para el PCA; análisis descriptivo. |
| Dominio / control | Dominio conceptual 0–100; dato9 según notebook. |
| Cobertura analítica | 111 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | gini |

**Documentación:** [ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb) · [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [ENDICEX_EDA_4_Bloques_Colab.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/analisis_exploratorio/ENDICEX_EDA_4_Bloques_Colab.ipynb).

</details>

<details>
<summary><strong>Pobreza relativa total · <code>pobreza_total_60</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Numérico |
| Unidad | % |
| Periodo | ADRH 2024 |
| Definición | Porcentaje de población por debajo del umbral del 60 % de la mediana de renta definido por la fuente. |
| Función | Variable activa PCA social |
| Tratamiento | Tipificación robusta (mediana/IQR); orientación de CP1 positiva hacia pobreza. |
| Dominio / control | Dominio 0–100; dato4 según notebook; verificar referencia exacta del umbral INE. |
| Cobertura analítica | 111 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | pobreza |

**Documentación:** [ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb) · [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [ENDICEX_EDA_4_Bloques_Colab.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/analisis_exploratorio/ENDICEX_EDA_4_Bloques_Colab.ipynb).

</details>

## Componentes principales

<details>
<summary><strong>Primera componente social bruta · <code>PC1 social (bruto)</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Numérico |
| Unidad | Adimensional |
| Periodo | Modelo publicado |
| Definición | Primera puntuación del PCA de pobreza y renta invertida, tipificadas robustamente. |
| Función | Síntesis de vulnerabilidad socioeconómica relativa |
| Tratamiento | PCA con dos variables; signo orientado para correlación positiva con pobreza. |
| Dominio / control | 111 entidades; no es una probabilidad ni un índice de desempeño. |
| Cobertura analítica | 111 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx).

</details>

<details>
<summary><strong>Primera componente social tipificada (PCS1) · <code>PC1 social tipificado</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Numérico |
| Unidad | Adimensional |
| Periodo | Modelo publicado |
| Definición | PC1 social estandarizada con media y desviación de las 101 entidades aptas. |
| Función | Primer eje de X |
| Tratamiento | StandardScaler ajustado sobre aptas; aplicado a las 111. |
| Dominio / control | 111 puntuaciones sociales; 101 se incorporan a K-means. |
| Cobertura analítica | 111 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | pc_social |

**Documentación:** [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx).

</details>

<details>
<summary><strong>Primera componente financiera bruta · <code>PC1 financiero (bruto)</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Numérico |
| Unidad | Adimensional |
| Periodo | Modelo publicado |
| Definición | Primera puntuación del PCA sobre tres características financieras estandarizadas. |
| Función | Síntesis financiera |
| Tratamiento | Signo orientado hacia carga positiva de atipicidad de gasto. |
| Dominio / control | Solo entidades aptas; no equivale a un indicador univariante. |
| Cobertura analítica | 101 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx).

</details>

<details>
<summary><strong>Segunda componente financiera bruta · <code>PC2 financiero (bruto)</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Numérico |
| Unidad | Adimensional |
| Periodo | Modelo publicado |
| Definición | Segunda puntuación del PCA financiero. |
| Función | Síntesis financiera |
| Tratamiento | Signo orientado hacia carga positiva de endeudamiento elevado. |
| Dominio / control | Solo entidades aptas; no equivale a un indicador univariante. |
| Cobertura analítica | 101 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx).

</details>

<details>
<summary><strong>Primera componente financiera ponderada (PCF1) · <code>PC1 financiero ponderado</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Numérico |
| Unidad | Adimensional |
| Periodo | Modelo publicado |
| Definición | PC1 financiera reestandarizada y ponderada. |
| Función | Segundo eje de X |
| Tratamiento | StandardScaler de PC1 financiera / sqrt(2). |
| Dominio / control | Solo 101 aptas; el factor equilibra la varianza agregada del bloque financiero con el social. |
| Cobertura analítica | 101 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | pc_fin1 |

**Documentación:** [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx).

</details>

<details>
<summary><strong>Segunda componente financiera ponderada (PCF2) · <code>PC2 financiero ponderado</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Numérico |
| Unidad | Adimensional |
| Periodo | Modelo publicado |
| Definición | PC2 financiera reestandarizada y ponderada. |
| Función | Tercer eje de X |
| Tratamiento | StandardScaler de PC2 financiera / sqrt(2). |
| Dominio / control | Solo 101 aptas; no se calcula para las no clasificadas. |
| Cobertura analítica | 101 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | pc_fin2 |

**Documentación:** [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx).

</details>

## Ingeniería de características

<details>
<summary><strong>Desviación superior de deuda · <code>Alerta deuda alta (IQR)</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Numérico |
| Unidad | Adimensional |
| Periodo | Modelo publicado |
| Definición | Característica financiera que mide desviación positiva respecto de la mediana de deuda por habitante. |
| Función | Entrada PCA financiero |
| Tratamiento | max(0,R(END HAB)); R(x)=(x-mediana)/IQR. |
| Dominio / control | No negativa; cero también puede indicar deuda igual o inferior a la mediana. No es alerta acreditada de auditoría. |
| Cobertura analítica | 101 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx).

</details>

<details>
<summary><strong>Atipicidad del gasto · <code>Atipicidad gasto (IQR)</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Numérico |
| Unidad | Adimensional |
| Periodo | Modelo publicado |
| Definición | Magnitud de la desviación del gasto por habitante respecto de la mediana. |
| Función | Entrada PCA financiero |
| Tratamiento | abs(R(GTO HAB)). |
| Dominio / control | No negativa; no distingue dirección del gasto ni mide eficiencia. |
| Cobertura analítica | 101 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx).

</details>

<details>
<summary><strong>Atipicidad de la inversión · <code>Atipicidad inversion (IQR)</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Numérico |
| Unidad | Adimensional |
| Periodo | Modelo publicado |
| Definición | Magnitud de la desviación de la inversión por habitante respecto de la mediana. |
| Función | Entrada PCA financiero |
| Tratamiento | abs(R(INV POR HAB)). |
| Dominio / control | No negativa; no distingue dirección ni mide calidad de inversión. |
| Cobertura analítica | 101 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx).

</details>

## Conglomerados y diagnóstico

<details>
<summary><strong>Conglomerado K-means · <code>Cluster K-means K5</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Categórico nominal |
| Unidad | K1–K5 |
| Periodo | Modelo publicado |
| Definición | Perfil asignado según K-means sobre X tridimensional. |
| Función | Resultado principal |
| Tratamiento | K=5, semilla 42, n_init=50, max_iter=500 en diagnóstico; etiquetas finales remapeadas. |
| Dominio / control | K1=13; K2=48; K3=32; K4=4; K5=4; 10 sin asignación. No es ranking. |
| Cobertura analítica | 101 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | cluster |

**Documentación:** [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx).

</details>

<details>
<summary><strong>Distancia al centroide · <code>Distancia euclidea centroide 3D</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Numérico |
| Unidad | Adimensional |
| Periodo | Modelo publicado |
| Definición | Distancia euclídea entre la observación y el centroide de su grupo en X. |
| Función | Diagnóstico de centralidad |
| Tratamiento | Norma euclídea de x_i menos centroide del grupo. |
| Dominio / control | No negativa; depende del escalado; no mide riesgo ni desempeño. |
| Cobertura analítica | 101 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | distancia |

**Documentación:** [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx).

</details>

<details>
<summary><strong>Coeficiente de silueta individual · <code>Silueta individual K5</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Base_111 / 101_municipios |
| Tipo | Numérico |
| Unidad | Índice −1 a 1 |
| Periodo | Modelo publicado |
| Definición | Compara distancia media intragrupo a(i) y menor distancia media a otro grupo b(i). |
| Función | Diagnóstico de separación y cohesión |
| Tratamiento | s(i)=(b(i)−a(i))/max(a(i),b(i)); calculado sobre X y etiquetas K=5. |
| Dominio / control | Rango [−1,1]; no mide calidad de gestión. |
| Cobertura analítica | 101 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | silueta |

**Documentación:** [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb) · [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx).

</details>

## Resumen de perfiles

<details>
<summary><strong>Identificador del perfil · <code>Cluster K-means K5</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Resumen |
| Tipo | Categórico |
| Unidad | K1–K5 |
| Periodo | Modelo publicado |
| Definición | Etiqueta nominal del conglomerado. |
| Función | Resumen agregado por conglomerado |
| Tratamiento | Agregación por Cluster K-means K5 sobre 101_municipios. |
| Dominio / control | Cinco filas; no extrapolar; K4 y K5 solo tienen cuatro entidades. |
| Cobertura analítica | 5 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | cluster |

**Documentación:** [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) · [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb).

</details>

<details>
<summary><strong>Número de entidades · <code>Entidades</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Resumen |
| Tipo | Entero |
| Unidad | Entidades |
| Periodo | Modelo publicado |
| Definición | Recuento de entidades clasificadas en cada grupo. |
| Función | Resumen agregado por conglomerado |
| Tratamiento | Agregación por Cluster K-means K5 sobre 101_municipios. |
| Dominio / control | Cinco filas; no extrapolar; K4 y K5 solo tienen cuatro entidades. |
| Cobertura analítica | 5 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | n |

**Documentación:** [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) · [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb).

</details>

<details>
<summary><strong>Silueta media · <code>Silueta_media</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Resumen |
| Tipo | Numérico |
| Unidad | Índice −1 a 1 |
| Periodo | Modelo publicado |
| Definición | Media aritmética de las siluetas individuales del grupo. |
| Función | Resumen agregado por conglomerado |
| Tratamiento | Agregación por Cluster K-means K5 sobre 101_municipios. |
| Dominio / control | Cinco filas; no extrapolar; K4 y K5 solo tienen cuatro entidades. |
| Cobertura analítica | 5 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | silueta_media |

**Documentación:** [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) · [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb).

</details>

<details>
<summary><strong>Distancia media al centroide · <code>Distancia_media_centroide</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Resumen |
| Tipo | Numérico |
| Unidad | Adimensional |
| Periodo | Modelo publicado |
| Definición | Media de las distancias euclídeas individuales del grupo. |
| Función | Resumen agregado por conglomerado |
| Tratamiento | Agregación por Cluster K-means K5 sobre 101_municipios. |
| Dominio / control | Cinco filas; no extrapolar; K4 y K5 solo tienen cuatro entidades. |
| Cobertura analítica | 5 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | distancia_media |

**Documentación:** [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) · [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb).

</details>

<details>
<summary><strong>Media PCS1 · <code>PC1_social_medio</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Resumen |
| Tipo | Numérico |
| Unidad | Adimensional |
| Periodo | Modelo publicado |
| Definición | Media de PC1 social tipificado del grupo; coordenada de su centroide. |
| Función | Resumen agregado por conglomerado |
| Tratamiento | Agregación por Cluster K-means K5 sobre 101_municipios. |
| Dominio / control | Cinco filas; no extrapolar; K4 y K5 solo tienen cuatro entidades. |
| Cobertura analítica | 5 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | pc_social_medio |

**Documentación:** [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) · [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb).

</details>

<details>
<summary><strong>Media PCF1 · <code>PC1_financiero_medio</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Resumen |
| Tipo | Numérico |
| Unidad | Adimensional |
| Periodo | Modelo publicado |
| Definición | Media de PC1 financiero ponderado del grupo; coordenada de su centroide. |
| Función | Resumen agregado por conglomerado |
| Tratamiento | Agregación por Cluster K-means K5 sobre 101_municipios. |
| Dominio / control | Cinco filas; no extrapolar; K4 y K5 solo tienen cuatro entidades. |
| Cobertura analítica | 5 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | pc_fin1_medio |

**Documentación:** [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) · [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb).

</details>

<details>
<summary><strong>Media PCF2 · <code>PC2_financiero_medio</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx |
| Hojas | Resumen |
| Tipo | Numérico |
| Unidad | Adimensional |
| Periodo | Modelo publicado |
| Definición | Media de PC2 financiero ponderado del grupo; coordenada de su centroide. |
| Función | Resumen agregado por conglomerado |
| Tratamiento | Agregación por Cluster K-means K5 sobre 101_municipios. |
| Dominio / control | Cinco filas; no extrapolar; K4 y K5 solo tienen cuatro entidades. |
| Cobertura analítica | 5 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | pc_fin2_medio |

**Documentación:** [ENDICEX_Resultados_PCA_Kmeans_K5.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx) · [ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb).

</details>

## Auditoría de imputación

<details>
<summary><strong>Código INE de auditoría · <code>codigo_ine</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx |
| Hojas | Auditoria_END_HAB / Detalle_Donantes |
| Tipo | Texto |
| Unidad | 5 dígitos |
| Periodo | Imputación publicada |
| Definición | Código de la entidad imputada o donante. |
| Función | Trazabilidad de END HAB |
| Tratamiento | Generado o conservado por notebook de imputación. |
| Dominio / control | Consultar solo en contexto de trazabilidad; evitar difundir identificadores o cruces individuales. |
| Cobertura analítica | Variable según hoja |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) · [ENDICEX_Imputacion_mediana. GH.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb).

</details>

<details>
<summary><strong>Identificador seudonimizado de auditoría · <code>id_aleatorio</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx |
| Hojas | Auditoria_END_HAB / Detalle_Donantes |
| Tipo | Texto |
| Unidad | — |
| Periodo | Imputación publicada |
| Definición | Identificador asociado al registro en el libro imputado. |
| Función | Trazabilidad de END HAB |
| Tratamiento | Generado o conservado por notebook de imputación. |
| Dominio / control | Consultar solo en contexto de trazabilidad; evitar difundir identificadores o cruces individuales. |
| Cobertura analítica | Variable según hoja |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) · [ENDICEX_Imputacion_mediana. GH.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb).

</details>

<details>
<summary><strong>Estrato de auditoría · <code>estrato</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx |
| Hojas | Auditoria_END_HAB / Detalle_Donantes |
| Tipo | Categórico |
| Unidad | Habitantes |
| Periodo | Imputación publicada |
| Definición | Estrato poblacional del registro imputado o donante. |
| Función | Trazabilidad de END HAB |
| Tratamiento | Generado o conservado por notebook de imputación. |
| Dominio / control | Consultar solo en contexto de trazabilidad; evitar difundir identificadores o cruces individuales. |
| Cobertura analítica | Variable según hoja |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) · [ENDICEX_Imputacion_mediana. GH.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb).

</details>

<details>
<summary><strong>Valor original pendiente · <code>END HAB original</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx |
| Hojas | Auditoria_END_HAB |
| Tipo | Texto |
| Unidad | — |
| Periodo | Imputación publicada |
| Definición | Marca literal MEDIANA en las ocho celdas que se sustituyen. |
| Función | Trazabilidad de END HAB |
| Tratamiento | Generado o conservado por notebook de imputación. |
| Dominio / control | Consultar solo en contexto de trazabilidad; evitar difundir identificadores o cruces individuales. |
| Cobertura analítica | 8 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) · [ENDICEX_Imputacion_mediana. GH.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb).

</details>

<details>
<summary><strong>Valor imputado · <code>END HAB imputado</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx |
| Hojas | Auditoria_END_HAB |
| Tipo | Numérico |
| Unidad | EUR/hab. |
| Periodo | Imputación publicada |
| Definición | Mediana no ponderada del estrato, redondeada a dos decimales. |
| Función | Trazabilidad de END HAB |
| Tratamiento | Generado o conservado por notebook de imputación. |
| Dominio / control | Consultar solo en contexto de trazabilidad; evitar difundir identificadores o cruces individuales. |
| Cobertura analítica | 8 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) · [ENDICEX_Imputacion_mediana. GH.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb).

</details>

<details>
<summary><strong>Número de donantes · <code>N donantes</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx |
| Hojas | Auditoria_END_HAB / Control_Donantes |
| Tipo | Entero |
| Unidad | Entidades |
| Periodo | Imputación publicada |
| Definición | Recuento de ayuntamientos observados válidos del estrato. |
| Función | Trazabilidad de END HAB |
| Tratamiento | Generado o conservado por notebook de imputación. |
| Dominio / control | Consultar solo en contexto de trazabilidad; evitar difundir identificadores o cruces individuales. |
| Cobertura analítica | Variable según hoja |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) · [ENDICEX_Imputacion_mediana. GH.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb).

</details>

<details>
<summary><strong>Método aplicado · <code>Método</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx |
| Hojas | Auditoria_END_HAB |
| Tipo | Texto |
| Unidad | — |
| Periodo | Imputación publicada |
| Definición | Descripción del criterio de imputación. |
| Función | Trazabilidad de END HAB |
| Tratamiento | Generado o conservado por notebook de imputación. |
| Dominio / control | Consultar solo en contexto de trazabilidad; evitar difundir identificadores o cruces individuales. |
| Cobertura analítica | 8 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) · [ENDICEX_Imputacion_mediana. GH.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb).

</details>

<details>
<summary><strong>Estrato del control · <code>Estrato</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx |
| Hojas | Control_Donantes |
| Tipo | Categórico |
| Unidad | Habitantes |
| Periodo | Imputación publicada |
| Definición | Categoría poblacional para el resumen de donantes. |
| Función | Trazabilidad de END HAB |
| Tratamiento | Generado o conservado por notebook de imputación. |
| Dominio / control | Consultar solo en contexto de trazabilidad; evitar difundir identificadores o cruces individuales. |
| Cobertura analítica | 4 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) · [ENDICEX_Imputacion_mediana. GH.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb).

</details>

<details>
<summary><strong>Mediana de donantes · <code>Mediana END HAB (€/hab.)</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx |
| Hojas | Control_Donantes |
| Tipo | Numérico |
| Unidad | EUR/hab. |
| Periodo | Imputación publicada |
| Definición | Mediana no ponderada de la deuda por habitante de donantes válidos. |
| Función | Trazabilidad de END HAB |
| Tratamiento | Generado o conservado por notebook de imputación. |
| Dominio / control | Consultar solo en contexto de trazabilidad; evitar difundir identificadores o cruces individuales. |
| Cobertura analítica | 4 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) · [ENDICEX_Imputacion_mediana. GH.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb).

</details>

<details>
<summary><strong>Valor observado del donante · <code>END HAB observado</code></strong></summary>

| Metadato | Descripción |
| --- | --- |
| Archivo | 01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx |
| Hojas | Detalle_Donantes |
| Tipo | Numérico |
| Unidad | EUR/hab. |
| Periodo | Imputación publicada |
| Definición | Deuda por habitante válida observada en un ayuntamiento donante. |
| Función | Trazabilidad de END HAB |
| Tratamiento | Generado o conservado por notebook de imputación. |
| Dominio / control | Consultar solo en contexto de trazabilidad; evitar difundir identificadores o cruces individuales. |
| Cobertura analítica | 91 |
| Estado | Contrastado con código y estructura Excel |
| Equivalencia web (si procede) | — |

**Documentación:** [ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx) · [ENDICEX_Imputacion_mediana. GH.ipynb](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb).

</details>


## Alcance y mantenimiento

La muestra es exploratoria y no representativa. Los indicadores y perfiles no constituyen hallazgos de fiscalización ni calificaciones de desempeño. No se publican registros individuales adicionales. Este diccionario complementa, no sustituye, los metadatos oficiales de cada fuente. Los campos auxiliares de muestreo quedan fuera del alcance de esta primera versión.
