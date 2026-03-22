import { useState, useCallback } from "react";

const suits = ["S", "H", "D", "C"];
const vals = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];

function buildDeck() {
  const deck: string[] = [];
  for (const suit of suits)
    for (const val of vals)
      deck.push(val + suit);
  return deck;
}

function shuffleDeck(deck: string[]) {
  const d = [...deck];
  for (let i = d.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [d[i], d[j]] = [d[j], d[i]];
  }
  return d;
}

export function calculateHand(hand: string[]) {
  let sum = 0;
  let aces = 0;
  for (const card of hand) {
    const val = card.slice(0, -1);
    if (["J","Q","K"].includes(val)) sum += 10;
    else if (val === "A") { aces++; sum += 11; }
    else sum += parseInt(val);
  }
  while (sum > 21 && aces > 0) { sum -= 10; aces--; }
  return sum;
}

export function useBlackjack() {
  const [deck, setDeck] = useState<string[]>([]);
  const [playerHand, setPlayerHand] = useState<string[]>([]);
  const [dealerHand, setDealerHand] = useState<string[]>([]);
  const [dealerRevealed, setDealerRevealed] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [gameOver, setGameOver] = useState(false);

  const startGame = useCallback(() => {
    const newDeck = shuffleDeck(buildDeck());
    const p1 = newDeck.pop()!;
    const d1 = newDeck.pop()!;
    const p2 = newDeck.pop()!;
    const d2 = newDeck.pop()!;
    setDeck(newDeck);
    setPlayerHand([p1, p2]);
    setDealerHand([d1, d2]);
    setDealerRevealed(false);
    setMessage(null);
    setGameOver(false);
  }, []);

  const hit = useCallback(() => {
    if (gameOver) return;

    const newDeck = [...deck];
    const card = newDeck.pop()!;
    const newHand = [...playerHand, card];
    const sum = calculateHand(newHand);

    setDeck(newDeck);
    setPlayerHand(newHand);

    if (sum > 21) {
      setGameOver(true);
      setMessage("You busted! Dealer wins.");
    } else if (sum === 21) {
      setGameOver(true);
      setMessage("Blackjack! You win!");
    }
  }, [gameOver, deck, playerHand]);

  const stand = useCallback(() => {
    if (gameOver) return;

    const newDeck = [...deck];
    let newDealerHand = [...dealerHand];

    while (calculateHand(newDealerHand) < 17) {
      newDealerHand.push(newDeck.pop()!);
    }

    const dealerSum = calculateHand(newDealerHand);
    const playerSum = calculateHand(playerHand);

    setDeck(newDeck);
    setDealerHand(newDealerHand);
    setDealerRevealed(true);
    setGameOver(true);

    if (dealerSum > 21) setMessage("Dealer busted! You win!");
    else if (playerSum > dealerSum) setMessage("You win!");
    else if (playerSum < dealerSum) setMessage("Dealer wins.");
    else setMessage("Push! It's a tie.");
  }, [gameOver, deck, dealerHand, playerHand]);

  const closeMessage = () => setMessage(null);

  return {
    playerHand, dealerHand, dealerRevealed,
    message, gameOver,
    startGame, hit, stand, closeMessage,
  };
}