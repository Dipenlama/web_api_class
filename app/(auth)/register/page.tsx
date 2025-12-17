import RegisterForm from "../_components/register_form";
import Link from "next/link";

export default function RegisterPage() {
    return (
        
        <div>
            <RegisterForm/>
<Link 
            className="bg-blue-500 text-white-px-4 py-2 rounded"
            href='/register'>Register</Link>            
        </div>
    );
}