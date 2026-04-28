type Email = {
  tipo: "email";
  destinatario: string;
  titulo: string;
  asunto: string;
};

type SMS = {
  tipo: "sms";
  celular: number;
  mensaje: string;
};

type Push = {
  tipo: "push";
  name: string;
  texto: string;
};

type Notificacion = Email | SMS | Push;

function enviarNotificacion(notificacion: Notificacion): void {
  switch (notificacion.tipo) {
    case "email":
      console.log(`Enviando EMAIL a ${notificacion.destinatario} - ${notificacion.titulo}: ${notificacion.asunto}`);
      break;

    case "sms":
      console.log(`Enviando SMS al ${notificacion.celular}: ${notificacion.mensaje}`);
      break;

    case "push":
      console.log(`Enviando PUSH a ${notificacion.name}: ${notificacion.texto}`);
      break;
  }
}