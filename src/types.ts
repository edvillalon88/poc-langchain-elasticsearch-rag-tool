import { BaseMessage } from "langchain";

export type Producto = {
  idProducto:number,
  descripcion: string;
  descripcionLarga?: string;
  ingredientes?: string;
  codigoBarras: string;
  marca?: string;
  precioConIVA?:string;
  clasificacion?: string;
  disponibles?: string;
  especificaciones?: {
    nombre: string;
    especificacion: string;
  }[];
};

export type ConversationState = {
  messages: BaseMessage[];
};