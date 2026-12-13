"use client";

import Image from "next/image";
import { useActionState, useState } from "react";
import { PiEyeLight, PiEyeSlashLight, PiLockLight, PiUserLight } from "react-icons/pi";
import { login } from "@/app/admin/login/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(login, undefined);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-cocoa px-5">
      <div className="w-full max-w-sm border border-pearl/15 bg-[#161616] p-8 sm:p-10">
        <Image
          src="/images/mel's-logo.PNG"
          alt="Mel's Lux Hairs"
          width={64}
          height={64}
          className="size-16 rounded-md object-contain"
        />
        <h1 className="mt-5 font-heading text-3xl font-medium text-pearl">
          Admin sign in
        </h1>
        <p className="mt-2 text-[0.9rem] text-pearl/55">
          Mel&apos;s Lux Hairs dashboard
        </p>

        <form action={formAction} className="mt-8 space-y-5">
          <div className="space-y-2">
            <Label htmlFor="username" className="text-pearl/70">
              Username
            </Label>
            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center px-3 text-pearl/50">
                <PiUserLight size={18} />
              </span>
              <Input
                id="username"
                name="username"
                required
                autoComplete="username"
                className="border-pearl/20 bg-transparent pl-10 text-pearl placeholder:text-pearl/35"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="password" className="text-pearl/70">
              Password
            </Label>
            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center px-3 text-pearl/50">
                <PiLockLight size={18} />
              </span>
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                className="border-pearl/20 bg-transparent pr-10 pl-10 text-pearl placeholder:text-pearl/35"
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 flex items-center px-3 text-pearl/50 transition-colors hover:text-pearl"
              >
                {showPassword ? (
                  <PiEyeSlashLight size={18} />
                ) : (
                  <PiEyeLight size={18} />
                )}
              </button>
            </div>
          </div>

          {state?.error ? (
            <p className="text-[0.85rem] text-red-400">{state.error}</p>
          ) : null}

          <Button
            type="submit"
            disabled={pending}
            className="w-full bg-pearl text-cocoa hover:bg-pearl/85"
          >
            {pending ? "Signing in…" : "Sign in"}
          </Button>
        </form>
      </div>
    </div>
  );
}
