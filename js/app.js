/**************************************
 * IMPORTS
 **************************************/
import { DISPOSICIONES, DESPACHOS } from "./config.js";
import { aFormatoTitulo, fechaLargaPeru } from "./utils.js";
import { mesNumeroATexto } from "./utils.js";
import { ejecutarExtractor } from "./extractor.js";
import { esTextoInstitucional } from "./utils.js";
import { generarWord } from "./word.js";

import "./pdf.js"; // solo efectos (listener PDF)

/**************************************
 * DOM (ESTABLE)
 **************************************/
const caseInput = document.getElementById("caseInput");
const datosApoyoInput = document.getElementById("datosApoyo");
const estado = document.getElementById("estado");

const btnTextoManual = document.getElementById("btnTextoManual");
const btnDatosExtra = document.getElementById("btnDatosExtra");
const btnGenerar = document.getElementById("btnGenerar");

const despachoSelect = document.getElementById("despachoSelect");
const chkRecordarDespacho = document.getElementById("chkRecordarDespacho");

const fiscalInput = document.getElementById("fiscalInput");
const rememberFiscalCheckbox = document.getElementById("rememberFiscal");

const delitoSelect = document.getElementById("delitoSelect");
const disposicionSelect = document.getElementById("disposicionSelect");

/**************************************
 * TOGGLES (INDEPENDIENTES)
 **************************************/
btnTextoManual.addEventListener("click", () => {
  caseInput.classList.toggle("hidden");
});

btnDatosExtra.addEventListener("click", () => {
  datosApoyoInput.classList.toggle("hidden");
});

/**************************************
 * POBLAR DESPACHOS
 **************************************/
Object.entries(DESPACHOS).forEach(([key, val]) => {
  const opt = document.createElement("option");
  opt.value = key;
  opt.textContent = val.label;
  despachoSelect.appendChild(opt);
});

/**************************************
 * RECORDAR DESPACHO
 **************************************/
const despachoGuardado = localStorage.getItem("despachoFiscal");
const recordarDespacho = localStorage.getItem("recordarDespacho") === "true";

if (recordarDespacho && despachoGuardado && DESPACHOS[despachoGuardado]) {
  // Forzar selección real del <select>
  [...despachoSelect.options].forEach(opt => {
    if (opt.value === despachoGuardado) {
      opt.selected = true;
    }
  });
  chkRecordarDespacho.checked = true;
}

// Al cambiar despacho
despachoSelect.addEventListener("change", () => {
  if (chkRecordarDespacho.checked && despachoSelect.value) {
    localStorage.setItem("despachoFiscal", despachoSelect.value);
  }
});

// Al marcar / desmarcar recordar
chkRecordarDespacho.addEventListener("change", () => {
  if (chkRecordarDespacho.checked) {
    if (!despachoSelect.value) {
      alert("Seleccione un despacho antes de recordarlo.");
      chkRecordarDespacho.checked = false;
      return;
    }
    localStorage.setItem("recordarDespacho", "true");
    localStorage.setItem("despachoFiscal", despachoSelect.value);
  } else {
    localStorage.removeItem("recordarDespacho");
    localStorage.removeItem("despachoFiscal");
  }
});


/**************************************
 * RECORDAR FISCAL RESPONSABLE (ESTABLE)
 **************************************/
const fiscalGuardado = localStorage.getItem("fiscal_responsable");
const recordarFiscal = localStorage.getItem("recordarFiscal") === "true";

if (recordarFiscal && fiscalGuardado) {
  fiscalInput.value = fiscalGuardado;
  rememberFiscalCheckbox.checked = true;
}

fiscalInput.addEventListener("input", () => {
  if (rememberFiscalCheckbox.checked) {
    localStorage.setItem("fiscal_responsable", fiscalInput.value.trim());
  }
});

rememberFiscalCheckbox.addEventListener("change", () => {
  if (rememberFiscalCheckbox.checked) {
    if (!fiscalInput.value.trim()) {
      alert("Ingrese el fiscal antes de recordarlo.");
      rememberFiscalCheckbox.checked = false;
      return;
    }
    localStorage.setItem("recordarFiscal", "true");
    localStorage.setItem("fiscal_responsable", fiscalInput.value.trim());
  } else {
    localStorage.removeItem("recordarFiscal");
    localStorage.removeItem("fiscal_responsable");
  }
});

/**************************************
 * POBLAR DELITOS
 **************************************/
Object.entries(DISPOSICIONES).forEach(([key, val]) => {
  const opt = document.createElement("option");
  opt.value = key;
  opt.textContent = val.label;
  delitoSelect.appendChild(opt);
});

delitoSelect.addEventListener("change", () => {
  disposicionSelect.innerHTML =
    '<option value="">Seleccione disposición</option>';
  disposicionSelect.disabled = true;

  const delito = DISPOSICIONES[delitoSelect.value];
  if (!delito) return;

  delito.disposiciones.forEach(d => {
    const opt = document.createElement("option");
    opt.value = d.id;
    opt.textContent = d.label;
    disposicionSelect.appendChild(opt);
  });

  disposicionSelect.disabled = false;
});

function obtenerDisposicionSeleccionada() {
  const delito = DISPOSICIONES[delitoSelect.value];
  if (!delito) return null;
  return delito.disposiciones.find(
    d => d.id === disposicionSelect.value
  ) || null;
}

/**************************************
 * BOTÓN PRINCIPAL
 **************************************/
btnGenerar.addEventListener("click", async () => {
  try {
    estado.textContent = "⏳ Generando documento…";

    const despacho = DESPACHOS[despachoSelect.value];
    if (!despacho) throw new Error("Seleccione despacho fiscal.");

    const fiscal = fiscalInput.value.trim();
    if (!fiscal) throw new Error("Ingrese fiscal responsable.");

    const seleccion = obtenerDisposicionSeleccionada();
    if (!seleccion) throw new Error("Seleccione delito y disposición.");
    
    const texto = caseInput.value + "\n\n" + datosApoyoInput.value;
    if (texto.trim().length < 50)
      throw new Error("Texto insuficiente para generar disposición.");

    const datos = await ejecutarExtractor(texto);

    // 🔧 Normalizaciones AQUÍ
    datos.mes_hecho = mesNumeroATexto(datos.mes_hecho);
    
    // 🔧 cualquier otro ajuste
   // 🔒 Blindaje institucional
      if (!esTextoInstitucional(datos.remitente)) {
        datos.remitente = "";
}

if (!esTextoInstitucional(datos.oficio)) {
  datos.oficio = "";
}


    await generarWord(
      {
        ...datos,
        despacho: despacho.texto,
        fiscal_responsable: aFormatoTitulo(fiscal),
        fecha_actual: fechaLargaPeru()
      },
      seleccion.template,
      `disposicion_${seleccion.id}.docx`
    );

    estado.textContent = "✅ Documento generado correctamente.";
  } catch (e) {
    estado.textContent = "❌ " + e.message;
  }
});
