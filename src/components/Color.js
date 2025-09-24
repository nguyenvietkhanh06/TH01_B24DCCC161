import React, { useState } from 'react'

function Color({color}) {
  return (
    <div style={{
        width: 150,
        height: 150,
        backgroundColor: color,
        marginTop: 10,
        marginLeft: 1,
        border: "0.5px solid black"
    }
    }>
    </div>
  );
}
function ColorPick(){
    const[color, setColor] = useState("white");

return (
    <div>
      <button onClick={() => setColor("red")}>Đỏ</button>
      <button onClick={() => setColor("green")}>Xanh</button>
      <button onClick={() => setColor("yellow")}>Vàng</button>
      <Color color={color} />
    </div>
  );
}
export default ColorPick;
