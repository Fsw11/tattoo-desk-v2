import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted">
      <div className="w-full max-w-md rounded-xl border bg-background p-8 shadow">
        <h1 className="mb-2 text-3xl font-bold">Tattoo Desk</h1>

        <p className="mb-6 text-muted-foreground">
          Inicia sesión para continuar.
        </p>

        <LoginForm />
      </div>
    </div>
  );
}
