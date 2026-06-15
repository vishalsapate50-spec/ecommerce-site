import { X, Crown, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { loginUser, registerUser } from "../store";
import type { User } from "../store";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: (user: User) => void;
}

export function AuthModal({ open, onClose, onSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));

    const result = mode === "login"
      ? loginUser(email, password)
      : registerUser(name, email, password);

    setLoading(false);

    if ("error" in result) {
      setError(result.error);
    } else {
      onSuccess(result.user);
      onClose();
      setEmail(""); setPassword(""); setName(""); setError("");
    }
  };

  const switchMode = () => {
    setMode(m => m === "login" ? "register" : "login");
    setError("");
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div onClick={onClose} className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div className="relative w-full max-w-md bg-card border border-border rounded shadow-2xl overflow-hidden">
        {/* Gold accent line */}
        <div className="h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent" />

        <div className="p-8">
          {/* Close */}
          <button onClick={onClose} className="absolute top-5 right-5 text-muted-foreground hover:text-foreground transition-colors">
            <X size={18} />
          </button>

          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <Crown size={22} className="text-primary" />
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", color: "var(--foreground)" }}>VISHAL</span>
          </div>

          <h2 className="text-center text-foreground mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem" }}>
            {mode === "login" ? "Welcome Back" : "Create Account"}
          </h2>
          <p className="text-center text-muted-foreground mb-8" style={{ fontSize: "0.78rem" }}>
            {mode === "login" ? "Sign in to your account" : "Join the VISHAL community"}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <div>
                <label className="block text-muted-foreground mb-1.5 tracking-wider uppercase" style={{ fontSize: "0.62rem" }}>Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                  placeholder="Elara Vance"
                  className="w-full bg-secondary border border-border rounded px-4 py-2.5 text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition-colors"
                  style={{ fontSize: "0.85rem" }}
                />
              </div>
            )}

            <div>
              <label className="block text-muted-foreground mb-1.5 tracking-wider uppercase" style={{ fontSize: "0.62rem" }}>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                placeholder="elara@example.com"
                className="w-full bg-secondary border border-border rounded px-4 py-2.5 text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition-colors"
                style={{ fontSize: "0.85rem" }}
              />
            </div>

            <div>
              <label className="block text-muted-foreground mb-1.5 tracking-wider uppercase" style={{ fontSize: "0.62rem" }}>Password</label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  minLength={6}
                  placeholder="••••••••"
                  className="w-full bg-secondary border border-border rounded px-4 py-2.5 pr-10 text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition-colors"
                  style={{ fontSize: "0.85rem" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-destructive text-center" style={{ fontSize: "0.78rem" }}>{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 tracking-widest uppercase disabled:opacity-60 disabled:cursor-not-allowed mt-2"
              style={{ fontSize: "0.68rem" }}
            >
              {loading ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button onClick={switchMode} className="text-muted-foreground hover:text-primary transition-colors" style={{ fontSize: "0.78rem" }}>
              {mode === "login" ? "Don't have an account? " : "Already have an account? "}
              <span className="text-primary underline underline-offset-2">
                {mode === "login" ? "Sign up" : "Sign in"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
