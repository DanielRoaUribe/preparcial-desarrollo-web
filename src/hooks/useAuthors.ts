"use client";

import { useEffect, useState } from "react";
import { Author } from "@/types/author";

const API_URL = "http://127.0.0.1:8080/api/authors";

export function useAuthors() {
  const [authors, setAuthors] = useState<Author[]>([]);
  const [loading, setLoading] = useState(true);

// Obtener autores
  const fetchAuthors = async () => {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Error al traer autores");
      const data: Author[] = await res.json();
      setAuthors(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

// Crear autor
  const createAuthor = async (newAuthor: Omit<Author, "id">) => {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newAuthor),
      });

      if (!res.ok) throw new Error("Error al crear autor");

      const created: Author = await res.json();
      setAuthors((prev) => [...prev, created]);
      return created;
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

// Actualizar autor
  const updateAuthor = async (id: number, updated: Partial<Author>) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });

      if (!res.ok) throw new Error("Error al actualizar autor");

      const updatedAuthor: Author = await res.json();
      setAuthors((prev) =>
        prev.map((a) => (a.id === id ? updatedAuthor : a))
      );
      return updatedAuthor;
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

//  Eliminar autor
  const deleteAuthor = async (id: number) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Error al eliminar autor");

      setAuthors((prev) => prev.filter((a) => a.id !== id));
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

// Cargar autores al inicio
  useEffect(() => {
    fetchAuthors();
  }, []);

  return {
    authors,
    loading,
    fetchAuthors,
    createAuthor,
    updateAuthor,
    deleteAuthor,
  };
}
