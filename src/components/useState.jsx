import { useDebugValue, useEffect, useState } from "react"

export default function State(){

    const [count, setCount] = useState(0)
    useEffect(() => {
        console.log(count)
    },[count])
    return <>
        <h1>{count}</h1><br />
        <button onClick={() => setCount(count + 1)}>Increase</button>
        <button onClick={() => setCount(count - 1)}>Decrease</button>
        <button onClick={() => setCount(count * 0)}>Reset</button>
    </>
}