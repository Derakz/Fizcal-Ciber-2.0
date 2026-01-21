import { DESPACHOS } from "./config.js";
import { DISPOSICIONES } from "./config.js";

document.addEventListener("DOMContentLoaded", () => {

  const despachoSelect = document.getElementById("despachoSelect");
  const delitoSelect = document.getElementById("delitoSelect");
  const disposicionSelect = document.getElementById("disposicionSelect");

  /* ===== DESPACHOS ===== */
  despachoSelect.innerHTML = '<option value="">Seleccione despacho</option>';

  Object.entries(DESPACHOS).forEach(([key, val]) => {
    const opt = document.createElement("option");
    opt.value = key;
    opt.textContent = val.label;
    despachoSelect.appendChild(opt);
  });

  /* ===== DELITOS ===== */
  delitoSelect.innerHTML = '<option value="">Seleccione delito</option>';

  Object.entries(DISPOSICIONES).forEach(([key, val]) => {
    const opt = document.createElement("option");
    opt.value = key;
    opt.textContent = val.label;
    delitoSelect.appendChild(opt);
  });

  /* ===== DISPOSICIONES ===== */
  disposicionSelect.innerHTML = '<option value="">Seleccione disposición</option>';
  disposicionSelect.disabled = true;

  delitoSelect.addEventListener("change", () => {
    disposicionSelect.innerHTML = '<option value="">Seleccione disposición</option>';
    disposicionSelect.disabled = true;

    const delito = delitoSelect.value;
    if (!delito || !DISPOSICIONES[delito]) return;

    DISPOSICIONES[delito].disposiciones.forEach(d => {
      const opt = document.createElement("option");
      opt.value = d.id;
      opt.textContent = d.label;
      disposicionSelect.appendChild(opt);
    });

    disposicionSelect.disabled = false;
  });

});