type CambioNombre = {
  tipo: "nombre";
};

type CambioCorreo = {
  tipo: "correo";
};

type CambioContraseña = {
  tipo: "contraseña";
};

type CambioUsuario = CambioNombre | CambioCorreo | CambioContraseña;

function resumenCambios(cambios: CambioUsuario[]) {
  const resultado = {
    nombre: 0,
    correo: 0,
    contraseña: 0
  };

  for (let cambio of cambios) {

    if (cambio.tipo === "nombre") {
      resultado.nombre++;
    }

    if (cambio.tipo === "correo") {
      resultado.correo++;
    }

    if (cambio.tipo === "contraseña") {
      resultado.contraseña++;
    }
  }

  return resultado;
}

 