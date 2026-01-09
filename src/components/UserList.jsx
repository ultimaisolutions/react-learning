import {useState, useEffect, useCallback} from 'react'
import SearchUsers from './SearchUsers'

function UserList(){

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [displayUsers, setDisplayedUsers] = useState([]);

    const url = "https://jsonplaceholder.typicode.com/users";



    useEffect(() => {
        async function fetchData(){
            try{
                const response = await fetch(url);
                const data = await response.json();
                setLoading(false);
                console.log(data);
                setUsers(data);
                setDisplayedUsers(data);
            }    
            catch(error)
            {
                console.log(error.message);
                setError(error.message);
                setLoading(false);
            }
        }
        
        fetchData();
    }, []) //Empty [] means fetch once when the component mounts


    const handleFilteredUsers = useCallback((filteredList) => {
        setDisplayedUsers(filteredList);
    }, []);

    return(
        <div className="userlist">
            <h3>
                User List
            </h3>
            <p className="userlist-status" style={{margin: '0'}}>Status: {loading ? "Loading" : "Done"}</p>
            {error === null ? <p style={{margin: '0'}}>Success</p> : <p style={{margin: '0'}}>Error: {error}</p>}
            <SearchUsers 
            userList={users}
            onFilter={handleFilteredUsers}
            ></SearchUsers>
            <ul>
                {displayUsers.map((user) => (
                    <li className="user-entry" style={{margin: '10px auto'}} key={user.id}>
                        <p style={{margin: '2px 0'}}>id: {user.id}</p>
                        <p style={{margin: '2px 0'}}>username: {user.username}</p>
                        <p style={{margin: '2px 0'}}>name: {user.name}</p>
                        <p style={{margin: '2px 0'}}>email: {user.email}</p>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default UserList;