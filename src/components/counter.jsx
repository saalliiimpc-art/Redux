import {increrment,decrement,reset } from "../redux/counterSlice"

import { useSelector,useDispatch } from "react-redux"




export default function Counter(){
    
    const count=useSelector((state)=> state.Count)
    const dispatch =useDispatch()

    function Inc(){
        if(count===20){
            dispatch(reset())
        }else{
            dispatch(increrment())
        }
    }

  
    return(
        <>
            {/* <h1>Counter App</h1> */}
            <div>
                {/* <h2>{count}</h2> */}
                <button onClick={Inc}>INCREMENT</button>
                <button onClick={()=>dispatch(decrement())} disabled={count===0}>DECREMENT</button>
                
                <button onClick={()=>dispatch(reset())} disabled={count===0}>RESET</button>
            </div>
        </>
    )
}