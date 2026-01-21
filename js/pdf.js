/**************************************
 * PDF → TEXTO
 **************************************/
const pdfInput = document.getElementById("pdfInput");
const caseInput = document.getElementById("caseInput");
const estado = document.getElementById("estado");

pdfInput.addEventListener("change", async () => {
  const file = pdfInput.files[0];
  if (!file) return;

  estado.textContent = "📄 Procesando PDF…";
  const reader = new FileReader();

  reader.onload = async () => {
    const pdf = await pdfjsLib.getDocument(
      new Uint8Array(reader.result)
    ).promise;

    let texto = "";

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      texto += content.items.map(it => it.str).join(" ") + "\n";
    }

    caseInput.value = texto;
    estado.textContent = "✅ PDF cargado correctamente.";
  };

  reader.readAsArrayBuffer(file);
});
