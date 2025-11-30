import SignUpForm from "@/src/features/restaurant/components/signup-form";

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-100 p-4">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
          Slooze 🍔
        </h1>
        <p className="text-slate-600">Join us for delicious food.</p>
      </div>
      <SignUpForm />
    </div>
  );
}
