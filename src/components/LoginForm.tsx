import { useNavigate } from "react-router-dom";
import React from "react";
import { loginSchema } from "../schemas/LoginSchema";

export function LoginForm() {
  const navigate = useNavigate();
  const [userLogin, setUserLogin] = React.useState({
    userName: "",
    password: "",
  });
  const [errors, setErrors] = React.useState<{
    userName?: string;
    password?: string;
  }>({});
  const [loading, setLoading] = React.useState(false);

  const HandleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});

    const result = loginSchema.safeParse(userLogin);

    if (!result.success) {
      const formattedErrors: typeof errors = {};

      result.error.issues.forEach((issue) => {
        const path = issue.path[0] as keyof typeof errors;
        formattedErrors[path] = issue.message;
      });

      setErrors(formattedErrors);
      return;
    }
    try {
      const { userName, password } = userLogin;
      const response = await fetch(
        "https://asc-api.alexstewart.com.br/api/auth/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userName,
            password,
          }),
        },
      );
      if (!response) throw new Error("Usuário ou senha inválidos");
      const { tokenData } = await response.json();
      localStorage.setItem("user_accessToken", tokenData.accessToken);
      localStorage.setItem("user_token_expiresAt", tokenData.expiresAt);
      navigate("/");
    } catch (error) {
      console.error("Erro ao fazer login:", error);
      setErrors({ password: "Usuário ou senha inválidos" });
      alert("Falha no login. Verifique suas credenciais.");
    } finally {
      setLoading(false);
    }
  };

  const HandleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUserLogin((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  return (
    <div>
      <form onSubmit={HandleLogin} className="space-y-5">
        <div className="space-y-1.5">
          <label
            htmlFor="userName"
            className="block text-sm font-medium text-gray-700"
          >
            Usuário:
          </label>
          <input
            type="text"
            placeholder="User"
            value={userLogin.userName}
            onChange={HandleChange}
            name="userName"
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
          />
          {errors.userName && (
            <p className="text-sm text-red-600">{errors.userName}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="password"
            className="block text-sm font-medium text-gray-700"
          >
            Senha:
          </label>
          <input
            type="password"
            placeholder="Digite sua senha"
            value={userLogin.password}
            onChange={HandleChange}
            name="password"
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
          />
          {errors.password && (
            <p className="text-sm text-red-600">{errors.password}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Entrando..." : "Entrar"}
        </button>
      </form>
    </div>
  );
}
