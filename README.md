# AI Support Chatbot

An AI-powered customer support chatbot built with Next.js, OpenAI, MongoDB Atlas Vector Search, and Retrieval-Augmented Generation (RAG).

The chatbot answers user questions using a custom knowledge base instead of relying only on the language model. It retrieves relevant documentation, combines the information, and generates accurate, context-aware responses.

---

## Features

- AI-powered customer support
- Retrieval-Augmented Generation (RAG)
- Semantic search using OpenAI embeddings
- MongoDB Atlas Vector Search
- Automatic fallback to local cosine similarity search
- Streaming AI responses
- Conversation history
- Guest and authenticated user support
- Knowledge base management
- Automatic conversation title generation

---

## Tech Stack

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend

- Next.js Route Handlers
- Prisma ORM
- MongoDB Atlas
- OpenAI API

### AI

- GPT-4o Mini
- OpenAI Embeddings
- Retrieval-Augmented Generation (RAG)

---

## Project Structure

```
src/
│
├── app/
│   ├── api/
│   └── dashboard/
│
├── components/
│
├── repositories/
│
├── services/
│   ├── rag.service.ts
│   ├── vector.service.ts
│   ├── embedding.service.ts
│   └── auth.service.ts
│
├── lib/
│
└── prisma/
```

---

## How It Works

When a user asks a question, the application follows these steps:

1. The user's question is converted into an embedding.
2. MongoDB Atlas Vector Search retrieves the most relevant knowledge base chunks.
3. If no results are returned, the application automatically falls back to local cosine similarity search.
4. The retrieved context is combined into a prompt.
5. OpenAI generates a response using the retrieved information.
6. The answer is streamed back to the user in real time.

---

## Installation

Clone the repository.

```bash
git clone https://github.com/your-username/your-repository.git
```

Move into the project.

```bash
cd your-repository
```

Install dependencies.

```bash
npm install
```

Create an environment file.

```bash
cp .env.example .env
```

Add your environment variables.

```env
DATABASE_URL=

OPENAI_API_KEY=

OPENAI_CHAT_MODEL=gpt-4o-mini

OPENAI_EMBEDDING_MODEL=text-embedding-3-small

VECTOR_SEARCH_INDEX=vector_index
```

Push the Prisma schema.

```bash
npx prisma db push
```

Start the development server.

```bash
npm run dev
```

---

## MongoDB Atlas Vector Search

Prisma creates your collections but does not create MongoDB Atlas Vector Search indexes.

You must create the vector index manually in the MongoDB Atlas dashboard.

Example configuration:

```json
{
  "fields": [
    {
      "type": "vector",
      "path": "embedding",
      "numDimensions": 1536,
      "similarity": "cosine"
    }
  ]
}
```

The index name should match:

```
VECTOR_SEARCH_INDEX=vector_index
```

---

## Knowledge Base

The chatbot answers questions using a structured knowledge base.

Each article is divided into semantic chunks containing:

- title
- section
- content
- embedding
- category
- confidence level

These chunks are embedded and stored in MongoDB for semantic retrieval.

---

## API

### Chat

```
POST /api/chat
```

Example request

```json
{
  "text": "What is PassEduAI?"
}
```

---

## Authentication

The project supports:

- Authenticated users
- Guest users
- Guest conversation limits
- Conversation ownership validation

---

## Error Handling

The application includes:

- Vector search fallback
- Streaming error recovery
- Logging
- Graceful OpenAI failure handling

---

## Future Improvements

Some planned improvements include:

- Multi-document knowledge bases
- Hybrid keyword + semantic search
- Citation support
- Feedback and response rating
- Analytics dashboard
- Admin knowledge base editor
- Conversation search

---

## Contributing

Contributions are welcome.

If you'd like to improve the project:

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Submit a pull request.

---

## License

This project is licensed under the MIT License.