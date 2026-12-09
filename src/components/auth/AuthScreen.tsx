import { useState } from "react";
import { useChatStore } from "../../store/useChatStore";
import {
  sendCode,
  signIn,
  signInWithPassword,
} from "../../services/telegramClient";
import { isValidPhone, formatPhoneForDisplay } from "../../utils/phoneFormat";

export const AuthScreen = () => {
  const [step, setStep] = useState<"phone" | "code" | "password">("phone");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [phoneCodeHash, setPhoneCodeHash] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const setAuthStep = useChatStore((s) => s.setAuthStep);
  const setPhoneNumber = useChatStore((s) => s.setPhoneNumber);

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isValidPhone(phone)) {
      setError("Please enter a valid phone number (at least 10 digits).");
      return;
    }

    setLoading(true);
    try {
      const hash = await sendCode(phone);
      setPhoneCodeHash(hash);
      setPhoneNumber(phone);
      setStep("code");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send code.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!code.trim()) {
      setError("Please enter the verification code.");
      return;
    }

    setLoading(true);
    try {
      await signIn(phone, phoneCodeHash, code.trim());
      setAuthStep("authenticated");
    } catch (err: unknown) {
      // Check if 2FA password is needed
      if (
        err &&
        typeof err === "object" &&
        "errorMessage" in err &&
        (err as { errorMessage: string }).errorMessage ===
          "SESSION_PASSWORD_NEEDED"
      ) {
        setStep("password");
      } else {
        setError(
          err instanceof Error ? err.message : "Code verification failed.",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!password.trim()) {
      setError("Please enter your two-factor authentication password.");
      return;
    }

    setLoading(true);
    try {
      await signInWithPassword(password);
      setAuthStep("authenticated");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Password verification failed.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-800 rounded-2xl shadow-2xl p-8">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-white mb-2">
            Telegram Lite Client
          </h1>
          <p className="text-slate-400 text-sm">
            Open source Telegram web client
          </p>
        </div>

        {step === "phone" && (
          <form onSubmit={handleSendCode} className="space-y-4">
            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-slate-300 mb-1"
              >
                Phone Number
              </label>
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+90 5XX XXX XX XX"
                disabled={loading}
                className="w-full px-4 py-2.5 bg-slate-700 text-white rounded-lg border border-slate-600 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:opacity-50 transition"
              />
              {phone && isValidPhone(phone) && (
                <p className="mt-1.5 text-xs text-emerald-400">
                  {formatPhoneForDisplay(phone)}
                </p>
              )}
            </div>
            {error && (
              <div className="px-4 py-2.5 bg-red-500/10 border border-red-500/30 rounded-lg">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-lg transition disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Code"}
            </button>
          </form>
        )}

        {step === "code" && (
          <form onSubmit={handleVerifyCode} className="space-y-4">
            <p className="text-sm text-slate-300">
              Enter the code sent to {formatPhoneForDisplay(phone)}.
            </p>
            <div>
              <label
                htmlFor="code"
                className="block text-sm font-medium text-slate-300 mb-1"
              >
                Verification Code
              </label>
              <input
                id="code"
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="12345"
                disabled={loading}
                className="w-full px-4 py-2.5 bg-slate-700 text-white text-center text-2xl tracking-widest rounded-lg border border-slate-600 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:opacity-50 transition"
              />
            </div>
            {error && (
              <div className="px-4 py-2.5 bg-red-500/10 border border-red-500/30 rounded-lg">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-lg transition disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Verify"}
            </button>
          </form>
        )}

        {step === "password" && (
          <form onSubmit={handleVerifyPassword} className="space-y-4">
            <p className="text-sm text-slate-300">
              Enter your two-step verification password.
            </p>
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-300 mb-1"
              >
                2FA Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                disabled={loading}
                className="w-full px-4 py-2.5 bg-slate-700 text-white rounded-lg border border-slate-600 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:opacity-50 transition"
              />
            </div>
            {error && (
              <div className="px-4 py-2.5 bg-red-500/10 border border-red-500/30 rounded-lg">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-lg transition disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Sign In"}
            </button>
          </form>
        )}

        <div className="mt-8 text-center space-y-2">
          <p className="text-xs text-slate-500 leading-relaxed">
            Get your API_ID and API_HASH from{" "}
            <a
              href="https://my.telegram.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-500 hover:underline"
            >
              my.telegram.org
            </a>
            .
          </p>
          <p className="text-xs text-slate-600">
            Powered by{" "}
            <a
              href="https://kemalcase.com.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-emerald-400 transition-colors font-medium"
            >
              KemalCase
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};
