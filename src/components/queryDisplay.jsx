import { useQuery } from "@tanstack/react-query"
 

export default function DisplayData(){
    const{data,isLoading,isError}=useQuery({
        queryKey:["users"],
        queryFn: async ()=>{
            const res= await fetch("http://localhost:3000/users")
            if(!res.ok){
                throw new Error("failed fetch")
            }
            return res.json();
        }
    })

    if(isLoading){
        return <h1>loading................</h1>
    }
    if(isError){
        return <h1>failed</h1>
    }
    return(
        <>
            <h1>Users Deteals</h1>
            {data.map((user)=>(
                <div key={user.id}>
                    <h2>{user.name}</h2>
                    <h3>{user.email}</h3>
                    <h3>{user.age}</h3>
                    <h3>{user.phone}</h3>
                    
                </div>
            ))}
        
        
        </>
    )

    
}