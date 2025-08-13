import axios from "axios";
import { createContext, useEffect, useState } from "react";

export let UserContext = createContext();
export function UserContextProvider(Props) {
    let [user, setUser] = useState(null)
    async function getUserData() {
        let { data } = await axios.get('https://linked-posts.routemisr.com/users/profile-data', {
            headers: {
                token: localStorage.getItem('token')
            }
        })
        if (data.message == 'success') {
            setUser(data.user)
        }
    }
    useEffect(()=>{
        if (localStorage.getItem('token')){
            getUserData()
        }
    },[])
    return <UserContext.Provider value={{ user, setUser, getUserData }}>
        {Props.children}
    </UserContext.Provider>
}