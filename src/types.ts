export interface Tarea {
  titulo: string;
  descripcion: string;
  estado: Estado;
  dificultad: Dificultad;
  vencimiento: string;
  fechaCreacion: string;
}

export enum Estado {
  Pendiente = "Pendiente",
  EnCurso = "En Curso",
  Terminada = "Terminada",
  Cancelada = "Cancelada"
}

export type Dificultad = "1" | "2" | "3";
