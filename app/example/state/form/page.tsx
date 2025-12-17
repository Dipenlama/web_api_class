"use client"; // CSR UI

import { useState, useEffect, ChangeEvent, FormEvent } from "react";

export default function Page() {

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");


  useEffect(() => {
    if (age && Number(age) < 18) {
      alert("Age must be 18 or above");
    }
  }, [age]); 

  useEffect(() => {
    if (confirmPassword && password !== confirmPassword) {
      alert("Passwords do not match");
    }
  }, [password, confirmPassword]);


  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert(`Username: ${username}\nEmail: ${email}`);
  };

  return (
    <div className="p-4">

      <h2 className="text-lg font-bold mb-4">State Form Example</h2>

      <form onSubmit={handleSubmit}>

        <div>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setUsername(e.target.value)
            }
          />
        </div>

        <div>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setEmail(e.target.value)
            }
          />
        </div>

        <div>
          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setAge(e.target.value)
            }
          />
        </div>

        <div>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setPassword(e.target.value)
            }
          />
        </div>

        <div>
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setConfirmPassword(e.target.value)
            }
          />
        </div>

        <button
          type="submit"
          className="mt-3 p-1 bg-blue-500 text-white rounded"
        >
          Submit
        </button>

      </form>
    </div>
  );
}