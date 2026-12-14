import { useState } from "react";

import { useDispatch,useSelector } from "react-redux";
import { RegUser } from "../redux/RegisterSlice";

function Reg(){
    const [name,setName]=useState("")
    const [email,setEmail]=useState("")
    const [age,setAge]=useState("")
    const [phone,setPhone]=useState("")
    const [password,setPassword]=useState("")

   
    const dispatch=useDispatch()

    const {loading, error,users} =useSelector(
        (state)=>state.Register
    )

    async function handle(){
            if(name.trim()===""){
                alert ("Enter Your Name")
            }else if(email.trim()===""){
                alert("Enter Your Email")
            }else if(age.trim()===""){
                alert("Enter Your Age")
            }else if(phone.trim()===""){
                alert("Enter Your Phone")
            }else if(password.trim()===""){
                alert("Enter Your Password")
            }else{
                const NewUser={
                    name:name,
                    email:email,
                    age:age,
                    phone:phone,
                    password:password
                }
                try{
                    await dispatch(RegUser(NewUser)).unwrap();
                    
                    alert("Completed");
                }catch(error){
                    alert("Registration Failed")
                }

                    
                
                
                setName("")
                setEmail("")
                setAge("")
                setPhone("")
                setPassword("")
    
            }
        }
    return (
        <>
            <div>
                <input 
                    type="text"
                    placeholder="Enter Your name"
                    value={name}
                    onChange={(e)=>setName(e.target.value)}
                />
                <input 
                    type="text"
                    placeholder="Enter Your email"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                />
                <input 
                    type="number"
                    placeholder="Enter Your age"
                    value={age}
                    onChange={(e)=>setAge(e.target.value)}
                />
                <input 
                    type="text"
                    placeholder="Enter Your phone"
                    value={phone}
                    onChange={(e)=>setPhone(e.target.value)}
                />
                <input 
                    type="password"
                    placeholder="Enter Your password "
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                />
                <button
                    onClick={handle} 
                    disabled={loading}>{loading ? "Please Wait..." : "REGISTER"}
                </button>


                {loading && <h2>Registring...</h2>}
                {error && <h2>{error}</h2>}
                  
            </div>

        
        </>
    )
}
export default Reg