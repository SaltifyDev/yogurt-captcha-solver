import { useState } from 'react';
import CaptchaContainer from './component/CaptchaContainer';
import TicketCard from './component/TicketCard';

function App() {
  const [result, setResult] = useState<{ ticket: string; randstr: string } | null>(null);

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-x-hidden bg-slate-50 px-4 py-10 sm:px-6 dark:bg-slate-950">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(148,163,184,0.14),transparent_60%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(51,65,85,0.22),transparent_60%)]"
      />

      <main className="relative z-10 flex w-full max-w-lg flex-col items-center">
        {result?.ticket ? (
          <TicketCard ticket={result.ticket} randstr={result.randstr} onReset={() => setResult(null)} />
        ) : (
          <section className="w-full max-w-sm rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
            <header className="mb-5 text-center">
              <h1 className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100">安全验证</h1>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">完成下方验证以获取 Ticket 与 randstr</p>
            </header>
            <div className="mx-auto h-[300px] w-[300px]">
              <CaptchaContainer onCompleteAction={setResult} />
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
