import { useState } from "react";
import PokemonCards from "./components/pokecards";
import "./App.css";

function App() {
  return (
    <>
      <div className="container">
        <PokemonCards />
      </div>
    </>
  );
}

export default App;
