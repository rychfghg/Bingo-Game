import { useState } from "react";

export default function Card({ data, drawnNumbers, viewGameUrl }) {

  const token = data.playcard_token;      
  const card = data.card;
  const [selected, setSelected] = useState([]);

  
  const rows = [];
  for(let i=0;i<5;i++){
    rows.push([
      card.B[i], card.I[i], card.N[i], card.G[i], card.O[i]
    ]);
  }


  const toggle = (num) => {
    const clickedNew = !selected.includes(num);

    setSelected(prev =>
      clickedNew ? [...prev, num] : prev.filter(n => n !== num)
    );

    if(drawnNumbers.includes(num)) {
      alert(`🎉 ${num} was drawn in the game!`);
    }
  };

 
  const checkWin = () => {
    const allNumbers = [
      ...card.B, ...card.I, ...card.N, ...card.G, ...card.O
    ];

    const isWinner = allNumbers.every(num => drawnNumbers.includes(num));

    if(isWinner){
      alert("🎉 WINNER! All card numbers have been drawn!");
    } else {
      alert("❌ Not winner yet. Some numbers are still missing.");
    }
  };

  return (
    <div style={wrap}>

      <div style={header}>
        {["B","I","N","G","O"].map(h => <div key={h}>{h}</div>)}
      </div>

      <div style={grid}>
        {rows.map((row,r) =>
          row.map((num,c)=>(
            <div
              key={r+"-"+c}
              onClick={()=>toggle(num)}
              style={{
                ...cell,
                background:selected.includes(num) ? "#6a0dad" : "#ffffff",
                color:selected.includes(num) ? "#fff" : "#000",
                borderColor: drawnNumbers.includes(num) ? "green" : "#6a0dad"
              }}>
              {num}
            </div>
          ))
        )}
      </div>

      <button style={btn} onClick={()=>window.open(viewGameUrl,"_blank")}>VIEW GAME</button>
      <button style={btn} onClick={checkWin}>CHECK CARD</button>

    </div>
  );
}

/* STYLE */
const wrap={padding:20,border:"3px solid purple",borderRadius:10,width:350,margin:"auto",textAlign:"center"};
const header={display:"grid",gridTemplateColumns:"repeat(5,1fr)",fontSize:22,fontWeight:"bold",marginBottom:12};
const grid={display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:7};
const cell={border:"3px solid purple",padding:14,fontSize:20,cursor:"pointer",borderRadius:6,transition:"0.2s"};
const btn={marginTop:10,padding:"10px 18px",background:"purple",color:"#fff",borderRadius:8,fontWeight:"bold",cursor:"pointer"};
