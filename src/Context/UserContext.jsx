import { createContext, useEffect, useState } from "react";
import api from "../services/api";

export let UserContext = createContext();
export function UserContextProvider(Props) {
    let [user, setUser] = useState(null)
    async function getUserData() {
        try {
            let { data } = await api.get('/users/profile-data')
            if (data?.success || data?.message === 'success') {
                setUser(data?.data?.user || data?.user)
            }
        } catch (err) {
            console.error('Failed to fetch profile data:', err?.response?.data || err.message)
        }
    }
    useEffect(() => {
        if (localStorage.getItem('token')) {
            getUserData()
        }
    }, [])
    return <UserContext.Provider value={{ user, setUser, getUserData }}>
        {Props.children}
    </UserContext.Provider>
}