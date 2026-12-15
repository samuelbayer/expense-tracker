import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="mt-16 flex flex-col items-center">
        <h1 className="text-4xl font-semibold">Expense Tracker</h1>
        <p className="text-zinc-400">Track your spending by category</p>
        <div className="mt-6 flex items-center justify-center gap-4">
          <Link
            className="rounded bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-500"
            href={"/login"}
          >
            Get started
          </Link>
          <Link
            className="rounded border border-zinc-700 px-3 py-1.5 text-sm font-medium hover:bg-zinc-800"
            href={"/login"}
          >
            Log in
          </Link>
        </div>
      </div>
      <div className="mt-10 grid gap-2 sm:grid-cols-3">
        <div className="flex flex-col items-center justify-center rounded border border-zinc-800 bg-zinc-900 p-4 text-center">
          <p className="font-medium">Categories with color</p>
          <p className="text-sm text-zinc-400">
            Group your spending with categories and colors you choose.
          </p>
        </div>
        <div className="flex flex-col items-center justify-center rounded border border-zinc-800 bg-zinc-900 p-4 text-center">
          <p className="font-medium">Every expense</p>
          <p className="text-sm text-zinc-400">
            Add, edit and delete expenses with amount, date and a note.
          </p>
        </div>
        <div className="flex flex-col items-center justify-center rounded border border-zinc-800 bg-zinc-900 p-4 text-center">
          <p className="font-medium">Private by default</p>
          <p className="text-sm text-zinc-400">
            Your data is only visible to you, enforced in the database.
          </p>
        </div>
      </div>
      <div className="mt-10 flex flex-col items-center justify-center text-sm text-zinc-400">
        <p className="text-sm text-zinc-400">
          Built with Next.js, TypeScript, Tailwind CSS and Supabase.
        </p>
        <a
          className="hover:text-zinc-100"
          target="_blank"
          rel="noopener noreferrer"
          href={"https://github.com/samuelbayer/expense-tracker"}
        >
          View source on GitHub ↗
        </a>
      </div>
    </>
  );
}
