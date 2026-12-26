import React, { useState} from 'react'


const Counter = () => {
//  javaScript code write only 
console.log("Counter Rendering....");

let [count, setCount] = useState(0);

  return (
    <div>
{/* only ui code write */}

    <h1>This is count {count}</h1>
    <button className='bg-gray-400' 
    onClick={() => {setCount (count + 1);
    }}>Incriment</button>

    </div>
  )
}

export default Counter