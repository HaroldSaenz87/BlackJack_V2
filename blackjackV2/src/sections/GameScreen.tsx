import Hand from "./Hand";
import Deck from "./Deck";
import MessageModal from "./MessageModal";
import { calculateHand } from "../useBlackjack";

interface Props {
  playerHand: string[];
  dealerHand: string[];
  dealerRevealed: boolean;      // dealers hidden card is flipped
  message: string | null;       // win lose or tie null if no message
  gameOver: boolean;            // disables hit stand when true
  onHit: () => void;
  onStand: () => void;
  onCloseMessage: () => void;
}

export default function GameScreen({
  playerHand, dealerHand, dealerRevealed,
  message, gameOver, onHit, onStand, onCloseMessage
}: Props) {
  return (

    // vertical layout for game table
    <div className="flex flex-col items-center gap-6 text-white">
      <h2 className="text-2xl font-bold tracking-widest text-yellow-400">BLACKJACK TABLE</h2>

      {/* dealer hand hides second card until reveals */}
      <Hand
        label="Dealer"
        hand={dealerHand}
        hideSecond={!dealerRevealed}
      />

      {/* middle deck click to hit*/}
      <Deck onHit={onHit} onStand={onStand} disabled={gameOver} />

      {/* player hand pre calc and passed in */}
      <Hand
        label="You"
        hand={playerHand}
        total={calculateHand(playerHand)}
      />

      {/* show modal only when theres a message */}
      {message && <MessageModal message={message} onClose={onCloseMessage} />}
    </div>
  );
}