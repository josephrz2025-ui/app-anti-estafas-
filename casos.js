window.ESCUDO_CASOS = [
  {
    "id": 1,
    "categoria": "Pago Móvil Falso",
    "remitente": "Comprador desconocido",
    "mensaje": "Buenas tardes, ya le hice el Pago Móvil por Bs. 1.250,00. Le paso el capture de pantalla, mándeme el producto con el motorizado que ya va llegando.",
    "opciones": [
      {
        "texto": "Entregar el producto porque ya enviaron el capture.",
        "esCorrecta": false,
        "explicacion": "¡Has caído en la estafa! Los captures de pantalla se editan fácilmente. Nunca entregues nada sin confirmar el saldo real en tu banco."
      },
      {
        "texto": "Confirma el depósito en tu app antes de entregar.",
        "esCorrecta": true,
        "explicacion": "¡Decisión correcta! Siempre debes entrar directamente a tu aplicación bancaria y confirmar que el monto cayó en tu cuenta."
      },
      {
        "texto": "Pedirle que me envíe otra foto más clara del comprobante.",
        "esCorrecta": false,
        "explicacion": "¡Cuidado! Aunque te manden otra foto o un supuesto SMS de confirmación, igual pueden ser falsos."
      }
    ]
  },
  {
    "id": 4,
    "categoria": "Suplantación por WhatsApp",
    "remitente": "Contacto conocido",
    "mensaje": "Hola, soy un familiar. Me cambiaron el número y necesito que me pases un código de seis dígitos que te acaban de enviar. Es urgente.",
    "opciones": [
      {
        "texto": "Enviar el código para ayudar rápidamente.",
        "esCorrecta": false,
        "explicacion": "¡Has caído en la estafa! Los códigos de verificación pueden permitir que el atacante tome el control de tu cuenta."
      },
      {
        "texto": "No compartas códigos; verifica por llamada.",
        "esCorrecta": true,
        "explicacion": "¡Decisión correcta! Nunca compartas códigos de verificación. Confirma la identidad por una llamada o un canal previamente conocido."
      },
      {
        "texto": "Responder que enviaré el código solo si se identifican.",
        "esCorrecta": false,
        "explicacion": "Sigue siendo peligroso: aunque le pidas identificación, no compartas ningún código recibido por SMS."
      }
    ],
    "fuente": "Interpol: https://www.interpol.int/es/Delitos/Delitos-ciberneticos"
  },
  {
    "id": 5,
    "categoria": "Phishing Bancario",
    "remitente": "Mensaje de supuesta entidad bancaria",
    "mensaje": "Su cuenta fue bloqueada por actividad sospechosa. Ingrese ahora en el siguiente enlace y actualice su clave para evitar la suspensión.",
    "opciones": [
      {
        "texto": "Abrir el enlace ahora y escribir mi clave para evitar el bloqueo.",
        "esCorrecta": false,
        "explicacion": "¡Has caído en la estafa! Un enlace recibido por SMS o correo puede llevar a una copia falsa diseñada para robar tus datos."
      },
      {
        "texto": "Abre la app oficial o escribe su dirección.",
        "esCorrecta": true,
        "explicacion": "¡Decisión correcta! Verifica la situación desde canales oficiales y nunca desde enlaces que llegan por mensajes."
      }
    ],
    "fuente": "OEA: https://www.oas.org/es/ssm/cicte/"
  },
  {
    "id": 6,
    "categoria": "Préstamo o Inversión Falsa",
    "remitente": "Asesor financiero por mensaje privado",
    "mensaje": "Aprobamos su préstamo sin revisar su historial ni requisitos. Para activarlo solo debe pagar $200 por seguro. También podemos duplicar su dinero en siete días.",
    "opciones": [
      {
        "texto": "Pagar el seguro y esperar la aprobación.",
        "esCorrecta": false,
        "explicacion": "¡Has caído en la estafa! Las promesas de aprobación garantizada y ganancias rápidas suelen esconder cobros adelantados."
      },
      {
        "texto": "No pagues; verifica con el regulador.",
        "esCorrecta": true,
        "explicacion": "¡Decisión correcta! Las instituciones legítimas tienen registros verificables y no suelen exigir pagos adelantados por canales privados."
      }
    ]
  },
  {
    "id": 7,
    "categoria": "Empleo Falso",
    "remitente": "Reclutador de redes sociales",
    "mensaje": "Gana $300 semanales calificando productos desde casa. Solo necesitas comprar el paquete inicial o pagar para recibir el equipo.",
    "opciones": [
      {
        "texto": "Comprar el paquete para comenzar el supuesto trabajo.",
        "esCorrecta": false,
        "explicacion": "¡Has caído en la estafa! Una oferta real no exige pagar por el paquete necesario para trabajar ni pedir depósitos para desbloquear ganancias."
      },
      {
        "texto": "Verifica la empresa; no pagues por trabajar.",
        "esCorrecta": true,
        "explicacion": "¡Decisión correcta! Antes de aceptar un empleo verifica la empresa y evita pagar por supuestos materiales o capacitación."
      }
    ]
  },
  {
    "id": 8,
    "categoria": "Premio o Sorteo Falso",
    "remitente": "Página nueva de redes sociales",
    "mensaje": "¡Felicidades, ganó un celular y efectivo! Para reclamarlo, transfiera una tarifa de envío y complete sus datos bancarios.",
    "opciones": [
      {
        "texto": "Transferir la tarifa y entregar mis datos para cobrar.",
        "esCorrecta": false,
        "explicacion": "¡Has caído en la estafa! Los premios legítimos no exigen pagar tasas ocultas ni entregar contraseñas o datos bancarios."
      },
      {
        "texto": "Verifica el sorteo; no pagues por reclamar.",
        "esCorrecta": true,
        "explicacion": "¡Decisión correcta! Un premio real no debe requerir un pago anticipado para ser reclamado."
      }
    ]
  },
  {
    "id": 9,
    "categoria": "Código QR Falso",
    "remitente": "Cartel de pago público",
    "mensaje": "El código anterior dejó de funcionar. Escanee este nuevo QR para pagar el estacionamiento o el menú del establecimiento.",
    "opciones": [
      {
        "texto": "Escanear el QR pegado sobre el original y realizar el pago.",
        "esCorrecta": false,
        "explicacion": "¡Has caído en la estafa! Los códigos QR pueden reemplazarse para redirigir pagos a cuentas fraudulentas."
      },
      {
        "texto": "Ignora el QR; confirma al receptor con el local.",
        "esCorrecta": true,
        "explicacion": "¡Decisión correcta! Antes de autorizar el pago revisa el nombre del beneficiario y usa el método oficial del establecimiento."
      }
    ]
  },
  {
    "id": 10,
    "categoria": "Extorsión Digital",
    "remitente": "Remitente anónimo",
    "mensaje": "Tenemos fotos privadas de su cuenta y sabemos dónde vive. Pague hoy o las enviaremos a todos sus contactos.",
    "opciones": [
      {
        "texto": "Pagar de inmediato por miedo a que se publiquen las fotos.",
        "esCorrecta": false,
        "explicacion": "¡Has caído en la estafa! Pagar puede aumentar las exigencias. Conserva pruebas y no inicies conversaciones con el atacante."
      },
      {
        "texto": "No pagues; guarda pruebas y pide ayuda.",
        "esCorrecta": true,
        "explicacion": "¡Decisión correcta! Cambia las contraseñas, activa la verificación adicional y denuncia el intento de extorsión."
      }
    ],
    "fuente": "Interpol: https://www.interpol.int/es/Delitos/Delitos-ciberneticos"
  },
  {
    "id": 11,
    "categoria": "Soporte Técnico Falso",
    "remitente": "Ventana emergente en el navegador",
    "mensaje": "Su computadora está infectada. Llame al número mostrado y permita que un técnico instale una protección urgente.",
    "opciones": [
      {
        "texto": "Llamar y dar acceso remoto al supuesto técnico.",
        "esCorrecta": false,
        "explicacion": "¡Has caído en la estafa! Una llamada no solicitada puede instalar malware o aprovechar el acceso remoto para robar dinero."
      },
      {
        "texto": "Cierra el aviso; no permitas acceso remoto.",
        "esCorrecta": true,
        "explicacion": "¡Decisión correcta! Las alertas inesperadas no deben abrir líneas de soporte ni conceder control remoto."
      }
    ]
  },
  {
    "id": 12,
    "categoria": "Criptomoneda Falsa",
    "remitente": "Influencer o grupo privado",
    "mensaje": "Únase a nuestro grupo exclusivo. Le damos una señal garantizada y le devolvemos la inversión con intereses a las 24 horas.",
    "opciones": [
      {
        "texto": "Enviar fondos a la plataforma recomendada.",
        "esCorrecta": false,
        "explicacion": "¡Has caído en la estafa! Las ganancias garantizadas y los esquemas rápidos de pago son señales de fraude."
      },
      {
        "texto": "No inviertas por promesas de ganancias.",
        "esCorrecta": true,
        "explicacion": "¡Decisión correcta! Ningún activo puede garantizar ganancias. Comprueba plataformas ante autoridades y asesores confiables."
      }
    ]
  },
  {
    "id": 13,
    "categoria": "Paquete retenido",
    "remitente": "Empresa de mensajería",
    "mensaje": "Su paquete quedó retenido por un pago pendiente. Confirme la dirección y pague el impuesto adicional mediante el enlace antes de las próximas tres horas.",
    "opciones": [
      {
        "texto": "Pagar el impuesto con la tarjeta desde el enlace.",
        "esCorrecta": false,
        "explicacion": "¡Has caído en la estafa! Los enlaces de mensajería no solicitados pueden llevar a páginas falsas para robar datos bancarios."
      },
      {
        "texto": "Verifica la guía en el sitio oficial.",
        "esCorrecta": true,
        "explicacion": "¡Decisión correcta! Consulta el número de guía por canales oficiales y no uses enlaces recibidos de remitentes desconocidos."
      },
      {
        "texto": "Responder al mensaje preguntando qué paquete es.",
        "esCorrecta": false,
        "explicacion": "Podría hacerte interactuar con el estafador. Mejor verifica el seguimiento directamente en la plataforma oficial."
      }
    ]
  },
  {
    "id": 14,
    "categoria": "Impostor de Servicio Público",
    "remitente": "Supuesto funcionario",
    "mensaje": "Detectamos una inconsistencia en su expediente. Para evitar una sanción, pague el monto indicado hoy y envíenos el comprobante por WhatsApp.",
    "opciones": [
      {
        "texto": "Realizar el pago y enviar el comprobante.",
        "esCorrecta": false,
        "explicacion": "¡Has caído en la estafa! Los organismos oficiales no suelen exigir pagos inmediatos por WhatsApp ni usar enlaces desconocidos."
      },
      {
        "texto": "Llama a la institución por un canal oficial.",
        "esCorrecta": true,
        "explicacion": "¡Decisión correcta! Verifica la situación directamente con el organismo y conserva cualquier mensaje como evidencia."
      },
      {
        "texto": "Pagar una parte para comprobar si el funcionario es real.",
        "esCorrecta": false,
        "explicacion": "Nunca hagas un pago de prueba: no confirma la identidad del contacto y puede permitir nuevas solicitudes."
      }
    ]
  },
  {
    "id": 15,
    "categoria": "Enlace de inicio de sesión falso",
    "remitente": "Supuesto administrador de un grupo",
    "mensaje": "Por seguridad, debe revisar un documento privado compartido aquí. Inicie sesión con su cuenta habitual y autorice el acceso.",
    "opciones": [
      {
        "texto": "Iniciar sesión desde el documento compartido.",
        "esCorrecta": false,
        "explicacion": "¡Has caído en la estafa! Las páginas falsas pueden imitar servicios reales para obtener usuario y contraseña."
      },
      {
        "texto": "No abras el enlace; entra al sitio oficial.",
        "esCorrecta": true,
        "explicacion": "¡Decisión correcta! Accede siempre desde el sitio o aplicación oficial y nunca autorices una cuenta desde un enlace sospechoso."
      },
      {
        "texto": "Compartir solo el nombre de usuario.",
        "esCorrecta": false,
        "explicacion": "Aunque no compartas la contraseña, aún debes evitar vínculos sospechosos y confirmar primero con el proveedor oficial."
      }
    ]
  },
  {
    "id": 16,
    "categoria": "Mensajes legítimos",
    "remitente": "Aplicación bancaria instalada",
    "mensaje": "Se registró una compra por Bs. 320 en su tarjeta terminada en 1842. Si no la reconoce, abra la aplicación o llame al número impreso al reverso de su tarjeta.",
    "opciones": [
      {
        "texto": "Revisa los movimientos en la app oficial.",
        "esCorrecta": true,
        "explicacion": "Buena decisión. Una alerta informativa que no pide claves ni incluye enlaces sospechosos puede ser legítima; verifica siempre desde la aplicación oficial."
      },
      {
        "texto": "Responder al mensaje con el número completo de la tarjeta.",
        "esCorrecta": false,
        "explicacion": "No compartas datos de la tarjeta por respuesta. La entidad puede verificarse mediante su aplicación o el número oficial."
      },
      {
        "texto": "Buscar un enlace de acceso en el mensaje y escribir allí la clave.",
        "esCorrecta": false,
        "explicacion": "No introduzcas tu clave desde enlaces de mensajes. Entra por la aplicación que ya tienes instalada."
      }
    ]
  },
  {
    "id": 17,
    "categoria": "Mensajes legítimos",
    "remitente": "Persona con quien acordaste una entrega",
    "mensaje": "Voy llegando al punto de encuentro que acordamos. No he realizado el pago todavía; puedes confirmar el dinero desde tu banco cuando nos veamos.",
    "opciones": [
      {
        "texto": "Comprueba el pago antes de entregar.",
        "esCorrecta": true,
        "explicacion": "Buena decisión. El mensaje no afirma que el pago se completó y propone verificarlo en el banco antes de entregar."
      },
      {
        "texto": "Entregar el producto ahora porque el comprador avisó que viene.",
        "esCorrecta": false,
        "explicacion": "La intención de encontrarse no confirma el pago. Entrega solo después de comprobar el saldo disponible."
      }
    ]
  },
  {
    "id": 18,
    "categoria": "Mensajes legítimos",
    "remitente": "Servicio de mensajería esperado",
    "mensaje": "Su pedido con guía 583104 está en reparto. No se requiere ningún pago. Consulte el estado desde la aplicación oficial donde realizó la compra.",
    "opciones": [
      {
        "texto": "Revisa la guía desde la app de la tienda.",
        "esCorrecta": true,
        "explicacion": "Buena decisión. El aviso no exige dinero ni credenciales; comprobar el seguimiento en la aplicación oficial ayuda a confirmar su legitimidad."
      },
      {
        "texto": "Enviar por mensaje una foto de mi documento para recibir el pedido.",
        "esCorrecta": false,
        "explicacion": "No envíes documentos o datos sensibles por mensajería sin verificar que el proceso oficial los requiera."
      }
    ]
  },
  {
    "id": 19,
    "categoria": "Mensajes legítimos",
    "remitente": "Institución donde solicitaste una cita",
    "mensaje": "Su cita quedó confirmada para el martes a las 10:00. No es necesario pagar ni enviar documentos por este mensaje. Puede verificarla en el portal donde la solicitó.",
    "opciones": [
      {
        "texto": "Consulta la cita en el portal oficial.",
        "esCorrecta": true,
        "explicacion": "Buena decisión. Confirma los avisos esperados en el mismo portal oficial y no compartas claves ni pagos por mensajes."
      },
      {
        "texto": "Pagar una tarifa a quien responda primero al mensaje.",
        "esCorrecta": false,
        "explicacion": "El aviso no pide pago. No transfieras dinero a una persona por mensaje; verifica cualquier requisito desde la institución."
      }
    ]
  },
  {
    "id": 20,
    "categoria": "Venta de divisas",
    "remitente": "Comprador por una red social",
    "mensaje": "Ya te transferí el equivalente a los dólares. Te mando el comprobante; entrégamelos ahora porque el banco puede tardar en reflejar el movimiento.",
    "opciones": [
      {
        "texto": "Entregar las divisas al ver el comprobante enviado.",
        "esCorrecta": false,
        "explicacion": "Un comprobante puede falsificarse. No entregues efectivo ni divisas hasta confirmar el abono disponible directamente en tu banco."
      },
      {
        "texto": "Verifica el abono en mi banco primero.",
        "esCorrecta": true,
        "explicacion": "Buena decisión. Confirma la operación desde la aplicación oficial y acuerda la entrega de manera segura."
      },
      {
        "texto": "Pedir otra captura y usarla para confirmar el pago.",
        "esCorrecta": false,
        "explicacion": "Otra imagen tampoco confirma una transferencia. Verifica los movimientos desde tu cuenta."
      }
    ]
  },
  {
    "id": 21,
    "categoria": "Falso funcionario policial",
    "remitente": "Persona que afirma ser funcionario del CICPC",
    "mensaje": "Tenemos una denuncia a su nombre. Transfiera hoy a esta cuenta para cerrar el caso y evitar que enviemos una comisión.",
    "opciones": [
      {
        "texto": "Transferir el dinero para evitar problemas.",
        "esCorrecta": false,
        "explicacion": "No pagues a un contacto que te presiona por mensajería. Conserva el mensaje y confirma cualquier asunto directamente con las autoridades por sus canales oficiales."
      },
      {
        "texto": "No pagues; consulta al CICPC por canal oficial.",
        "esCorrecta": true,
        "explicacion": "Buena decisión. No uses teléfonos ni cuentas que te indique el remitente. Busca el contacto oficial de la institución y pide ayuda si existe una amenaza inmediata."
      },
      {
        "texto": "Pagar una parte y pedir una identificación por chat.",
        "esCorrecta": false,
        "explicacion": "Una identificación enviada por chat puede ser falsa y pagar no verifica la identidad. Contacta a la institución por un medio oficial."
      }
    ]
  },
  {
    "id": 22,
    "categoria": "Bono falso",
    "remitente": "Mensaje reenviado en un grupo",
    "mensaje": "Ya está activo un bono especial. Abra este enlace, escriba sus datos bancarios y pague una pequeña comisión para liberar el depósito.",
    "opciones": [
      {
        "texto": "Abrir el enlace y pagar para recibir el bono.",
        "esCorrecta": false,
        "explicacion": "Los bonos falsos pueden usar enlaces para robar datos o cobrar comisiones. No entregues claves ni pagues para reclamar un depósito inesperado."
      },
      {
        "texto": "Verifica el bono por canales oficiales.",
        "esCorrecta": true,
        "explicacion": "Buena decisión. Comprueba cualquier programa social en el portal oficial correspondiente, escrito directamente en el navegador."
      },
      {
        "texto": "Reenviar el mensaje a mis contactos para confirmar.",
        "esCorrecta": false,
        "explicacion": "Reenviarlo puede difundir el enlace malicioso. Verifica el anuncio directamente en canales oficiales."
      }
    ]
  },
  {
    "id": 2,
    "categoria": "Gestores",
    "remitente": "Anuncio en redes sociales",
    "mensaje": "Trámite de pasaporte y cédula express en 48 horas, sin colas ni cita previa. Pague la mitad por adelantado para apartar el cupo.",
    "opciones": [
      {
        "texto": "Transferir la mitad para asegurar el trámite rápido.",
        "esCorrecta": false,
        "explicacion": "¡Has caído en la estafa! Los gestores falsos piden adelantos y luego te bloquean o desaparecen."
      },
      {
        "texto": "Tramita por el portal oficial.",
        "esCorrecta": true,
        "explicacion": "¡Decisión correcta! Ningún trámite legal se gestiona por mensajes privados ni exige pagos adelantados a cuentas personales."
      }
    ]
  },
  {
    "id": 3,
    "categoria": "Anuncios Falsos",
    "remitente": "Publicidad patrocinada",
    "mensaje": "¡Liquidación por cierre! Televisor Smart TV de 50 pulgadas en $45. Ingrese al enlace para registrarse y pagar con su tarjeta.",
    "opciones": [
      {
        "texto": "Entrar al enlace y colocar los datos de mi tarjeta antes de que se agote.",
        "esCorrecta": false,
        "explicacion": "¡Has caído en la estafa! Los precios demasiado bajos buscan apurarte para robar los datos de tu tarjeta o tu dinero."
      },
      {
        "texto": "Verifica el dominio en la tienda oficial.",
        "esCorrecta": true,
        "explicacion": "¡Decisión correcta! Si una oferta parece demasiado buena para ser verdad, casi siempre es una página fraudulenta."
      }
    ]
  }
];
