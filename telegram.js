function enviarTelegram(mensaje) {

  UrlFetchApp.fetch(
    `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`,
    {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: mensaje,
        parse_mode: 'Markdown'
      })
    }
  );
}


// ======================================
// PROCESAR MENSAJES
// ======================================

function procesarMensaje(texto) {

  texto = texto.toLowerCase().trim();

  // =====================
  // RESUMEN
  // =====================

  if (texto === 'resumen') {

    const resumen = obtenerResumenHoy();

    enviarTelegram(
      `📊 Resumen de hoy\n\n` +
      `💸 Gastos: $${resumen.gastos}\n` +
      `⏱ Actividad: ${resumen.minutos} min`
    );

    return;
  }


  // =====================
  // AYUDA
  // =====================

  if (texto === 'ayuda' || texto === '/start') {

    enviarTelegram(
      `📋 Comandos disponibles:\n\n` +
      `gym 45\n` +
      `python 60\n` +
      `almuerzo 3500\n` +
      `uber 5000\n` +
      `resumen`
    );

    return;
  }


  // =====================
  // PARSEAR MENSAJE
  // =====================

  const partes = texto.split(' ');

  const ultimo = partes[partes.length - 1];

  if (!esNumero(ultimo)) {

    enviarTelegram(
      `❓ No entendí.\n\n` +
      `Ejemplos:\n` +
      `gym 45\n` +
      `almuerzo 3500`
    );

    return;
  }

  const valor = Number(ultimo);

  const descripcion = partes.slice(0, -1).join(' ');

  const actividades = [
    'gym',
    'gimnasio',
    'python',
    'estudio',
    'bomberos',
    'trabajo'
  ];


  // =====================
  // ACTIVIDADES
  // =====================

  if (actividades.includes(partes[0])) {

    guardarActividad(
      partes[0],
      descripcion,
      valor,
      'Telegram'
    );

    enviarTelegram(
      `✅ Actividad guardada\n\n` +
      `${descripcion}\n` +
      `${valor} min`
    );

    return;
  }


  // =====================
  // GASTOS
  // =====================

  guardarGasto(
    descripcion,
    valor,
    'General',
    'Telegram'
  );

  enviarTelegram(
    `✅ Gasto guardado\n\n` +
    `${descripcion}\n` +
    `$${valor}`
  );
}


// ======================================
// CONFIGURAR WEBHOOK
// Ejecutar UNA sola vez
// ======================================

function configurarWebhook() {

  const url = 'https://script.google.com/macros/s/AKfycbxoH4ZGQeo6aCeCymcz4qC40isq8s-qZDy0DjcwyImp0cDYg-IjiqCSVx1-Y3X3UBbI/exec';

  const response = UrlFetchApp.fetch(
    `https://api.telegram.org/bot${TELEGRAM_TOKEN}/setWebhook`,
    {
      method: 'post',
      payload: {
        url: url
      }
    }
  );

  Logger.log(response.getContentText());
}

function probarTelegram() {

  UrlFetchApp.fetch(
    `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`,
    {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: '🔥 TEST DIRECTO OK'
      })
    }
  );

}