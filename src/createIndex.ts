import { es } from "./elastic.js";

export const INDEX = "rag_poc";
export const INDEX_PRODUCT = "productos-rag"
export async function createIndex() {
  const exists = await es.indices.exists({ index: INDEX });

  if (exists) {
    console.log("Índice ya existe");
    return;
  }

  await es.indices.create({
    index: INDEX,
    mappings: {
      properties: {
        text: { type: "text" },
        embedding: {
          type: "dense_vector",
          dims: 384,
          index: true,
          similarity: "cosine",
        },
        source: { type: "keyword" },
      },
    },
  });

  console.log("Índice creado");
}


export async function createIndexProduct() {
  const exists = await es.indices.exists({ index: INDEX_PRODUCT });

  if (exists) {
    console.log("Índice ya existe");
    return;
  }

  await es.indices.create({
    index: INDEX_PRODUCT,
    mappings: {
        properties: {
        // 🔹 Vector para búsqueda semántica
        embedding: {
            type: "dense_vector",
            dims: 384,
            index: true,
            similarity: "cosine",
        },

        // 🔹 Texto usado para generar el embedding (debug / trazabilidad)
        embeddingText: {
            type: "text",
            index: false,
        },

        // 🔹 Campos estructurados (NO semánticos)
        idProducto: {
            type: "integer",
        },
        codigoBarras: {
            type: "keyword",
        },
        marca: {
            type: "keyword",
        },
        descripcion: {
            type: "keyword",
        },
        descripcionLarga: {
            type: "keyword",
        },
        especificaciones: {
            type: "keyword",
        },
        clasificacion: {
            type: "keyword",
        },
        precioConIVA: {
            type: "float",
        },
        disponibles: {
            type: "integer",
        },

        // 🔹 Opcional: para trazabilidad del origen
        source: {
            type: "keyword",
        },
        },
    },
    });

  console.log("Índice creado");
}

