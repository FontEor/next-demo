"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
const checkLogin = async () => {
  const res = await fetch("/api/login", {
    method: "GET",
  });
  return res.status === 200;
};
export default function Dashboard() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const verifyLogin = async () => {
      const isLoggedIn = await checkLogin();
      if (!isLoggedIn) {
        router.push("/"); // 未登录时重定向到首页（登录页面）
      } else {
        setIsLoading(false);
      }
    };
    verifyLogin();
  }, [router]);

  if (isLoading) {
    return <div>正在检查登录状态...</div>; // 显示加载状态
  }
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-black dark:text-white">
            Dashboard
          </h1>
          <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
            Welcome back! Here&apos;s your overview.
          </p>
        </div>
        <div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Users", value: "1,234", change: "+12%" },
            { label: "Revenue", value: "$45,231", change: "+8%" },
            { label: "Active Sessions", value: "432", change: "+20%" },
            { label: "Conversion Rate", value: "3.2%", change: "+2.1%" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                {stat.label}
              </p>
              <p className="mt-2 text-3xl font-semibold text-black dark:text-white">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-green-600 dark:text-green-400">
                {stat.change} from last month
              </p>
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
          <h2 className="text-xl font-semibold text-black dark:text-white">
            Quick Actions
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <button className="inline-flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200">
              Create Report
            </button>
            <Link
              href="/dashboard/settings"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-4 py-2 text-black hover:bg-zinc-50 dark:border-zinc-800 dark:text-white dark:hover:bg-zinc-900"
            >
              Go to Settings
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
