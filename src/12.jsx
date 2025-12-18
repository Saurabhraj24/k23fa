import React, { useContext, useState } from "react";

const snameContext=React.createContext();
const marksContext=React.createContext();

const ProviderComponent=()=>{
    const[sname,setsname]=useState("Harsh")
    const[marks,setmarks]=useState(80);
    return(
        <div>
            <snameContext.Provider value={sname}>
                <marksContext.Provider value={marks}>
                    <ComponentX/>
                </marksContext.Provider>
            </snameContext.Provider>
        </div>
    )
}

const ComponentX=()=>{
    return(
        <div>
            <ComponentY/>
        </div>
    )
}
const ComponentY=()=>{
    const sname=useContext(snameContext)
    const marks=useContext(marksContext)
    return(
        <div>
            <h2>
                this is Component Y
            </h2>
            <p>
                The name of student is :{sname} and marks are :{marks}
            </p>
        </div>
    )
}
export default ProviderComponent