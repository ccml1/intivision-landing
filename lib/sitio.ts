// Datos públicos de INTIVISION que usan la landing y las páginas legales. ANTES DE PUBLICAR, completa todo lo que está entre [ ].
// Mientras quede algo sin completar, Privacidad y Términos muestran un aviso de «borrador».

export const APP_URL = "https://app.intivision.online"

// Contacto directo. Si se deja vacío, el botón correspondiente no se muestra (así nunca hay enlaces rotos).
// Ejemplos: whatsapp: "https://wa.me/51987654321", email: "contacto@intivision.online"
export const CONTACT = { whatsapp: "", email: "" }

export const contactoListo = {
  whatsapp: /^https:\/\/wa\.me\/\d{9,15}$/.test(CONTACT.whatsapp),
  email: /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(CONTACT.email),
}

// Datos de quien presta el servicio. Los exigen la Política de Privacidad y los Términos.
export const EMPRESA = {
  razonSocial: "[RAZÓN SOCIAL O NOMBRE DEL TITULAR]",
  ruc: "[RUC]",
  domicilio: "[DOMICILIO]",
  correoPrivacidad: "[CORREO PARA TEMAS DE PRIVACIDAD]",
  regionServidor: "[PAÍS O REGIÓN DONDE ESTÁ EL SERVIDOR]",
  libroReclamaciones: "[ENLACE AL LIBRO DE RECLAMACIONES VIRTUAL]",
  plazoTrasBaja: "[PLAZO, POR EJEMPLO 6 MESES]",
  plazoRegistrosSeguridad: "[PLAZO, POR EJEMPLO 12 MESES]",
}

export const LEGAL_ACTUALIZADO = "30 de noviembre de 2026"

export const legalCompleto = !Object.values(EMPRESA).some((v) => v.startsWith("["))
