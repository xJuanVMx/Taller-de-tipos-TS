type CampoFormulario = {
    nombre: string;
    tipo: "texto" | "numero" | "email"
    valor: string | number;
};

function validarCampos(campos: CampoFormulario[]): string[] {
  const invalidos: string[] = [];

  campos.forEach((campo) => {
    switch (campo.tipo) {
      case "texto":
        if (typeof campo.valor !== "string" || campo.valor.trim() === "") {
          invalidos.push(campo.nombre);
        }
        break;

      case "numero":
        if (typeof campo.valor !== "number" || isNaN(campo.valor)) {
          invalidos.push(campo.nombre);
        }
        break;

      case "email":
        if (
          typeof campo.valor !== "string" ||
          !campo.valor.includes("@")
        ) {
          invalidos.push(campo.nombre);
        }
        break;
    }
  });

  return invalidos;
}