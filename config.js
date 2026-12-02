/* Configuración de Aula Docente.
   1. SUPABASE_URL y SUPABASE_KEY: en Supabase → Project Settings → API (URL del proyecto y clave
      "anon" o "publishable"). Esta clave es pública por diseño; la seguridad la dan las políticas RLS
      de supabase/schema.sql. NUNCA pongas aquí la clave "service_role" o "secret".
   2. GOOGLE_CLIENT_ID (opcional): ID de cliente OAuth web de Google Cloud, para subir evidencias a
      Google Drive. Si lo dejas vacío, las evidencias se registran con enlaces. */
window.AULA_CONFIG = {
  // Nombre de la institución y escudo (aparecen en la barra superior y en los informes impresos)
  INSTITUCION: "IED Colegio Técnico Domingo Faustino Sarmiento",
  ESCUDO: "icons/escudo.png",
  SUPABASE_URL: "https://kxjizqrbcyfqzdwmufzg.supabase.co",
  SUPABASE_KEY: "sb_publishable_Rc6g76ZZMmdIV509jkpmWQ__N7M0HfR",
  GOOGLE_CLIENT_ID: "448693819391-ohle7tt2msoaimv5s80v8psh4a1v2vgb.apps.googleusercontent.com",
  // Cambiar a true cuando el proveedor Google esté activado en Supabase (Authentication → Sign In / Providers → Google)
  LOGIN_GOOGLE: true
};
