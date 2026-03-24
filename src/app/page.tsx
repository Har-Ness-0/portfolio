"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { DESTRUCTION } from "dns";
import { useState } from "react";

export default function Home() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

 const onSubmit = async () => {
  const res = await authClient.signUp.email({
    email,
    password,
    name,
  });

  console.log("FULL RESPONSE:", res);

  if (res.error) {
    console.log("ERROR:", res.error);
    alert(res.error.message);
    return;
  }

  alert("Success!");
};

  return (
    <div>
      <Input
        type="text"
        placeholder="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Input
        type="email"
        placeholder="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Input
        type="password"
        placeholder="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <Button onClick={onSubmit}>Create Now</Button>
    </div>
  );
}
