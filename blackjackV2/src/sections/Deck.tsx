interface Props {
  onHit: () => void;        // called when player clicks deck
  onStand: () => void;      // called when player click stand
  disabled: boolean;        // true whe game is over which disables actions
}

export default function Deck({ onHit, onStand, disabled }: Props) {
  return (

    // vert stacked: label -> deck image -> stand button
    <div className="flex flex-col items-center gap-4">
      <h3 className="text-lg font-semibold">Deck</h3>

      {/* Clickable deck image — disabled when game is over */}
      <div
        onClick={!disabled ? onHit : undefined}
        className={`w-22.5 h-30 rounded-lg border-2 border-yellow-400 shadow-[0_0_15px_gold] bg-cover bg-center transition
          ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:-translate-y-2 hover:scale-105"}`}
        style={{ backgroundImage: "url(/src/assets/cards/backCard2.svg)" }}
      />

      {/* Stand button — also disabled when game is over */}
      <button
        onClick={!disabled ? onStand : undefined}
        disabled={disabled}
        className="bg-red-600 hover:bg-red-400 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold px-4 py-2 rounded-lg transition"
      >
        STAND
      </button>
    </div>
  );
}