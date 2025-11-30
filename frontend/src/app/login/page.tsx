import LoginForm from "@/src/features/auth/components/login-form";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-100 p-4">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
          Slooze 🍔
        </h1>
        <p className="text-slate-600">The best food, delivered fast.</p>
      </div>
      <LoginForm />
    </div>
  );
}
