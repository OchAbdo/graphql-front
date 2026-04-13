"use client";
import UserCard from '@/component/usercard';
import UserForm from '@/component/userform';
import { GET_USERS } from '@/graphql/queries';
import { GetUsersQuery } from '@/types/users';
import { useQuery } from '@apollo/client/react';

export default function UsersPage() {
  const { data, loading, error } = useQuery<GetUsersQuery>(GET_USERS);  // ← type ici

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Utilisateurs</h1>

      <UserForm />

      {loading && (
        <div className="text-center py-12 text-gray-400">Chargement...</div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3">
          Erreur : {error.message}
        </div>
      )}

      {data?.users?.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          Aucun utilisateur. Crée le premier !
        </div>
      )}

      <div className="flex flex-col gap-3">
        {data?.users?.map((user) => (        // ← plus besoin de any
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}