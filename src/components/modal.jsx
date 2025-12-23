export function Modal({ onRestart, onClose, isWin }) {
  console.log("Modal rendered with isWin:", isWin);
  
  const handleRestart = (e) => {
    e.stopPropagation();
    onRestart();
  };

  const handleClose = (e) => {
    e.stopPropagation();
    onClose();
  };

  return (
    <dialog
      id="dialog"
      open
      style={{
        position: "fixed",
        top: "50%",
        transform: "translate(-50%, -50%)",
        padding: "2rem",
        border: "2px solid black",
        borderRadius: "8px",
        backgroundColor: "white",
        zIndex: 1000,
      }}
      onClick={(e) => e.stopPropagation()}
    >
      <div style={{ 
        color: "black", 
        fontSize: "1.5rem", 
        fontWeight: "bold", 
        marginBottom: "1rem",
        textAlign: "center"
      }}>
        {isWin ? "Congratulations! You won!" : "Oh no!!!"}
      </div>
      <div style={{ 
        color: "black", 
        fontSize: "1.2rem", 
        marginBottom: "1rem",
        textAlign: "center"
      }}>
        Try again?
      </div>
      <button className="yes" onClick={handleRestart}>
        Yes
      </button>
      <button className="no" onClick={handleClose}>
        No
      </button>
    </dialog>
  );
}