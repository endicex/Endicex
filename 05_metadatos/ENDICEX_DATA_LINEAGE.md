# ENDICEX · Trazabilidad de datos y transformaciones

[Diccionario](ENDICEX_DATA_DICTIONARY.md) · [Guía de ejecución](../ENDICEX_PIPELINE.md) · [FAQ](../FAQ_ENDICEX.md)

## Flujo analítico

```mermaid
flowchart TD
  M["Muestreo demostrativo INE"] --> DM["Excel muestra 111 (independiente)"]
  I["Excel mixto integrado de 111 entidades"] --> IMP["Imputación END HAB: 8 marcas MEDIANA"]
  IMP --> B["Excel imputado"]
  B --> EDA["EDA social 111 / financiero 101"]
  B --> S["PCA social: pobreza + renta invertida, 111"]
  B --> F["PCA financiero: deuda, gasto, inversión, 101"]
  S --> X["X: 101 × 3"]
  F --> X
  X --> K["K-means K=5"]
  K --> R["Excel final: 36 campos, resumen de grupos"]
  R --> WEB["Visualizaciones y JSON de la web"]
```

## Archivos

- [`ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx`](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Muestra_111_Cobertura_Provincial_Total.xlsx)
- [`ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx`](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_111_con_Datos_Plataforma_sin_imputaciones_para_carga.xlsx)
- [`ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx`](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_111_Anonimo_END_HAB_Imputado.xlsx)
- [`ENDICEX_Resultados_PCA_Kmeans_K5.xlsx`](https://github.com/endicex/Endicex/blob/main/01_datos/ENDICEX_Resultados_PCA_Kmeans_K5.xlsx)
- [`ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb`](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_INE_API_MUESTREO_111_GH_vd_revisado.ipynb)
- [`ENDICEX_Imputacion_mediana. GH.ipynb`](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_Imputacion_mediana.%20GH.ipynb)
- [`ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb`](https://github.com/endicex/Endicex/blob/main/02_notebooks/ENDICEX_111_PCA_CLUSTER_GH.Revisado..ipynb)
- [`ENDICEX_EDA_4_Bloques_Colab.ipynb`](https://github.com/endicex/Endicex/blob/main/02_notebooks/analisis_exploratorio/ENDICEX_EDA_4_Bloques_Colab.ipynb)

## Transformaciones

1. El Excel mixto incorpora datos de INE y datos económico-financieros de fuentes institucionales. El notebook demostrativo no genera una entrada obligatoria para el pipeline.
2. Ocho celdas de END HAB marcadas MEDIANA se sustituyen por la mediana no ponderada, redondeada a dos decimales, de ayuntamientos donantes válidos del mismo estrato. Ceuta y Melilla no son donantes. No se imputan otros indicadores. Consultar Auditoria_END_HAB, Control_Donantes y Detalle_Donantes.
3. Tipificación robusta R(x)=(x−mediana)/IQR, con tratamiento de IQR nulo conforme al código. PCA social de pobreza y renta invertida; orientación de CP1 hacia mayor pobreza. Gini y gasto absoluto son descriptores, no entradas del modelo.
4. Para 101 entidades aptas: deuda max(0,R(END HAB)); gasto abs(R(GTO HAB)); inversión abs(R(INV POR HAB)). StandardScaler de las características y PCA financiero; CP1 orientada hacia atipicidad de gasto y CP2 hacia endeudamiento elevado.
5. X=[PCS1 tipificada, PCF1 estandarizada / sqrt(2), PCF2 estandarizada / sqrt(2)]. PCS1 se estandariza ajustando sobre las 101 aptas y se aplica a 111. El bloque financiero se pondera para equilibrar su varianza agregada con el social.
6. K-means: K=5, semilla 42, n_init=50, max_iter=500 en diagnóstico. Solución publicada: K1=13, K2=48, K3=32, K4=4, K5=4; silueta media 0,4047 según notebook. K=6 tenía mayor silueta pero no cumplía tamaño mínimo de cuatro.
7. Excel final: Base_111 y 101_municipios (36 columnas; encabezados fila 4), Resumen (7 columnas), Metodologia. El JSON web contiene subconjuntos de variables y utiliza nombres diferentes; consultar campo_web del diccionario. La correspondencia es semántica y no una certificación de igualdad numérica entre versiones.

## Controles y límites

- 111 códigos INE únicos; 101 rendiciones 2024 y 10 ausencias; 8 imputaciones; perfiles no ordenados por desempeño.
- Rendición: 100 ambos ejercicios, 4 solo 2023, 1 solo 2024 y 6 ninguno. Indicador falta rendición: 0 / 0,5 / 1 respectivamente para ambos / uno / ninguno.
- Alerta de gasto: si rendida 2024 y GTO HAB y gasto recalculado positivos, marcar diferencia relativa superior al 10 %; no sustituir el dato fuente.
- Identidad literal entre versiones de Excel no certificada; los identificadores seudónimos pueden variar. Los códigos INE permiten identificar entidades. No divulgar cruces individuales adicionales.
- Definiciones contables exactas, denominadores, perímetros y fechas de extracción de fuentes financieras quedan pendientes de documentar; verificar metadatos originales de INE.
