import React, {useState} from 'react'

function count3() {  
    const [numb,setNumb] = useState(0);


const IncrementClick = () => {
    setNumb(numb+1);
}

const decrementClick = () => {
    setNumb(numb-1)
}

return (
    <div>
        <p>count: {numb}</p>

        <button onClick={IncrementClick}>Increment</button>
        <button onClick={decrementClick}>Decrement</button>
    </div>
)
}

export default count3