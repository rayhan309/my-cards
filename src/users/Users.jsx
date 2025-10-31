import { useEffect, useState } from "react";
import User from "./User";

const Users = () => {

    const [users, setUsers] = useState([])
    // const [count, setCount] = useState(0)

    useEffect(() => {
        fetch('https://fake-json-api.mock.beeceptor.com/users')
        .then(res =>  res.json())
        .then(data => setUsers(data))
    }, [])

    
    return (
        <>
        <div className="border-2 border-amber-200 m-2.5 p-2.5">
            <h1 className='text-2xl font-semibold text-gray-700 text-center my-4'>hello mumma!</h1>
        <div className="grid grid-cols-3 gap-4">
            {
                users.map(user => <User key={user.id} user={user}></User>)
            }
            {/* <h3>count: {count}</h3>
            <button onClick={() => setCount(count + 1)}>upded count</button> */}
        </div>
        </div>
        </>
    );
};

export default Users;