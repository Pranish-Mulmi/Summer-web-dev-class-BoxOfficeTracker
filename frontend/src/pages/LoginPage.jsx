import { useState } from "react";
import { loginUser } from "../api/authApi";
import { useAuth } from "../context/AuthContext";

export default function LoginPage({ onSuccess, onSwitchToRegister }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await loginUser(form);
      login(data);
      onSuccess?.();
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-sm mx-auto mt-16 bg-cream p-8 rounded-2xl shadow-gold-lg border-2 border-gold space-y-4"
    >
      <h2 className="text-2xl font-black text-darkbrown">Log In</h2>
      {error && <p className="text-red-600 font-semibold text-sm">{error}</p>}
      <input
        className="w-full px-4 py-3 border-2 border-gold rounded-lg font-bold text-darkbrown focus:ring-2 focus:ring-darkgold"
        placeholder="Username"
        value={form.username}
        onChange={(e) => setForm({ ...form, username: e.target.value })}
        required
      />
      <input
        className="w-full px-4 py-3 border-2 border-gold rounded-lg font-bold text-darkbrown focus:ring-2 focus:ring-darkgold"
        placeholder="Password"
        type="password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        required
      />
      <button
        disabled={loading}
        className="w-full bg-gradient-gold text-darkbrown font-black py-3 rounded-lg disabled:opacity-50"
      >
        {loading ? "Logging in..." : "Log In"}
      </button>
      <p className="text-sm text-darkbrown text-center">
        No account?{" "}
        <button type="button" onClick={onSwitchToRegister} className="font-bold underline">
          Register
        </button>
      </p>
    </form>
  );
}
