"use client";
import {useState} from "react";
export default function Home() {
    const [count, setCount] =
    useState(0);
    return(
        <div>
            <h1>Счётчик нажатий</h1>
            <h2>Вы нажали {count} раз</h2>
            <button onClick={()=> setCount(count + 1)}> 
                +1</button>
            <button onClick={()=> setCount(count - 1)}> 
                -1</button>
                <button onClick={()=> setCount(count*2)}> 
                *2</button>
                <button onClick={()=> setCount(count /2)}> 
                /2</button>
                <button onClick={()=> setCount(0)}>
                    Сбросить
                </button>
        </div>
    );
}
