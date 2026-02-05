import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import Card from "./Card";

export default function CardPage() {
  const { state } = useLocation();
  const { gameCode } = state;

  const [cards, setCards] = useState([]);
  const [drawn, setDrawn] = useState([]);

  const gameUrl = `http://www.hyeumine.com/bingodashboard.php?bcode=${gameCode}`;
  const cardApi = `http://www.hyeumine.com/getcard.php?bcode=${gameCode}`;


  useEffect(() => {
    fetch(cardApi)
      .then(res => res.json())
      .then(card => {
        if(card === 0) return alert("Invalid game code");
        setCards([card]);
      });
  }, [cardApi]);

  useEffect(() => {
    const fetchDrawn = () => {
      fetch(gameUrl)
        .then(res => res.text())
        .then(html => {
          const nums = html.match(/\b\d+\b/g)?.map(Number) || [];
          setDrawn(nums);
        })
        .catch(console.log);
    };

    fetchDrawn();
    const interval = setInterval(fetchDrawn, 3000);
    return ()=>clearInterval(interval);
  }, [gameUrl]);


  const newCard = async () => {
    const res = await fetch(cardApi);
    const data = await res.json();
    if(data !== 0) setCards(prev => [...prev, data]);
  };

  return (
    <div style={{textAlign:"center"}}>
      <h2>Bingo Game Code: <b>{gameCode}</b></h2>

      <p><b>Drawn Numbers:</b> {drawn.join(", ")}</p>

      <button style={btn} onClick={newCard}>Generate New Card</button>

      <div style={layout}>
        {cards.map((card,i)=>(
          <div key={i} style={{textAlign:"center",marginBottom:"20px"}}>

            <p style={{fontSize:"14px"}}>
              <b>Token:</b> {card.playcard_token}
            </p>

            <Card 
              data={card} 
              drawnNumbers={drawn}
              viewGameUrl={gameUrl}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

const btn={padding:"10px 18px",background:"#7b2ff7",color:"white",margin:"15px",borderRadius:"6px"};
const layout={display:"flex",flexWrap:"wrap",justifyContent:"center",gap:"30px"};
