import { useSelector } from "react-redux";
 function Display (){
    const alldata=useSelector((state)=>state.user);

    return (
        <>
            <h1>DATA</h1>
            {alldata.map((data,index)=>(
                <div key={index}>
                    <h3>Name: {data.name}</h3>
                    <p>Age: {data.age}</p>
                    <p>Email: {data.email}</p>
                </div>
            ))}

        
        </>
    )

}
export default Display;