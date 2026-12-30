"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { Eye, EyeOff, LogIn, UserPlus } from "lucide-react";
import { signIn, signUp } from "./actions";

export function AuthForm({
  mode,
  signupError,
}: {
  mode: "login" | "register";
  signupError?: string | null;
}) {
  const registering = mode === "register";
  const [state, loginAction] = useActionState(signIn, { error: null });
  const [email, setEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const error = registering ? signupError : state.error;

  return (
    <form
      className="account-form login-form"
      action={registering ? signUp : loginAction}
    >
      <label>
        อีเมล
        <input
          type="email"
          name="email"
          autoComplete="username"
          autoCapitalize="none"
          maxLength={254}
          spellCheck={false}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
      </label>
      <div className="login-password">
        <label htmlFor="login-password">รหัสผ่าน</label>
        <div className="password-input">
          <input
            id="login-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete={registering ? "new-password" : "current-password"}
            minLength={registering ? 8 : undefined}
            aria-describedby={registering ? "signup-password-help" : undefined}
            maxLength={1024}
            required
          />
          <button
            type="button"
            aria-label={showPassword ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน"}
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {registering && (
          <p className="muted password-help" id="signup-password-help">
            อย่างน้อย 8 ตัวอักษร
          </p>
        )}
      </div>
      {registering && (
        <label>
          ยืนยันรหัสผ่าน
          <input
            type={showPassword ? "text" : "password"}
            name="confirmPassword"
            autoComplete="new-password"
            minLength={8}
            maxLength={1024}
            required
          />
        </label>
      )}
      {error && (
        <p className="login-error" role="alert">
          {error}
        </p>
      )}
      <SubmitButton registering={registering} />
    </form>
  );
}

function SubmitButton({ registering }: { registering: boolean }) {
  const { pending } = useFormStatus();
  const label = registering ? "สมัครสมาชิก" : "เข้าสู่ระบบ";
  return (
    <button className="button full" type="submit" disabled={pending}>
      {pending ? `กำลัง${label}…` : label}{" "}
      {registering ? <UserPlus size={17} /> : <LogIn size={17} />}
    </button>
  );
}
