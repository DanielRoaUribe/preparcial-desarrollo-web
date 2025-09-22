"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Author } from "@/types/author";

export default function EditAuthorPage() {
  const { id } = useParams(); 
  const router = useRouter();

  const [author, setAuthor] = useState<Author | null>(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const fetchAuthor = async () => {
      try {
        const res = await fetch(`http://127.0.0.1:8080/api/authors/${id}`);
        if (!res.ok) throw new Error("Error al traer el autor");
        const data = await res.json();
        setAuthor(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchAuthor();
  }, [id]);


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!author) return;
    setAuthor({ ...author, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!author) return;

    try {
      const res = await fetch(`http://127.0.0.1:8080/api/authors/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(author),
      });

      if (!res.ok) throw new Error("Error al actualizar el autor");

      alert("Autor actualizado con éxito ✅");
      router.push("/authors"); 
    } catch (err) {
      console.error(err);
      alert("No se pudo actualizar el autor ❌");
    }
  };

  if (loading) return <p>Cargando...</p>;
  if (!author) return <p>No se encontró el autor</p>;

  return (
    <div>
      <h1>Editar Autor</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 w-80">
        <input
          type="text"
          name="name"
          value={author.name}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <textarea
          name="description"
          value={author.description}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="text"
          name="image"
          value={author.image}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="date"
          name="birthDate"
          value={author.birthDate}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <button type="submit" className="bg-green-600 text-white p-2 rounded">
          Guardar cambios
        </button>
      </form>
    </div>
  );
}