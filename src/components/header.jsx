export default function Header({ score, topScore }) {
  return (
    <>
      <div className="header-container">
        <h1 className="title">MEMORY CARDS GAME</h1>
        <p className="description">
          Get points by clicking on an image but don't click on any more than
          once!
        </p>
        <p className="scores">
          Score:{score} Top score: {topScore}
        </p>
      </div>
    </>
  );
}
