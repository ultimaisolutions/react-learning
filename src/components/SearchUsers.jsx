import {useState, useEffect, useCallback} from 'react'
import UserList from './UserList'


function SearchUsers({userList, onFilter}){
    const [searchTerm, setSearchTerm] = useState('');


    useEffect(() => {
        
        if (searchTerm === ''){
            onFilter(userList);
            return;
        }
        
        const timer = setTimeout(() => {
            console.log('Running timeout after 500ms\nsearchTerm is: ', searchTerm);

            const filtered = userList.filter((user) => 
                user.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
            onFilter(filtered);


        }, 500);

        return () => {
            clearTimeout(timer);
            console.log('User typed again, existing');
        }
    }, [searchTerm, userList, onFilter])

    return(
        <div>
            <p style={{margin: '0'}}>Filter:</p>
            <input 
            placeholder="Filter"
            onChange={(e) => setSearchTerm(e.target.value)}
            value={searchTerm}
            ></input>
        </div>
    )
}

export default SearchUsers;