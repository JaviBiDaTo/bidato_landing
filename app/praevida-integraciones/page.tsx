import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PRAEVIDA Integraciones | Privacidad | BiDaTo Group",
  description: "Información sobre el acceso a Google Drive en la integración documental PRAEVIDA.",
};

export default function PraevidaPrivacy() {
  return (
    <main style={{maxWidth: 800, margin: "0 auto", padding: "64px 24px", lineHeight: 1.75, fontFamily: "system-ui, sans-serif", color: "#18253a", background: "#fff"}}>
      <a href="/">BiDaTo Group</a>
      <h1 style={{fontSize: "2.4rem", lineHeight: 1.15}}>PRAEVIDA Integraciones</h1>
      <p>Integración técnica orientada a la recepción controlada de documentación de proveedores de PRAEVIDA mediante Google Drive y Microsoft SharePoint. No es un servicio abierto de almacenamiento ni una aplicación de atención médica al público.</p>
      <nav aria-label="Información de la integración"><a href="#privacidad">Política de privacidad</a> · <a href="mailto:jcorona@bidatogroup.com">Contacto</a></nav>
      <hr style={{margin: "32px 0", border: 0, borderTop: "1px solid #cbd5e1"}} />
      <section id="privacidad">
        <h2>Política de privacidad</h2>
        <p>BiDaTo Group desarrolla y opera esta integración técnica para PRAEVIDA. Esta política describe el tratamiento de datos asociado al acceso autorizado a Google Drive.</p>
        <h3>Datos y permisos</h3>
        <p>La integración solicita permisos de lectura de Google Drive para inventariar carpetas autorizadas. El inventario utiliza identificadores, nombres, tipos, tamaños, versiones, fechas de modificación y sumas de comprobación disponibles. Los nombres pueden contener datos personales. Cuando se habilite y autorice la etapa de captura documental, el acceso de lectura podrá incluir el contenido de archivos, como informes de estudios ocupacionales. No se solicitan permisos de escritura para el inventario.</p>
        <h3>Finalidad y uso</h3>
        <p>Los datos se utilizan para identificar, registrar, verificar y, cuando corresponda, transferir documentación al repositorio autorizado de PRAEVIDA. No se destinan a publicidad, venta de datos, perfiles comerciales ni entrenamiento de modelos de inteligencia artificial. El acceso de personas a la documentación se limita a las tareas autorizadas y a las excepciones permitidas por las políticas aplicables de Google.</p>
        <h3>Almacenamiento y destinatarios</h3>
        <p>La integración utiliza servicios de Microsoft Azure y SharePoint para ejecutar el inventario, conservar evidencias y, cuando esté habilitada, recibir archivos. Los datos se ponen a disposición de los operadores autorizados de PRAEVIDA para esta finalidad. Cualquier tratamiento adicional o comunicación a terceros debe estar autorizado y contar con una base aplicable.</p>
        <h3>Seguridad</h3>
        <p>La API de inventario utiliza HTTPS, autenticación de aplicación mediante Microsoft Entra ID, una clave adicional de API y una lista de carpetas autorizadas. Las credenciales de integración se administran mediante Azure Key Vault. No se publican credenciales ni informes en este sitio.</p>
        <h3>Conservación, eliminación y derechos</h3>
        <p>La conservación de la documentación depende de las obligaciones aplicables y de las instrucciones de PRAEVIDA. Para solicitar acceso, rectificación, eliminación o información sobre plazos de conservación, contactá a BiDaTo Group; las solicitudes se coordinarán con PRAEVIDA cuando corresponda. Revocar el acceso de Google impide nuevas consultas, pero no elimina automáticamente copias ya transferidas.</p>
        <p>Podés administrar o revocar la autorización desde <a href="https://myaccount.google.com/connections">las conexiones de tu cuenta de Google</a>.</p>
        <h3>Uso limitado de datos de Google</h3>
        <p>El uso y la transferencia de información recibida de las APIs de Google se ajustarán a la <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, incluidos sus requisitos de uso limitado.</p>
        <h3>Contacto</h3>
        <p>Consultas sobre esta integración y sus datos: <a href="mailto:jcorona@bidatogroup.com">jcorona@bidatogroup.com</a>.</p>
      </section>
    </main>
  );
}
