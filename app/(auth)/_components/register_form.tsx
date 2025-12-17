export default function RegisterForm() {
    return (
        <div>
             <div className="mx-auto mx-w-md p-4 border rounded">
            Register Header 
            <div>
                <label>Email </label>
                <input type="email"/>

            </div>
            <div>
                <label>Password</label>
                <input type = "password"/>
            </div>

            <div>
                <label>Confirm Password</label>
                <input type = "password"/>
            </div>
        </div>
        </div>
    );
}