import { useSelector } from "react-redux";
 function Display (){
    const alldata=useSelector((state)=>state.user);
    const data2=useSelector((state)=>state.Count)
    
    return (
        <>
            <h1>DATA</h1>
            {/* {alldata.map((data,index)=>(
                <div key={index}>
                    <h3>Name: {data.name}</h3>
                    <p>Age: {data.age}</p>
                    <p>Email: {data.email}</p>
                </div>
            ))} */}
            <h1>COUNT:{data2}</h1>

        
        </>
    )

}
export default Display;