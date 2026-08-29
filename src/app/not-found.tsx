import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAF9FE] text-[#0F172A] flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-violet-100 border border-violet-200 flex items-center justify-center mb-6 text-violet-600 font-bold text-xl">
        404
      </div>
      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">Page Not Found</h1>
      <p className="text-slate-600 text-sm max-w-md mb-8">
        The requested resource or page could not be located.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold shadow-md transition-all active:scale-[0.98]"
      >
        Return to Prism Lab
      </Link>
    </div>
  );
}
