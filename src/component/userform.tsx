"use client";

import { useState } from "react";
import { CREATE_USER } from "@/graphql/mutations";
import { GET_USERS } from "@/graphql/queries";
import { useMutation } from "@apollo/client/react";
import { CreateUserMutation } from "@/types/users";

export default function UserForm() {
  const [form, setForm] = useState({ name: "", email: "", age: "" });
  const [error, setError] = useState("");

  const [createUser, { loading }] = useMutation<CreateUserMutation>(
    CREATE_USER,
    {
      refetchQueries: [{ query: GET_USERS }],
      onError: (err) => setError(err.message),
      onCompleted: () => {
        setForm({ name: "", email: "", age: "" });
        setError("");
      },
    },
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;

    createUser({
      variables: {
        input: {
          name: form.name,
          email: form.email,
          age: form.age ? parseInt(form.age) : undefined,
        },
      },
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border rounded-xl p-6 shadow-sm mb-8"
    >
      <h2 className="text-lg font-semibold mb-4 text-gray-800">
        Ajouter un utilisateur
      </h2>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3 mb-4">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <input
          type="text"
          placeholder="Nom *"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          required
        />
        <input
          type="email"
          placeholder="Email *"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          required
        />
        <input
          type="number"
          placeholder="Âge (optionnel)"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
          className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-5 py-2 rounded-lg disabled:opacity-50 transition"
      >
        {loading ? "Création..." : "Créer"}
      </button>
    </form>
  );
}
