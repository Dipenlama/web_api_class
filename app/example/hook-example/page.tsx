"use client";

import { ChangeEvent, useState } from "react";
import { useLoginform } from "./hooks/use-login-form";

export default function Page() {
    // const [firstName, setFirstName]=useState('');
    // const [lastName, setLastName]=useState('');
    // const[email, setEmail]=useState('');
    // const handleEmail = (e: ChangeEvent<HTMLInputElement>)=> {
    //     setEmail(e.target.value);
    // }
    // const form= useLoginform(); //1. single object from custom hook
    const {email, handleEmail, firstName, setFirstName, lastName, setLastName, handleSubmit}=useLoginform(); //2,. destructuring only needed states/ hadlers


    return (
        <div>
            <div>Form</div>
            <div>
                <label>Email:</label>
                <input type="text" value={email} onChange={handleEmail}/>
            </div>

            <div>
                <label>First Name:</label>
                <input type="text" value={firstName}
                onChange={(e)=> setFirstName(e.target.value)}/>
            </div>
            <div>
                <label>Last Name</label>
                 <input type="text" value={lastName}
                onChange={(e)=> setLastName(e.target.value)}/>
            </div>
            <button onClick={handleSubmit}>Submit</button>
        </div>
    );
}