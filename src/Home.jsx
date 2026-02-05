import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [code, setCode] = useState("");
  const navigate = useNavigate();

  const joinGame = async () => {
    const gameCode = code.trim();     

    if (!gameCode) return alert("Enter a game code!");

  
    const res = await fetch(`http://www.hyeumine.com/getcard.php?bcode=${encodeURIComponent(gameCode)}`);
    const data = await res.json();

    if (data === 0) return alert("Invalid Game Code!");

   
    navigate("/card", { state: { gameCode, firstCard: data } });
  };

  return (
    <div style={styles.container}>
      <h1>BingoApp</h1>

      <input
        type="text"
        placeholder="Enter Game Code"
        value={code}
        onChange={e => setCode(e.target.value)}
        style={styles.input}
      />

      <button onClick={joinGame} style={styles.button}>
        Join Game
      </button>
    </div>
  );
}

const styles = {
  container: { textAlign: "center", marginTop: "130px" },
  input: { padding: "10px", width: "260px", fontSize: "18px" },
  button: { marginTop: "20px", padding: "10px 22px", background: "purple", color: "#fff", borderRadius: "6px" }
};
