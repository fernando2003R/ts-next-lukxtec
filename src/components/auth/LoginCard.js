"use client";

import { useState, useEffect } from "react";
import { useSafeNavigation } from "@/hooks/useSafeNavigation";

export default function LoginCard({ onAuthenticated }) {
  const [mode, setMode] = useState("login"); // 'login' | 'signup'
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({ email: "", password: "", confirmPassword: "" });
  const [submitting, setSubmitting] = useState(false);
  const nav = useSafeNavigation();

  useEffect(() => {
    const loggedIn = typeof window !== "undefined" && localStorage.getItem("loggedIn");
    if (loggedIn === "true") {
      // Opcional: redirigir si ya hay sesión
    }
  }, []);

  const validate = () => {
    const next = { email: "", password: "", confirmPassword: "" };
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) next.email = "El correo es obligatorio";
    else if (!emailRegex.test(email)) next.email = "Ingresa un correo válido";

    if (!password) next.password = "La contraseña es obligatoria";
    else if (password.length < 6) next.password = "Mínimo 6 caracteres";

    if (mode === "signup") {
      if (!confirmPassword) next.confirmPassword = "Confirma tu contraseña";
      else if (confirmPassword !== password) next.confirmPassword = "Las contraseñas no coinciden";
    }

    setErrors(next);
    return !next.email && !next.password && !next.confirmPassword;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setSubmitting(true);
      await new Promise((res) => setTimeout(res, 600));
      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("userEmail", email);
      // Avanza directamente sin mostrar diálogo
      if (typeof onAuthenticated === 'function') {
        try { onAuthenticated(); } catch (_) {}
      } else {
        nav.replace('/plan-de-trabajo');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const toggleMode = () => {
    // Reseteo errores y campos al cambiar de modo
    setMode((m) => (m === "login" ? "signup" : "login"));
    setErrors({ email: "", password: "", confirmPassword: "" });
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="w-full flex justify-center">
      <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-gray-800">
            {mode === "login" ? "Iniciar sesión" : "Crear cuenta"}
          </h3>
          <button
            type="button"
            onClick={toggleMode}
            className="text-sm text-indigo-600 hover:text-indigo-700"
          >
            {mode === "login" ? "Crear cuenta" : "Ya tengo cuenta"}
          </button>
        </div>
        <p className="mt-1 text-sm text-gray-500">
          {mode === "login"
            ? "Ingresa tus credenciales para continuar."
            : "Regístrate con tu correo y una contraseña."}
        </p>

        <form className="mt-6 space-y-4" onSubmit={onSubmit}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Correo electrónico
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 shadow-sm focus:border-indigo-500 focus:outline-none"
              placeholder="tu@correo.com"
              autoComplete="email"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">{errors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 shadow-sm focus:border-indigo-500 focus:outline-none"
              placeholder="••••••"
              autoComplete={mode === "login" ? "current-password" : "new-password"}
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-600">{errors.password}</p>
            )}
          </div>

          {mode === "signup" && (
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                Confirmar contraseña
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 shadow-sm focus:border-indigo-500 focus:outline-none"
                placeholder="••••••"
                autoComplete="new-password"
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-600">{errors.confirmPassword}</p>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-white shadow hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (mode === "login" ? "Ingresando..." : "Creando...") : (mode === "login" ? "Iniciar sesión" : "Crear cuenta")}
          </button>
        </form>

        {mode === "login" && (
          <div className="mt-4 text-center">
            <button
              type="button"
              className="text-sm text-indigo-600 hover:text-indigo-700"
              onClick={() => alert("Funcionalidad de recuperar contraseña en desarrollo")}
            >
              ¿Olvidaste tu contraseña?
            </button>
          </div>
        )}
      </div>
    </div>
  );
}