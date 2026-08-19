export function Header() {
  const handleLogout = () => {
    localStorage.removeItem("user_accessToken");
    localStorage.removeItem("user_token_expiresAt");
    window.location.href = "/login";
  };
  return (
    <header className="flex items-center justify-between px-8 py-5 bg-white shadow-sm border-b border-gray-200">
      <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
      <nav className="flex items-center space-x-4">
        <a
          href="/"
          className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
        >
          Home
        </a>
        <button
          onClick={handleLogout}
          className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
        >
          Logout
        </button>
      </nav>
    </header>
  );
}
