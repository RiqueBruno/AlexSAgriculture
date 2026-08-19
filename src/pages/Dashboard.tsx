import { UsersList } from "../components/UsersList";

export function Dashboard() {
  return (
    <div className="min-h-screen w-full bg-gray-50 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
      <div className="mx-auto w-full max-w-7xl">
        <UsersList />
      </div>
    </div>
  );
}
