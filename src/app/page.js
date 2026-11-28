export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 p-8 text-white">
      <div className="max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center shadow-xl">
        <span className="inline-block rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
          Live on Vercel
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight">
          Kryz Jullian Yap
        </h1>
        <p className="mt-2 text-lg font-medium text-slate-300">
          ADV101 - Seatwork 5
        </p>
        <p className="mt-4 text-sm text-slate-400">
          Updated locally and automatically redeployed via GitHub and Vercel.
        </p>
      </div>
    </main>
  );
}
