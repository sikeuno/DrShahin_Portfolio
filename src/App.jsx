import { useState, useEffect } from "react";

function App() {
  const targetDate = new Date("2026-12-23T11:00:00+05:30").getTime();

  const getTimeLeft = () => {
    const difference = targetDate - Date.now();

    if (difference <= 0) return null;

    return {
      Days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      Hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      Minutes: Math.floor((difference / (1000 * 60)) % 60),
      Seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#080411] text-white flex flex-col items-center justify-center px-4 py-10 overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-purple-700/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-fuchsia-600/20 blur-[120px] rounded-full"></div>

      {/* Header */}
      <div className="relative z-10 text-center mb-12">
        <div className="text-7xl mb-6">🎓</div>

        <h1 className="text-4xl md:text-6xl font-bold mb-5">
          Surprise for you <span className="text-purple-400">Shahin ❤️</span>
        </h1>

        <p className="text-gray-300 text-lg md:text-xl italic">
          A special countdown for your greatest achievement..
        </p>
      </div>

      {/* Countdown Card */}
      <div className="relative z-10 w-full max-w-4xl">
        <div className="bg-purple-950/30 backdrop-blur-xl border border-purple-500/50 rounded-3xl p-6 md:p-10 shadow-[0_0_50px_rgba(147,51,234,0.2)]">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-semibold text-purple-300 mb-3">
              ⏳ Awaiting My Ph.D. Viva
            </h2>

            <p className="text-gray-300 text-lg">23 December 2026</p>

            <p className="text-purple-400 text-xl font-semibold mt-1">
              11:00 AM IST
            </p>
          </div>

          {timeLeft ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(timeLeft).map(([label, value]) => (
                <div
                  key={label}
                  className="bg-[#130922] border border-purple-500/40 rounded-2xl p-5 text-center shadow-lg shadow-purple-900/30"
                >
                  <h1 className="text-5xl md:text-7xl font-bold text-purple-300 tabular-nums">
                    {String(value).padStart(2, "0")}
                  </h1>

                  <p className="text-purple-200 uppercase tracking-widest mt-4 text-sm">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10">
              <h1 className="text-3xl md:text-5xl text-purple-300 font-bold">
                Congratulations, Doctor! 🎓
              </h1>
              <p className="mt-5 text-gray-300 text-lg">
                Your dream has become reality. ❤️
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Footer Message */}
      <div className="relative z-10 text-center mt-12">
        <p className="text-xl md:text-2xl italic text-purple-300">
          "Dream Big... Achieve More..."
        </p>

        <p className="text-gray-400 mt-4">
          Made with ❤️ especially for you, Shahin.
        </p>
      </div>
    </div>
  );
}

export default App;
