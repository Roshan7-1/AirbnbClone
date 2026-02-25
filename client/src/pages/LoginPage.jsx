import { useState } from "react";
import axios from "axios";
import { useUser } from "../providers/UserProvider";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { setUser } = useUser();
  const navigate = useNavigate();

  async function login(e) {
    e.preventDefault();
    const { data } = await axios.post("/login", { email, password });
    setUser(data);
    navigate("/");
  }

  return (
    <form onSubmit={login} className="max-w-md mx-auto mt-10 flex flex-col gap-3">
      <input placeholder="email" onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="password" onChange={(e) => setPassword(e.target.value)} />
      <button className="bg-primary text-white py-2 rounded-xl">Login</button>
    </form>
  );
}