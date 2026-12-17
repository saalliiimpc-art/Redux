import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

function Users() {

    const [page, setPage] = useState(1);

    const { data, isLoading } = useQuery({
        queryKey: ["users", page],

        queryFn: async () => {
            const res = await fetch(
                `http://localhost:3000/users?_page=${page}&_per_page=3`
            );

            return res.json();
        }
    });

    if (isLoading) return <h2>Loading...</h2>;

    return (
        <>
            {data.data.map((user) => (
                <h3 key={user.id}>{user.name}</h3>
            ))}

            <button
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
            >
                Previous
            </button>

            <button onClick={() => setPage(page + 1)}>
                Next
            </button>
        </>
    );
}

export default Users;