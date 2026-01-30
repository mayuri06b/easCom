import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center bg-black text-white px-6">
      <h1 className="text-8xl font-bold tracking-tight">404</h1>

      <p className="mt-4 text-xl text-gray-300">
        Oops! The page you are looking for does not exist.
      </p>

      <Link href="/">
        <button className="mt-8 px-8 py-3 rounded-4xl bg-white text-black font-medium hover:scale-105 transition">
          Go back home →
        </button>
      </Link>
    </div>
  );
}
