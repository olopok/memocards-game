import { useState } from "react";
import PokemonCards from "./components/pokecards";
import Header from "./components/header";
import { Modal } from "./components/modal";

import "./App.css";

function App() {
  const [clickedCard, setClickedCard] = useState([]);
  let [score, setScore] = useState(0);
  let [topScore, setTopScore] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [isWin, setIsWin] = useState(false);

  // const handleCardClick = (id) => {
  //   if (clickedCard.includes(id)) {
  //     if (score > topScore) {
  //       setTopScore(score);
  //     }
  //     setShowModal(true);
  //   } else {
  //     const newClickedCards = [...clickedCard, id];
  //     const newScore = score + 1;
  //     setScore(score + 1);
  //     setClickedCard(newClickedCards);
  //     if (newClickedCards.length === clickedCard.length) {
  //       if (newScore > topScore) {
  //         setTopScore(newScore);
  //       }
  //       setShowModal(true);
  //     }
  //   }
  // };
  // const handleCardClick = (id) => {
  //   if (clickedCard.includes(id)) {
  //     // Carta già cliccata - hai perso
  //     if (score > topScore) {
  //       setTopScore(score);
  //     }
  //     setIsWin(false);
  //     setShowModal(true);
  //   } else {
  //     const newClickedCards = [...clickedCard, id];
  //     const newScore = score + 1;
  //     setScore(newScore);
  //     setClickedCard(newClickedCards);
      
  //     // Controlla se hai vinto (tutte le 10 carte cliccate)
  //     if (newClickedCards.length === 10) {
  //       if (newScore > topScore) {
  //         setTopScore(newScore);
  //       }
  //       setIsWin(true);
  //       setShowModal(true);
  //     }
  //   }
  // };

const handleCardClick = (id) => {
    console.log("Card clicked:", id);
    console.log("Already clicked:", clickedCard);
    
    if (clickedCard.includes(id)) {
      // Carta già cliccata - hai perso
      console.log("LOST! Card already clicked");
      if (score > topScore) {
        setTopScore(score);
      }
      setIsWin(false);
      setShowModal(true);
    } else {
      const newClickedCards = [...clickedCard, id];
      const newScore = score + 1;
      setScore(newScore);
      setClickedCard(newClickedCards);
      
      console.log("New score:", newScore);
      console.log("Cards clicked so far:", newClickedCards.length);
      
      // Controlla se hai vinto (tutte le 10 carte cliccate)
      if (newClickedCards.length === 10) {
        console.log("WON! All 10 cards clicked!");
        if (newScore > topScore) {
          setTopScore(newScore);
        }
        setIsWin(true);
        setShowModal(true);
      }
    }
  };  const handleRestart = () => {
    setScore(0);
    setClickedCard([]);
    setShowModal(false);
  };

  const handleClose = () => {
    setShowModal(false);
  };

  return (
    <>
      <Header score={score} topScore={topScore} />
      <div className="container">
        <PokemonCards clickedCard={clickedCard} onCardClick={handleCardClick} />
        {showModal && (
          <Modal
            onRestart={handleRestart}
            onClose={handleClose}
            isWin={isWin}
          />
        )}
      </div>
    </>
  );
}

export default App;
