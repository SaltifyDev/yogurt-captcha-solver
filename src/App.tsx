import { useState } from 'react';
import CaptchaContainer from './component/CaptchaContainer';
import TicketCard from './component/TicketCard';

function App() {
  const [result, setResult] = useState<{ ticket: string; randstr: string } | null>(null);

  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-[32px] row-start-2 items-center justify-center">
        {result?.ticket ? (
          <TicketCard ticket={result.ticket} randstr={result.randstr} />
        ) : (
          <div className="h-[300px] w-[300px]">
            <CaptchaContainer onCompleteAction={setResult} />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
