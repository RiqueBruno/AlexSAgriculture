import { LoginForm } from "../components/LoginForm";

export function Login() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-sm space-y-6 rounded-xl border border-gray-200 bg-white p-8 shadow-sm sm:max-w-md sm:p-10">
        <h1 className="text-center text-2xl font-bold text-gray-900">
          Faça seu Login
        </h1>
        <LoginForm />
      </div>
    </div>
  );
}
