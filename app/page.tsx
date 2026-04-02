"use client";
import { useState } from "react";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { useRouter } from "next/navigation";
export default function Home() {
  const route = useRouter();
  const [admin, setAdmin] = useState("");
  const [password, setPassword] = useState("");
  const handleLogin = async () => {
    const res = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: admin,
        password: password,
      }),
    });
    const status = res.status;
    if (status === 200) {
      route.push("/dashboard");
    } else {
      // 登录失败，显示错误
      alert("登录失败");
    }
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        用户名:{" "}
        <Input
          placeholder="请输入用户名"
          value={admin}
          onChange={(e) => setAdmin(e.target.value)}
        />
        密码:{" "}
        <Input
          placeholder="请输入密码"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button variant="outline" size="lg" onClick={handleLogin}>
          登录
        </Button>
      </main>
    </div>
  );
}
