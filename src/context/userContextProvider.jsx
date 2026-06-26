import React, { useState } from "react";
import UserContext from "./userContext";


const UserContetxProvider = ({children}) =>{
      
    const [user , setUser] = useState('')

    return(
        <UserContext.Provider value={{user , setUser}}>
        {children} 
        </UserContext.Provider>
    )

}


export default UserContetxProvider;