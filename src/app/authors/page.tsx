"use client";

import Link from "next/link";
import { useAuthors } from "@/hooks/useAuthors";

export default function AuthorsPage() {
  const { authors, loading, deleteAuthor } = useAuthors();

  if (loading) return <p>Cargando autores...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Lista de Autores</h1>
      <ul>
        {authors.map((author) => (
          <li key={author.id} style={{ marginBottom: "10px" }}>
            <img src={author.image} alt={author.name} width="80" />
            <p>
              <b>{author.name}</b> ({author.birthDate})
            </p>
            <p>{author.description}</p>

            <div className="flex gap-2">
              <Link href={`/authors/${author.id}/edit`}>
                <button className="bg-yellow-500 text-white px-2 py-1 rounded">
                  Editar
                </button>
              </Link>

              <button
                onClick={() => deleteAuthor(author.id)}
                className="bg-red-600 text-white px-2 py-1 rounded"
              >
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
