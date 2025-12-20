import { useState, useEffect } from "react";
import Shuffling from "./shufflecards";
import "../styles/pokecards.css";

export default function PokemonCards() {
  const [urls, setUrls] = useState([]);
  const [cards, setCards] = useState([]);

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon/?limit=10")
      .then((res) => res.json())
      .then((data) => {
        setUrls(data?.results?.map((p) => p.url) || []);
      })
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    if (!urls.length) return;

    Promise.all(
      urls.map((url) =>
        fetch(url)
          .then((res) => res.json())
          .then((data) => ({
            id: crypto.randomUUID(),
            name: data?.name,
            src: data?.sprites?.other?.dream_world?.front_default,
          }))
          .catch((err) => {
            console.log(err);
            return null;
          })
      )
    ).then((results) => {
      setCards(results.filter((item) => item !== null));
    });
  }, [urls]);

  useEffect(() => {
    console.log("List urls update", urls);
    console.log("List of cards:", cards);
  }, [urls, cards]);

  const handleShuffle = () => {
    const shuffled = Shuffling(cards);
    setCards(shuffled);
  };

  return cards.map((poke) => {
    return (
      <div className="cards" key={poke.id} onClick={handleShuffle}>
        <img className="poke-image" src={poke.src} alt="pokemon image" />
        <p>{poke.name}</p>
      </div>
    );
  });
}
