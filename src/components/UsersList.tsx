import { useEffect, useState } from "react";

interface UserProfile {
  fullName: string;
  document: string | null;
  email: string | null;
  phone: string | null;
  firstName: string;
  lastName: string;
}

interface User {
  id: string;
  userName: string;
  profile: UserProfile;
}

export function UsersList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      const token = localStorage.getItem("user_accessToken");

      try {
        const response = await fetch(
          "https://asc-api.alexstewart.com.br/api/user",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (!response.ok) {
          throw new Error("Falha ao carregar a lista de usuários.");
        }

        const data: User[] = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erro desconhecido");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center py-16">
        <div className="flex items-center gap-3 text-gray-500">
          <svg
            className="h-5 w-5 animate-spin text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8H4z"
            />
          </svg>
          <span className="text-sm font-medium">Carregando usuários...</span>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
        {error}
      </div>
    );

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      {users.length === 0 ? (
        <p className="px-6 py-10 text-center text-sm text-gray-500">
          Nenhum usuário encontrado.
        </p>
      ) : (
        <>
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-6 py-3 font-semibold text-gray-600">ID</th>
                  <th className="px-6 py-3 font-semibold text-gray-600">
                    Username
                  </th>
                  <th className="px-6 py-3 font-semibold text-gray-600">
                    Nome Completo
                  </th>
                  <th className="px-6 py-3 font-semibold text-gray-600">
                    E-mail
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {users.map((user) => (
                  <tr
                    key={user.id}
                    className="transition-colors hover:bg-gray-50"
                  >
                    <td className="px-6 py-3">
                      <code className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-600">
                        {user.id}
                      </code>
                    </td>
                    <td className="px-6 py-3 text-gray-700">{user.userName}</td>
                    <td className="px-6 py-3 font-medium text-gray-900">
                      {user.profile.fullName ||
                        `${user.profile.firstName} ${user.profile.lastName}`}
                    </td>
                    <td className="px-6 py-3 text-gray-700">
                      {user.profile.email || "Não informado"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="divide-y divide-gray-100 md:hidden">
            {users.map((user) => (
              <div key={user.id} className="space-y-2 px-4 py-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">
                    {user.profile.fullName ||
                      `${user.profile.firstName} ${user.profile.lastName}`}
                  </span>
                  <code className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-600">
                    {user.id}
                  </code>
                </div>
                <div className="text-sm text-gray-500">
                  <p>{user.userName}</p>
                  <p>{user.profile.email || "Não informado"}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
