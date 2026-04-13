"use client";

import { REMOVE_USER } from "@/graphql/mutations";
import { GET_USERS } from "@/graphql/queries";
import { RemoveUserMutation } from "@/types/users";
import { useMutation } from "@apollo/client/react";

export default function DeleteButton({ id }: { id: number }) {
  const [removeUser, { loading }] = useMutation<RemoveUserMutation>(
    REMOVE_USER,
    {
      refetchQueries: [{ query: GET_USERS }],
      variables: { id },
    },
  );
  return (
    <button
      onClick={() => {
        if (confirm("Supprimer cet utilisateur ?")) removeUser();
      }}
      disabled={loading}
      className="text-red-500 hover:text-red-700 text-sm disabled:opacity-50 transition"
    >
      {loading ? "..." : "Supprimer"}
    </button>
  );
}
