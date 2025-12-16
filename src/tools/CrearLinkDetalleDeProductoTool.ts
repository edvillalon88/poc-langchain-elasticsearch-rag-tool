import { StructuredTool } from "@langchain/core/tools";
import { z } from "zod";

const generadorDeLink = async ({ idProducto }: { idProducto: string}) => {
    // Simulación de link de compra
    const baseUrl = "https://pacientes.sfe.com.mx/eCommerce/item/";

    const url = `${baseUrl}${idProducto}`;

    return `
🔗 Link de compra: ${url}

Sigue el link para completar tu compra.
    `.trim();
  }
export class CrearLinkDetalleDeProductoTool extends StructuredTool {
  name = "crear_detalle_producto_link";
  description = `
Usa este tool cuando el usuario quiera comprar o visitar en la web un producto específico.
Requiere el idProducto obtenido del contexto del producto de la propiedad idProducto.
`;
  schema = z.object({
    idProducto: z.string(),
  });

  async _call(data: { idProducto: string }) {
    return generadorDeLink(data);
  }
}

