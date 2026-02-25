import axios from "axios";
import { useState } from "react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function register(e) {
    e.preventDefault();
    await axios.post("/register", { name, email, password });
    alert("Registered!");
  }

  return (
    <form onSubmit={register} className="max-w-md mx-auto mt-10 flex flex-col gap-3">
      <input placeholder="name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="email" onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="password" onChange={(e) => setPassword(e.target.value)} />
      <button className="bg-primary text-white py-2 rounded-xl">Register</button>
    </form>
  );
}