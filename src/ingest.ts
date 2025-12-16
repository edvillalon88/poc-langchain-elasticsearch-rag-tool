import { es } from "./elastic.js";
import { embed } from "./embeddings.js";
import { createIndex, createIndexProduct, INDEX, INDEX_PRODUCT } from "./createIndex.js";
import { Producto } from "./types.js";
import data from "./data.js";

export function buildEmbeddingText(producto: Producto): string {
  const specs =
    producto.especificaciones
      ?.filter((e:any) => e.especificacion)
      .map((e:any)  => `${e.nombre}: ${e.especificacion}`)
      .join("\n") ?? "";

  return `
Producto: ${producto.descripcion}
Marca: ${producto.marca ?? ""}
Categoría: ${producto.clasificacion ?? ""}

Descripción:
${producto.descripcionLarga ?? producto.descripcion}

Ingredientes:
${producto.ingredientes ?? "No especificados"}

Especificaciones:
${specs}
  `.trim();
}

export function mapSourceToProducto(source: any): Producto {
  return {
    idProducto: source.idProducto,
    descripcion: source.descripcion,
    descripcionLarga: source.descripcionLarga,
    ingredientes: source.ingredientes,
    codigoBarras: source.codigoBarras,
    marca: source.marca,
    clasificacion: source.clasificacion,

    // Normalizamos a string para el dominio (como definiste)
    precioConIVA:
      source.precioConIVA !== undefined
        ? String(source.precioConIVA)
        : undefined,

    disponibles:
      source.disponibles !== undefined
        ? String(source.disponibles)
        : undefined,

    // Filtramos solo lo que aporta semántica
    especificaciones: Array.isArray(source.especificaciones)
      ? source.especificaciones
          .filter(
            (e: any) =>
              e?.especificacion && e.especificacion.trim() !== ""
          )
          .map((e: any) => ({
            nombre: e.nombre || "Especificación",
            especificacion: e.especificacion,
          }))
      : undefined,
  };
}

async function ingest() {
    await createIndexProduct();

    const productos:Producto[] = []//data.productos.map(item=>mapSourceToProducto(item._source));

    for (const producto of productos) {
        const embeddingText = buildEmbeddingText(producto);
        const vector = await embed(embeddingText);

        await es.index({
            index: INDEX_PRODUCT,
            id: String(producto.idProducto),
            document: {
                idProducto: producto.idProducto,
                codigoBarras: producto.codigoBarras,
                marca: producto.marca,
                clasificacion: producto.clasificacion,
                precioConIVA: producto.precioConIVA,
                disponibles: producto.disponibles,
                descripcion: producto.descripcion,
                descripcionLarga: producto.descripcionLarga,
                especificaciones: producto.especificaciones
                ?.filter((e:any) => e.especificacion)
                .map((e:any)  => `${e.nombre}: ${e.especificacion}`)
                .join("\n") ?? "",
                embeddingText, // solo debug
                embedding: vector
            },
        });
    }

    console.log("Documentos indexados");
}

ingest();
