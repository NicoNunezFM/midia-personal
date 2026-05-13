function doGet() {

  return ContentService
    .createTextOutput('WEB APP OK')
    .setMimeType(ContentService.MimeType.TEXT);
}


function doPost(e) {

  try {

    const data = JSON.parse(e.postData.contents);

    Logger.log(JSON.stringify(data));

    if (data.message) {

      const texto = data.message.text || '';

      procesarMensaje(texto);
    }

  } catch(err) {

    Logger.log(err);

  }

  return ContentService
    .createTextOutput('ok')
    .setMimeType(ContentService.MimeType.TEXT);
}