import { useState } from "react";
import PokemonCards from "./components/pokecards";
import Header from "./components/header";

import "./App.css";

function App() {
    const [clickedCard, setClickedCard] = useState([]);
  let [score, setScore] = useState(0);
  let [topScore, setTopScore] = useState(0);

    const handleCardClick = (id) => {
    if (clickedCard.includes(id)) {
      // Carta già cliccata - reset
      if (score > topScore) {
        setTopScore(score);
      }
      setScore(0);
      setClickedCard([]);
    } else {
      // Carta nuova - incrementa score
      setScore(score + 1);
      setClickedCard([...clickedCard, id]);
    }
  };


  return (
    <>
      <Header score={score} topScore={topScore} />
      <div className="container">
        <PokemonCards onCardClick={handleCardClick}/>
      </div>
    </>
  );
}

export default App;
