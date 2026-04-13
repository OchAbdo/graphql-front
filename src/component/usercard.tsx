"use client";
import DeleteButton from "./deletebutton";


interface User {
  id: number;
  name: string;
  email: string;
  age?: number;
  createdAt: string;
}

export default function UserCard({ user }: { user: User }) {
  return (
    <div className="bg-white border rounded-xl p-5 shadow-sm flex items-center justify-between hover:shadow-md transition">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 text-sm font-bold flex items-center justify-center">
            {user.name.charAt(0).toUpperCase()}
          </span>
          <p className="font-semibold text-gray-800">{user.name}</p>
          {user.age && (
            <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
              {user.age} ans
            </span>
          )}
        </div>
        <p className="text-sm text-gray-500 ml-10">{user.email}</p>
      </div>
      <div className="flex gap-4 items-center">
        <a
          href={`/users/${user.id}`}
          className="text-indigo-600 hover:underline text-sm"
        >
          Détail
        </a>
        <DeleteButton id={user.id} />
      </div>
    </div>
  );
}