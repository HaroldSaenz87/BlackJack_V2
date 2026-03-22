import { calculateHand } from "../useBlackjack";

interface Props {
  label: string;                // dealer or you
  hand: string[];               // array of card codes 
  hideSecond?: boolean;         // true second card shows as face down
  total?: number | string;      // optimal precalc total passed in
}

// path to cards svg image
function cardPath(code: string) {
  return `/src/assets/cards/svg-cards/${code}.svg`;
}

export default function Hand({ label, hand, hideSecond, total }: Props) {
  return (

    // vert layout: label -> cards -> total
    <div className="flex flex-col items-center gap-2">
      <h3 className="text-lg font-semibold bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
        {label}
      </h3>

        {/* row of cards */}
      <div className="flex gap-3">
        {hand.map((card, i) => (
          <img
            key={i}
            src={hideSecond && i === 1 ? "/src/assets/cards/backCard2.svg" : cardPath(card)}
            className="w-22.5 h-32.5 rounded-lg shadow-lg"
            alt={card}
          />
        ))}
      </div>
      <p className="text-sm bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
        Total: <span className="text-white font-bold">
          {hideSecond ? calculateHand([hand[0]]) : (total ?? calculateHand(hand))}
        </span>
      </p>
    </div>
  );
}