"use client";

import React, { useState } from "react";
import { useAuthors } from "@/hooks/useAuthors";

export default function CreateAuthorPage() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [birthDate, setBirthDate] = useState("");

  const { authors, createAuthor } = useAuthors();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newAuthor = {
      name,
      description,
      image,
      birthDate,
    };

    try {
      await createAuthor(newAuthor);

      // Limpiar formulario
      setName("");
      setDescription("");
      setImage("");
      setBirthDate("");
    } catch (err) {
      console.error(err);
      alert("No se pudo crear el autor");
    }
  };

  return (
    <div>
      <h1>Crear Autor</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-2 w-80">
        <input
          type="text"
          placeholder="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="border p-2 rounded"
        />

        <textarea
          placeholder="Descripción"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          className="border p-2 rounded"
        />

        <input
          type="text"
          placeholder="URL de imagen"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          required
          className="border p-2 rounded"
        />

        <input
          type="date"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
          required
          className="border p-2 rounded"
        />

        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Crear
        </button>
      </form>

      <h2 className="mt-6">Lista de Autores</h2>
      <ul>
        {authors.map((author) => (
          <li key={author.id}>
            <h3>{author.name}</h3>
            <p>{author.description}</p>
            <img src={author.image} alt={author.name} width={80} />
            <p>{author.birthDate}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
