import { es } from "./elastic.js";
import { embed } from "./embeddings.js";
import { INDEX } from "./createIndex.js";

async function search() {
  const query = "¿Qué es RAG?";
  const vector = await embed(query);

  const response = await es.search({
    index: INDEX,
    knn: {
      field: "embedding",
      query_vector: vector,
      k: 2,
      num_candidates: 10,
    },
  });

  const hits:any[] = response.hits.hits;

  for (const hit of hits) {
    console.log("----");
    console.log(hit._source?.text);
    console.log("score:", hit._score);
  }
}

search();
