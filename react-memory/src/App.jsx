import { useState, useEffect } from 'react';
import Card from './component/card';

// 1. La liste des images (emojis)
const cardImages = [
  { "emoji": "🦖", matched: false },
  { "emoji": "🚀", matched: false },
  { "emoji": "🥑", matched: false },
  { "emoji": "🤖", matched: false },
  { "emoji": "👻", matched: false },
  { "emoji": "🦄", matched: false }
];

function App() {
  const [cards, setCards] = useState([]);
  const [turns, setTurns] = useState(0);
  
  // États pour les choix du joueur
  const [choiceOne, setChoiceOne] = useState(null);
  const [choiceTwo, setChoiceTwo] = useState(null);
  
  // Pour bloquer le jeu pendant qu'on vérifie une paire
  const [disabled, setDisabled] = useState(false);

  // --- MÉLANGER LES CARTES ---
  const shuffleCards = () => {
    // On double le tableau, on ajoute un ID aléatoire à chaque carte
    const shuffledCards = [...cardImages, ...cardImages]
      .sort(() => Math.random() - 0.5)
      .map((card) => ({ ...card, id: Math.random() }));

    setChoiceOne(null);
    setChoiceTwo(null);
    setCards(shuffledCards);
    setTurns(0);
  };

  // --- GÉRER UN CLIC ---
  const handleChoice = (card) => {
    // Si on a pas encore choisi la 1ère, c'est la 1ère. Sinon c'est la 2ème.
    choiceOne ? setChoiceTwo(card) : setChoiceOne(card);
  };

  // --- COMPARER LES 2 CHOIX (useEffect) ---
  useEffect(() => {
    if (choiceOne && choiceTwo) {
      setDisabled(true); // On bloque les clics pendant la vérification

      if (choiceOne.emoji === choiceTwo.emoji) {
        // C'EST UNE PAIRE !
        setCards(prevCards => {
          return prevCards.map(card => {
            if (card.emoji === choiceOne.emoji) {
              return { ...card, matched: true }; // On marque comme "trouvé"
            } else {
              return card;
            }
          });
        });
        resetTurn();
      } else {
        // PAS DE PAIRE : On attend 1 seconde avant de retourner
        setTimeout(() => resetTurn(), 1000);
      }
    }
  }, [choiceOne, choiceTwo]);

  // --- RESET DU TOUR ---
  const resetTurn = () => {
    setChoiceOne(null);
    setChoiceTwo(null);
    setTurns(prevTurns => prevTurns + 1);
    setDisabled(false); // On débloque
  };

  // Lancer une partie au chargement de la page
  useEffect(() => {
    shuffleCards();
  }, []);

  return (
    <div className="min-h-screen bg-base-200 flex flex-col items-center justify-center p-4 gap-8">
      
      <h1 className="text-4xl font-bold text-primary">React Memory</h1>
      
      <div className="flex gap-4 items-center">
         <button onClick={shuffleCards} className="btn btn-primary">Nouvelle Partie</button>
         <div className="badge badge-lg badge-outline">Tours : {turns}</div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {cards.map(card => (
          <Card 
            key={card.id} 
            item={card}
            handleChoice={handleChoice}
            flipped={card === choiceOne || card === choiceTwo || card.matched}
            disabled={disabled}
          />
        ))}
      </div>

    </div>
  );
}

export default App;