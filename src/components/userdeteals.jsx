import { useState } from "react";
import { adduser } from "../redux/userSlice";

import { useDispatch } from "react-redux";

function UserDeteals(){
    const[name,setName]=useState("")
    const[age,setAge]=useState("")
    const[email,setEmail]=useState("")


    const dispatch=useDispatch()


    function handle(){
        if(name.trim()===""){
            alert ("Enter Your Name")
        }else if(age.trim()===""){
            alert("Enter Your Age")
        }else if(email.trim()===""){
            alert ("Enter Your Email")
        }else{
            dispatch(adduser({
                name:name,
                age:age,
                email:email
            }))
            setAge("")
            setEmail("")
            setName("")


        }
    }
    return (
        <>
            <div>
                <input
                    type="text"
                    placeholder="Enter Your Name"
                    value={name}
                    onChange={(e)=>setName(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Enter Your Age"
                    value={age}
                    onChange={(e)=>setAge(e.target.value)}
                />
                <input
                    type="Email"
                    placeholder="Enter Your Email"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                />
                <button onClick={handle}>ADD USER</button>
            </div>
        
        
        </>
    )
}
export default UserDeteals;