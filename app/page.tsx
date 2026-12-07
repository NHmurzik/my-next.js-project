// import Hagg from "./Hagg";
// export default function Home() {
//   return (
//     <div>
//       <Hagg />
//     </div>
//   );
// }
//-----------------------------------------------------------------2
// "use client";
// import {useState} from "react";
// export default function Home() {
//     const [count, setCount] =
//     useState(0);
//     return(
//         <div>
//             <h1>Счётчик нажатий</h1>
//             <h2>Вы нажали {count} раз</h2>
//             <button onClick={()=> setCount(count + 1)}> 
//                 +1</button>
//             <button onClick={()=> setCount(count - 1)}> 
//                 -1</button>
//                 <button onClick={()=> setCount(count*2)}> 
//                 *2</button>
//                 <button onClick={()=> setCount(count /2)}> 
//                 /2</button>
//                 <button onClick={()=> setCount(0)}>
//                     Сбросить
//                 </button>
//         </div>
//     );
// }
// _______________________________________________________________________________________________________________3
"use client";

import { useState } from "react";

export default function Home() {
  const [name, setName] = useState("Эмир");
  const [newName, setNewName] = useState("");

  function changeName() {
    if (newName.trim() !== "") {
      setName(newName);
      setNewName("");
    }
  }

  return (
    <main>
      <h1>Моё имя: {name}</h1>

      <input
        type="text"
        placeholder="Введите новое имя"
        value={newName}
        onChange={(e) => setNewName(e.target.value)}
      />

      <button onClick={changeName}>
        Изменить имя
      </button>
    </main>
  );
}    