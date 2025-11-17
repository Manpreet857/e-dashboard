
import React, { createContext, useEffect, useState } from 'react'
export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [Auth, setAuth] = useState(() => {
        return JSON.parse(localStorage.getItem('token')) || null
    })
    useEffect(() => {

        if (Auth) { localStorage.setItem("users", JSON.stringify(Auth)); }
        else localStorage.removeItem("users");
    }, [Auth]);

    return (
        <UserContext.Provider value={{ Auth, setAuth }}>
            {children}
        </UserContext.Provider>
    )
};


