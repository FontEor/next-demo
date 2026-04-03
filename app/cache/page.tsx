import fs from "node:fs";

interface Person {
  id: number;
  name: string;
  age: number;
}

export default async function Home() {
  const data = fs.readFileSync("data.json", "utf-8"); //本地文件读取
  const json = JSON.parse(data);
  const names = json.list.map((item: Person) => item.name).join(","); //纯计算
  console.log(json);
  console.log(names);
  return (
    <div>
      <h1>Home</h1>
      <ul>
        {json.list.map((item: Person) => (
          <li key={item.id}>
            {item.name} - {item.age}
          </li>
        ))}
      </ul>
    </div>
  );
}
