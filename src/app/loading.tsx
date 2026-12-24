export default function Loading() {
  return (
    <div className="min-h-[75vh] bg-[#07090F] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 rounded-full border-2 border-white/10 border-t-[#0095FF] animate-spin" />
        <span className="font-code text-[10px] uppercase tracking-[0.28em] text-[#94A3B8]">
          LOADING NOVERTH
        </span>
      </div>
    </div>
  );
}
