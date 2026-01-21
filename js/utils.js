/**************************************
 * UTILIDADES
 **************************************/
export function aFormatoTitulo(t) {
  return t
    ? t
        .toLowerCase()
        .split(" ")
        .filter(p => p)
        .map(p => p[0].toUpperCase() + p.slice(1))
        .join(" ")
    : "";
}

export function mesNumeroATexto(mes) {
  const meses = {
    "1":"enero","2":"febrero","3":"marzo","4":"abril",
    "5":"mayo","6":"junio","7":"julio","8":"agosto",
    "9":"septiembre","10":"octubre","11":"noviembre","12":"diciembre"
  };
  return meses[mes] || "";
}

export function fechaLargaPeru(d = new Date()) {
  const m = [
    "enero","febrero","marzo","abril","mayo","junio",
    "julio","agosto","septiembre","octubre","noviembre","diciembre"
  ];
  return `${d.getDate()} de ${m[d.getMonth()]} de ${d.getFullYear()}`;
}

export function esTextoInstitucional(val) {
  if (!val) return false;

  const texto = val.toUpperCase();

  // Palabras clave institucionales mínimas
  const patronesValidos = [
    "OFICIO",
    "FISCALÍA",
    "FISCALIA",
    "COMISARÍA",
    "COMISARIA",
    "PNP",
    "DESPACHO",
    "MINISTERIO PÚBLICO",
    "MINISTERIO PUBLICO"
  ];

  return patronesValidos.some(p => texto.includes(p));
}
