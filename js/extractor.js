/**************************************
 * EXTRACTOR IA
 **************************************/
import { OPENAI_MODEL } from "./config.js";

function limpiarJSON(respuesta) {
  return respuesta
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();
}

function construirPromptExtractor(texto) {
  return `
TAREA:
Analiza el texto proporcionado y EXTRAe únicamente la información solicitada.

FORMATO DE SALIDA (OBLIGATORIO):
Devuelve EXCLUSIVAMENTE un objeto JSON válido con la siguiente estructura:
{
  "caso": "",
  "agraviado": "",
  "remitente": "",
  "oficio": "",
  "mes_hecho": "",
  "anio_hecho": "",
  "monto": "",
  "hechos": ""
}

REGLAS GENERALES (OBLIGATORIAS):
- NO inventes información.
- Si un dato no aparece de forma clara y expresa, devuelve "".
- Usa lenguaje formal, objetivo e impersonal.
- NO incluyas conclusiones, calificación jurídica ni valoraciones.
- NO completes información faltante con suposiciones.
- NO reformules creativamente el contenido.

REGLAS ABSOLUTAS PARA "REMITENTE" Y "OFICIO":
- NUNCA uses nombres de personas naturales (fiscales, policías, denunciantes).
- SOLO se admiten entidades institucionales (Fiscalías, Comisarías, Unidades PNP).
- El campo "oficio" debe contener un IDENTIFICADOR INSTITUCIONAL
  (ej.: "Oficio N.° 123-2024-MP-FN", "Oficio N.° 456-2024-DIRINCRI").

JERARQUÍA OBLIGATORIA PARA DETERMINAR REMITENTE Y OFICIO:

1) DERIVACIÓN O INHIBICIÓN FISCAL  
Si en el texto aparecen expresiones como:
- "se inhibe"
- "inhibición"
- "derivación"
- "derívese"
- "remítase"
- "por competencia"
- "declara su incompetencia"

ENTONCES:
- "remitente": la FISCALÍA que remite el caso (nombre institucional completo).
- "oficio": el OFICIO DE DERIVACIÓN emitido por dicha fiscalía.
- Ignora cualquier oficio policial si existe derivación fiscal.

2) DENUNCIA POLICIAL DIRECTA (SIN DERIVACIÓN FISCAL)
Si NO existe ninguna derivación o inhibición fiscal:
- "remitente": la COMISARÍA PNP denunciante.
- "oficio": el OFICIO POLICIAL con el que se remite la denuncia.

3) CASOS INCIERTOS
- Si no puedes identificar con certeza el remitente u oficio institucional,
  devuelve "" en dichos campos.

REGLAS ESTRICTAS PARA "HECHOS":
- Redacta los hechos de manera OBJETIVA, CLARA y SECUENCIAL.
- Limítate EXCLUSIVAMENTE a lo narrado en la denuncia o documento.
- NO agregues inferencias, explicaciones ni contexto adicional.
- NO reorganices los hechos de forma creativa.
- Mantén el orden cronológico original.
- Usa fechas, montos y actos concretos SOLO si están expresamente indicados.
- Si un hecho no es claro o está incompleto, NO lo desarrolles.
- La redacción debe permitir que un fiscal la incorpore directamente
  en una disposición sin necesidad de corrección.

TEXTO A ANALIZAR:
${texto}
`;
}

export async function ejecutarExtractor(texto) {
  let apiKey = localStorage.getItem("openai_api_key");
  if (!apiKey) {
    apiKey = prompt("Ingrese su API Key de OpenAI");
    if (!apiKey) throw new Error("API Key requerida");
    localStorage.setItem("openai_api_key", apiKey.trim());
  }

  const response = await fetch(
    "https://api.openai.com/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        messages: [
          { role: "user", content: construirPromptExtractor(texto) }
        ],
        temperature: 0
      })
    }
  );

  const data = await response.json();
  return JSON.parse(
    limpiarJSON(data.choices[0].message.content)
  );
}
