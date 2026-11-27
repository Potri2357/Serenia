"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Eye, EyeOff, Sparkles } from "lucide-react";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setSignedIn(true);
  }

  if (signedIn) {
    return (
      <div
        role="status"
        className="mx-auto max-w-md rounded-[24px] glass-panel p-8 space-y-5 text-center"
      >
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-mint text-success">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </span>
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl text-ink">Welcome back</h1>
          <p className="text-sm text-muted">
            Signed in as <strong className="text-ink">{email}</strong>. Full client portal history &amp; invoices arrive in V2.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/book"
            className="inline-flex min-h-[44px] items-center rounded-full bg-primary px-6 text-sm font-semibold text-white hover:bg-primary-hover"
          >
            Book a session
          </Link>
          <button
            type="button"
            onClick={() => setSignedIn(false)}
            className="inline-flex min-h-[44px] items-center rounded-full border border-border bg-surface px-5 text-sm font-medium text-ink hover:bg-lavender-soft"
          >
            Sign out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md rounded-[28px] glass-panel p-7 sm:p-9 space-y-6">
      <div className="space-y-2">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-lavender-soft text-primary">
          <Sparkles className="h-5 w-5" aria-hidden="true" />
        </span>
        <h1 className="font-display text-3xl text-ink">Sign in to Serenia</h1>
        <p className="text-sm text-muted">
          Access your healing centre account or continue to request a session.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="space-y-1.5">
          <label htmlFor="login-email" className="block text-sm font-medium text-ink">
            Email address
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full min-h-[48px] rounded-[14px] border border-border bg-surface/90 px-4 text-base text-ink"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="login-password" className="block text-sm font-medium text-ink">
            Password
          </label>
          <div className="relative">
            <input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              required
              minLength={6}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full min-h-[48px] rounded-[14px] border border-border bg-surface/90 pl-4 pr-12 text-base text-ink"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-pressed={showPassword}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted hover:text-ink"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {error && (
          <p role="alert" className="text-sm text-danger">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full min-h-[48px] rounded-full bg-primary px-6 text-sm font-semibold text-white hover:bg-primary-hover transition-colors"
        >
          Sign in
        </button>
      </form>

      <div className="pt-4 border-t border-border/70 flex items-center justify-between text-xs text-muted">
        <Link href="/book" className="hover:text-primary font-medium">
          Book without an account →
        </Link>
        <Link href="/admin" className="hover:text-primary font-medium">
          Healer Portal
        </Link>
      </div>
    </div>
  );
}
