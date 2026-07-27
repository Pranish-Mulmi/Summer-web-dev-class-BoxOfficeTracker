import { useState } from "react";
import { registerUser } from "../api/authApi";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage({ onSuccess, onSwitchToLogin }) {
  const [form, setForm] = useState({ username: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      const data = await registerUser({ username: form.username, password: form.password });
      login(data);
      onSuccess?.();
    } catch (err) {
      setError(err.response?.data?.error || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-sm mx-auto mt-16 bg-cream p-8 rounded-2xl shadow-gold-lg border-2 border-gold space-y-4"
    >
      <h2 className="text-2xl font-black text-darkbrown">Create Account</h2>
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
        placeholder="Password (min 6 characters)"
        type="password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        required
      />
      <input
        className="w-full px-4 py-3 border-2 border-gold rounded-lg font-bold text-darkbrown focus:ring-2 focus:ring-darkgold"
        placeholder="Confirm Password"
        type="password"
        value={form.confirm}
        onChange={(e) => setForm({ ...form, confirm: e.target.value })}
        required
      />
      <button
        disabled={loading}
        className="w-full bg-gradient-gold text-darkbrown font-black py-3 rounded-lg disabled:opacity-50"
      >
        {loading ? "Creating account..." : "Register"}
      </button>
      <p className="text-sm text-darkbrown text-center">
        Already have an account?{" "}
        <button type="button" onClick={onSwitchToLogin} className="font-bold underline">
          Log In
        </button>
      </p>
    </form>
  );
}
