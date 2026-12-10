import {increrment,decrement,reset } from "../redux/counterSlice"

import { useSelector,useDispatch } from "react-redux"




export default function Counter(){
    
    const count=useSelector((state)=> state.Count)
    const dispatch =useDispatch()

    return(
        <>
            <h1>Counter App</h1>
            <div>
                <h2>{count}</h2>
                <button onClick={()=>dispatch(increrment())}>INCREMENT</button>
                <button onClick={()=>dispatch(decrement())}>DECREMENT</button>
                
                <button onClick={()=>dispatch(reset())}>RESET</button>
            </div>
        </>
    )
}