

function supabaseRequest(endpoint, method = 'GET', body = null) {

  const options = {
    method: method,
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json'
    },
    muteHttpExceptions: true
  };

  if (body) {
    options.payload = JSON.stringify(body);
  }

  const response = UrlFetchApp.fetch(
    `${SUPABASE_URL}/rest/v1/${endpoint}`,
    options
  );

  Logger.log(response.getContentText());

  return JSON.parse(response.getContentText());
}


// =========================
// GASTOS
// =========================

function guardarGasto(descripcion, monto, categoria = 'Otro', notas = '') {

  return supabaseRequest(
    'gastos',
    'POST',
    {
      descripcion,
      monto,
      categoria,
      notas
    }
  );
}


// =========================
// ACTIVIDADES
// =========================

function guardarActividad(tipo, descripcion, minutos, notas = '') {

  return supabaseRequest(
    'actividades',
    'POST',
    {
      tipo,
      descripcion,
      minutos,
      notas
    }
  );
}


// =========================
// RESUMEN
// =========================

function obtenerResumenHoy() {

  const hoy = Utilities.formatDate(
    new Date(),
    Session.getScriptTimeZone(),
    'yyyy-MM-dd'
  );

  const gastos = supabaseRequest(
    `gastos?select=*&fecha=gte.${hoy}`
  );

  const actividades = supabaseRequest(
    `actividades?select=*&fecha=gte.${hoy}`
  );

  const totalGastos = gastos.reduce(
    (sum, g) => sum + Number(g.monto || 0),
    0
  );

  const totalMinutos = actividades.reduce(
    (sum, a) => sum + Number(a.minutos || 0),
    0
  );

  return {
    gastos: totalGastos,
    minutos: totalMinutos
  };
}