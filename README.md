# 🧠 POC – RAG de Productos con LangChain + Elasticsearch

Este repositorio contiene un **Proof of Concept (POC)** de un sistema **RAG (Retrieval-Augmented Generation)** orientado a **productos**, usando:

* Node.js + TypeScript
* LangChain
* Elasticsearch (búsqueda vectorial)
* LLM local (LM Studio)

El objetivo es demostrar cómo:

* Indexar productos de forma eficiente
* Recuperar información relevante usando embeddings
* Interactuar con un agente conversacional
* Preparar el sistema para el uso de **tools** (por ejemplo, generar links de compra)

---

## 🚀 Objetivo del POC

Este POC **NO** busca ser un e‑commerce completo.

Busca validar:

* ✅ Viabilidad técnica de RAG con productos
* ✅ Separación correcta entre datos estructurados y texto para el LLM
* ✅ Recuperación semántica usando descripciones de productos
* ✅ Base sólida para interacción conversacional multi‑turn
* ✅ Preparación para tools (ej. generar link de compra por `idProducto`)

---

## 🧱 Arquitectura General

```
Usuario
  ↓
Agente (LangChain)
  ↓
Retriever (Elasticsearch + vectores)
  ↓
Productos estructurados
  ↓
Contexto textual controlado
  ↓
LLM local (LM Studio)
```

---

## 📦 Tecnologías

* **Node.js** 18+
* **TypeScript**
* **LangChain** (`@langchain/core`, `@langchain/openai`, etc.)
* **Elasticsearch** (dense_vector + cosine similarity)
* **LM Studio** (modelo local)

---

## 📁 Estructura del Proyecto

```
.
├── src/
│   ├── agent/            # Creación del agente
│   ├── retriever/        # Vector search (Elasticsearch)
│   ├── indexing/         # Indexación de productos
│   ├── tools/            # Tools (ej. generar link de compra)
│   ├── prompts/          # System prompt y helpers
│   ├── types/            # Tipos TypeScript
│   └── index.ts          # Entry point
├── data/
│   └── products.json     # Datos de ejemplo
├── README.md
└── package.json
```

---

## 🧩 Modelo de Datos (Producto)

```ts
type Producto = {
  idProducto: number;
  descripcion: string;
  descripcionLarga?: string;
  ingredientes?: string;
  codigoBarras: string;
  marca?: string;
  precioConIVA?: string;
  clasificacion?: string;
  disponibles?: string;
  especificaciones?: {
    nombre: string;
    especificacion: string;
  }[];
};
```

⚠️ **Importante**:

* El `idProducto` **NO se embebe**
* El embedding se genera únicamente a partir de campos textuales relevantes

---

## 🧠 Estrategia de Embeddings

Solo se embeben campos con **valor semántico**:

* `descripcion`
* `descripcionLarga`
* `ingredientes`
* `marca`
* `clasificacion`
* `especificaciones` (flattened)

Ejemplo de texto embebido:

```
Refresh Tears 10 Ml.
Lubricante ocular para alivio de sequedad ocular.
Ingredientes: Carboximetilcelulosa sódica...
Marca: ABBVIE
Clasificación: Oftalmología
```

---

## 🔎 Retriever (Elasticsearch)

El retriever devuelve **datos estructurados**, no texto plano:

```ts
type RetrievedProducto = Producto & {
  score: number;
};
```

El texto para el LLM se construye **después** de la recuperación.

---

## 🧾 System Prompt

El agente está estrictamente limitado al contexto recuperado:

```txt
Eres un asistente que responde preguntas usando únicamente el contexto proporcionado.
Si la respuesta no está en el contexto, responde exactamente: "No lo sé".
```

Esto permite:

* Respuestas controladas
* Evitar alucinaciones
* Debug claro del RAG

---

## 💬 Conversación (Multi‑turn)

El sistema está diseñado para evolucionar hacia:

* Conversación persistente
* Cambios dinámicos de contexto según la intención del usuario
* Confirmaciones antes de ejecutar tools

Ejemplo:

> Usuario: ¿Qué productos tengo para ojo seco?

> Usuario: ¿El segundo tiene descuento?

---

## 🛠️ Tools (Siguiente Paso)

El diseño ya contempla tools como:

* `generatePurchaseLink({ idProducto })`

Ventajas:

* El LLM **no inventa IDs**
* El sistema valida contra el contexto recuperado
* Acciones seguras y trazables

---

## ▶️ Ejecución

```bash
npm install
npm run dev
```

Requiere:

* Elasticsearch corriendo
* LM Studio activo con endpoint OpenAI compatible

---

## 📌 Estado del POC

* ✅ Indexación de productos
* ✅ Embeddings locales
* ✅ Retriever estructurado
* ✅ Agent con system prompt controlado
* 🚧 Conversación persistente
* 🚧 Tools de compra

---

## 🧠 Filosofía del Diseño

> **RAG no es solo embeddings**
>
> Es control, estructura y trazabilidad.

Este POC prioriza:

* Correctitud sobre magia
* Arquitectura clara sobre demos frágiles
* Escalabilidad conceptual

---

## 📄 Licencia

MIT

---

Si este POC crece, puede evolucionar fácilmente a:

* Chat de ventas
* Buscador inteligente de catálogo
* Asistente transaccional con tools
