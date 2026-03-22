
//runs when player clicks start

interface Props {
  onStart: () => void;
}

export default function MainMenu({ onStart }: Props) {
  return (

    // centered card with dark background and gold border
    <div className="flex flex-col items-center justify-center gap-5 bg-[#111] border-4 border-yellow-500 rounded-xl p-8 shadow-[0_0_20px_gold] text-white">
      <h1 className="text-5xl font-bold tracking-wide text-yellow-400">BlackJack</h1>


      {/* start button */}
      <button
        onClick={onStart}
        className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-2 rounded-lg text-lg transition"
      >
        Start Game
      </button>

      {/*collapsible instructions using native HTML summary element*/}
      <details className="text-sm max-w-xs">
        <summary className="cursor-pointer underline font-semibold text-yellow-300">How to Play</summary>
      
      {/* align on long lines for this list */}        
        <ul className="mt-2 space-y-1 list-none text-gray-300">
            <li className="flex gap-2"><span>•</span><span>You and the Dealer each get 2 cards (Dealer keeps one hidden).</span></li>
            <li className="flex gap-2"><span>•</span><span>Face cards = 10, Ace = 1 or 11.</span></li>
            <li className="flex gap-2"><span>•</span><span>HIT for another card (click the deck), STAND to keep your total.</span></li>
            <li className="flex gap-2"><span>•</span><span>Bust if you go over 21.</span></li>
            <li className="flex gap-2"><span>•</span><span>Dealer hits until 17.</span></li>
            <li className="flex gap-2"><span>•</span><span>Closest to 21 wins.</span></li>
        </ul>
      </details>
    </div>
  );
}