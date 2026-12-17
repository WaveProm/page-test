import { missionStatus } from "./mission";

const Page = () => (
  <main className="relative isolate flex min-h-dvh flex-col items-center justify-center gap-14 overflow-hidden bg-[#0c0b0f] px-6 py-16 text-center text-white">
    <div
      aria-hidden
      className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_55%_at_50%_38%,rgba(92,36,96,0.45),transparent_70%),radial-gradient(ellipse_50%_40%_at_50%_100%,rgba(58,58,66,0.5),transparent_75%)]"
    />
    <div
      aria-hidden
      className="absolute inset-x-0 top-0 -z-10 h-px bg-linear-to-r from-transparent via-white/20 to-transparent"
    />
    <p className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs font-medium tracking-[0.35em] text-white/60 uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur">
      WaveProm
    </p>
    <h1 className="max-w-4xl bg-linear-to-b from-white via-white to-white/45 bg-clip-text text-5xl font-semibold tracking-[-0.03em] text-transparent sm:text-7xl">
      Bienvenue chez WaveProm
    </h1>
    {missionStatus === "accomplished" ? (
      <p className="rounded-3xl border border-white/10 bg-white/4 px-8 py-5 text-2xl font-medium text-white/90 shadow-[0_20px_60px_-20px_rgba(92,36,96,0.6),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur sm:text-3xl">
        🎉 Mission réussie : tu viens de changer cette page.
      </p>
    ) : (
      <p className="max-w-2xl text-2xl font-light text-white/60 sm:text-3xl">
        Ta mission : demande à Claude de changer la couleur de ce bouton.
      </p>
    )}
    <button
      type="button"
      className="rounded-full border border-white/10 bg-linear-to-br from-[#3a3a40] via-[#2b2730] to-[#4a1d4f] px-14 py-7 text-3xl font-semibold tracking-tight text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18),inset_0_-2px_6px_rgba(0,0,0,0.45),0_2px_4px_rgba(0,0,0,0.5),0_12px_24px_-6px_rgba(0,0,0,0.6),0_30px_70px_-15px_rgba(92,36,96,0.75)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-2px_6px_rgba(0,0,0,0.45),0_4px_8px_rgba(0,0,0,0.5),0_18px_32px_-6px_rgba(0,0,0,0.65),0_40px_90px_-15px_rgba(110,40,115,0.9)] sm:text-4xl"
    >
      Change ma couleur
    </button>
  </main>
);

export default Page;
