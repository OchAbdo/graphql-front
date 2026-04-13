"use client";
import { GET_USER } from '@/graphql/queries';
import { UPDATE_USER } from '@/graphql/mutations';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useMutation, useQuery } from '@apollo/client/react';
import { GetUserQuery, UpdateUserMutation } from '@/types/users';

export default function UserDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', age: '' });
  const [success, setSuccess] = useState(false);

  const { data, loading } = useQuery<GetUserQuery>(GET_USER, {   // ← type ici
    variables: { id: parseInt(id as string) },
  });

  useEffect(() => {
    if (data?.user) {
      setForm({
        name: data.user.name,
        email: data.user.email,
        age: data.user.age?.toString() ?? '',
      });
    }
  }, [data]);

  const [updateUser, { loading: updating }] = useMutation<UpdateUserMutation>(UPDATE_USER, {
    onCompleted: () => {
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    },
  });


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({
      variables: {
        input: {
          id: parseInt(id as string),
          name: form.name,
          email: form.email,
          age: form.age ? parseInt(form.age) : undefined,
        },
      },
    });
  };

  if (loading) return <div className="text-gray-400 py-12 text-center">Chargement...</div>;

  return (
    <div className="max-w-lg">
      <button
        onClick={() => router.back()}
        className="text-sm text-indigo-600 hover:underline mb-6 flex items-center gap-1"
      >
        ← Retour
      </button>

      <h1 className="text-2xl font-bold text-gray-900 mb-6">Modifier l'utilisateur</h1>

      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 text-sm rounded-lg px-4 py-3 mb-4">
          Utilisateur mis à jour avec succès !
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white border rounded-xl p-6 shadow-sm flex flex-col gap-4">
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1 block">Nom</label>
          <input
            type="text"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1 block">Email</label>
          <input
            type="email"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1 block">Âge</label>
          <input
            type="number"
            value={form.age}
            onChange={e => setForm({ ...form, age: e.target.value })}
            className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <button
          type="submit"
          disabled={updating}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-5 py-2 rounded-lg disabled:opacity-50 transition"
        >
          {updating ? 'Mise à jour...' : 'Sauvegarder'}
        </button>
      </form>
    </div>
  );
}