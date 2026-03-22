import { useState } from "react";
import MainMenu from "./sections/MainMenu";
import GameScreen from "./sections/GameScreen";
import { useBlackjack } from "./useBlackjack";

export default function App() {

  // track screen is current visible -> menu or game
  const [screen, setScreen] = useState<"menu" | "game">("menu");

  // pull all game state and actions from hook
  const {
    playerHand, dealerHand, dealerRevealed,
    message, gameOver,
    startGame, hit, stand, closeMessage,
  } = useBlackjack();

  // called when start button is clicked
  // initializes the game and switches to game screen
  function handleStart() {
    startGame();
    setScreen("game");
  }

  // called when the player clicks ok on message
  // closes the message and returns

  function handleCloseMessage() {
    closeMessage();
    setScreen("menu");
  }

  return (

    // full screen container with background image
    <div className="min-h-screen bg-cover bg-center flex items-center justify-center">
      
      {/* show memu or game depending on current state */}
      {screen === "menu" ? (
        <MainMenu onStart={handleStart} />
      ) : (
        <GameScreen
          playerHand={playerHand}
          dealerHand={dealerHand}
          dealerRevealed={dealerRevealed}
          message={message}
          gameOver={gameOver}
          onHit={hit}
          onStand={stand}
          onCloseMessage={handleCloseMessage}
        />
      )}
    </div>
  );
}