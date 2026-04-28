type Tarea = {
  id: number;
  descripcion: string;
  completada: boolean;
  estado: "pendiente" | "en_progreso" | "finalizada" ;
};

function obtenerTareas(tareas: Tarea[]) {
  return tareas.filter(
    (t) => t.estado === "pendiente" || t.estado === "en_progreso"
  );
}