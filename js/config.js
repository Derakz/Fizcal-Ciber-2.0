/**************************************
 * CONFIGURACIÓN GENERAL
 **************************************/
export const OPENAI_MODEL = "gpt-4.1-mini";

/**************************************
 * DISPOSICIONES
 **************************************/
export const DISPOSICIONES = {
  fraude: {
    label: "Fraude Informático",
    disposiciones: [
      {
        id: "apertura_fraude",
        label: "Disposición de Apertura",
        template: "templates/plantilla_apertura_fraude.docx"
      },
      {
        id: "archivo_monto",
        label: "Archivo Liminar – Monto Mínimo",
        template: "templates/plantilla_archivo_monto_minimo.docx"
      }
    ]
  },
  suplantacion: {
    label: "Suplantación de Identidad",
    disposiciones: [
      {
        id: "apertura_suplantacion",
        label: "Disposición de Apertura",
        template: "templates/plantilla_apertura_suplantacion.docx"
      }
    ]
  }
};

/**************************************
 * DESPACHOS
 **************************************/
export const DESPACHOS = {
  pfcc_1_1: { label:"Primera Fiscalía Corporativa Especializada en Ciberdelincuencia – 1° Despacho", texto:"Primera Fiscalía Corporativa Especializada en Ciberdelincuencia – 1° Despacho" },
  pfcc_1_2: { label:"Primera Fiscalía Corporativa Especializada en Ciberdelincuencia – 2° Despacho", texto:"Primera Fiscalía Corporativa Especializada en Ciberdelincuencia – 2° Despacho" },
  pfcc_1_3: { label:"Primera Fiscalía Corporativa Especializada en Ciberdelincuencia – 3° Despacho", texto:"Primera Fiscalía Corporativa Especializada en Ciberdelincuencia – 3° Despacho" },
  pfcc_1_4: { label:"Primera Fiscalía Corporativa Especializada en Ciberdelincuencia – 4° Despacho", texto:"Primera Fiscalía Corporativa Especializada en Ciberdelincuencia – 4° Despacho" },
  pfcc_1_5: { label:"Primera Fiscalía Corporativa Especializada en Ciberdelincuencia – 5° Despacho", texto:"Primera Fiscalía Corporativa Especializada en Ciberdelincuencia – 5° Despacho" },

  pfcc_2_1: { label:"Segunda Fiscalía Corporativa Especializada en Ciberdelincuencia – 1° Despacho", texto:"Segunda Fiscalía Corporativa Especializada en Ciberdelincuencia – 1° Despacho" },
  pfcc_2_2: { label:"Segunda Fiscalía Corporativa Especializada en Ciberdelincuencia – 2° Despacho", texto:"Segunda Fiscalía Corporativa Especializada en Ciberdelincuencia – 2° Despacho" },
  pfcc_2_3: { label:"Segunda Fiscalía Corporativa Especializada en Ciberdelincuencia – 3° Despacho", texto:"Segunda Fiscalía Corporativa Especializada en Ciberdelincuencia – 3° Despacho" },
  pfcc_2_4: { label:"Segunda Fiscalía Corporativa Especializada en Ciberdelincuencia – 4° Despacho", texto:"Segunda Fiscalía Corporativa Especializada en Ciberdelincuencia – 4° Despacho" },
  pfcc_2_5: { label:"Segunda Fiscalía Corporativa Especializada en Ciberdelincuencia – 5° Despacho", texto:"Segunda Fiscalía Corporativa Especializada en Ciberdelincuencia – 5° Despacho" }
};