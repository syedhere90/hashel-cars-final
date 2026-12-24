"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";

export default function LoginForm() {
  const router = useRouter();
  const [mode, setMode] = useState("signin");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const isSignUp = mode === "signup";

  const switchMode = (nextMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    setError("");
    setMessage("");
    setConfirmPassword("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    if (isSignUp && fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Your password must be at least 6 characters.");
      return;
    }
    if (isSignUp && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();

      if (isSignUp) {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: fullName.trim(),
            },
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });

        if (signUpError) {
          setError(signUpError.message);
          return;
        }

        if (data.session) {
          router.push("/account");
          router.refresh();
          return;
        }

        setMessage(
          "Account created. Check your inbox for a confirmation link before signing in."
        );
        return;
      }

      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError) {
        setError(signInError.message);
        return;
      }

      const params = new URLSearchParams(window.location.search);
      const rawNext = params.get("next") || "/account";
      const nextPath =
        rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : "/account";

      router.push(nextPath);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to connect to authentication.");
    } finally {
      setLoading(false);
    }
  };

  if (message) {
    return (
      <div className="login__success" role="status">
        <span className="login__success-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path
              d="m5 12.5 4.2 4.2L19 6.8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <h2>Check your email</h2>
        <p>{message}</p>
        <button
          type="button"
          className="btn btn--dark btn--full"
          onClick={() => switchMode("signin")}
        >
          Back to sign in
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="login__tabs" role="tablist" aria-label="Account access mode">
        <button
          type="button"
          role="tab"
          aria-selected={!isSignUp}
          className={`login__tab ${!isSignUp ? "is-active" : ""}`}
          onClick={() => switchMode("signin")}
          disabled={loading}
        >
          Sign in
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={isSignUp}
          className={`login__tab ${isSignUp ? "is-active" : ""}`}
          onClick={() => switchMode("signup")}
          disabled={loading}
        >
          Create account
        </button>
      </div>

      <h2>{isSignUp ? "Create an account" : "Sign in"}</h2>
      <p className="login__sub">
        {isSignUp
          ? "Register below to save cars, track quotes and book viewings."
          : "Use the email address you registered with us."}
      </p>

      <form className="login__form" onSubmit={handleSubmit} noValidate>
        {isSignUp && (
          <div className="field">
            <label htmlFor="login-name">Full name</label>
            <input
              id="login-name"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              value={fullName}
              onChange={(event) => {
                setFullName(event.target.value);
                setError("");
              }}
              aria-invalid={Boolean(error)}
              disabled={loading}
            />
          </div>
        )}

        <div className="field">
          <label htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setError("");
            }}
            aria-invalid={Boolean(error)}
            disabled={loading}
          />
        </div>

        <div className="field">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete={isSignUp ? "new-password" : "current-password"}
            placeholder={isSignUp ? "At least 6 characters" : "••••••••"}
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              setError("");
            }}
            aria-invalid={Boolean(error)}
            disabled={loading}
          />
        </div>

        {isSignUp && (
          <div className="field">
            <label htmlFor="login-confirm-password">Confirm password</label>
            <input
              id="login-confirm-password"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(event) => {
                setConfirmPassword(event.target.value);
                setError("");
              }}
              aria-invalid={Boolean(error)}
              disabled={loading}
            />
          </div>
        )}

        {error && <span className="field__error">{error}</span>}

        {!isSignUp && (
          <div className="login__row">
            <label className="login__remember">
              <input
                type="checkbox"
                name="remember"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
                disabled={loading}
              />{" "}
              Remember me
            </label>
            <button
              type="button"
              className="login__switch"
              onClick={() => switchMode("signup")}
              disabled={loading}
            >
              Need an account? Sign up
            </button>
          </div>
        )}

        <button type="submit" className="btn btn--dark btn--full" disabled={loading}>
          {loading
            ? isSignUp
              ? "Creating account..."
              : "Signing in..."
            : isSignUp
              ? "Create account"
              : "Sign in"}
        </button>

        {isSignUp && (
          <p className="login__switch-row">
            Already have an account?{" "}
            <button
              type="button"
              className="login__switch"
              onClick={() => switchMode("signin")}
              disabled={loading}
            >
              Sign in
            </button>
          </p>
        )}
      </form>
    </>
  );
}
