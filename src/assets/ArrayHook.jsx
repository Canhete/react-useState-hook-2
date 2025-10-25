import React from "react";
import { useState } from "react";

function ArrayHook(){
    
    const [items, setItems] = useState([]);

    const addItem = () => {
        setItems([ ...items, {
            id: items.length,
            value: Math.floor(Math.random() * 10) + 1
        }])
    }

    const resetItems = () => {
        setItems([])
    }

    return(
        <div>
            <button onClick={addItem}>Add a number</button>
            <button onClick={resetItems}>Reset</button>
            <div>
                <ul>
                {
                    items.map((item) => (
                    <li key={item.id}>{item.value}</li>
                ))}
                </ul>
            </div>
        </div>
    );
}

export default ArrayHook