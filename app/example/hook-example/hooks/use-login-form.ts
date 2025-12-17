import { useState, ChangeEvent} from "react";

//a custom hook to manage login form state
//"use" prefix is mandatory to fix custom hooks

export const useLoginform=()=>{
    const [firstName, setFirstName]=useState('');
    const [lastName, setLastName]=useState('');
    const[email, setEmail]=useState('');
    const handleEmail = (e: ChangeEvent<HTMLInputElement>)=> {
        setEmail(e.target.value);
    }
    const handleSubmit=()=>{
        alert("Email: "+ email);
    }
    //hooks return object with states and handlers
    return {
        email, firstName, lastName, //can export states
        setFirstName, setLastName, //can export setters
        handleEmail, handleSubmit, //can export functions/handlers
    }
    //returned objects are optional
    //return onlu what is need to be exposed to the component

}
