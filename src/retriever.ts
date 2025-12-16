import { es } from "./elastic.js";
import { embed } from "./embeddings.js";
import { INDEX, INDEX_PRODUCT } from "./createIndex.js";

export async function retrieve(
  query: string,
  k = 5
): Promise<any[]> {
  const vector = await embed(query);

  const response = await es.search({
    index: INDEX_PRODUCT,
    query: {
        knn: {
        field: "embedding",
        query_vector: vector,
        k,
        num_candidates: 50,
        },
    },
  });

  return response.hits.hits.map(
    (hit: any) =>({
        idProducto: hit._source.idProducto,
        Precio: hit._source.precioConIVA,
        descripcion: hit._source.descripcion,
        descripcionLarga: hit._source.descripcionLarga,
        ingredientes: hit._source.ingredientes,
        marca: hit._source.marca,
        especificaciones: hit._source.especificaciones
    })
  );
}
