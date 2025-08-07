import Link from "next/link";
import React from "react";
// 動態路由這邊還用不到，但先保留，觀念建立階段
const page = () => {
  return (
    <div>
      <h1>users</h1>
      <ul className="mt-10">
        <li>
          <Link href="/dashboard/users/1">User 1</Link>
        </li>
        <li>
          <Link href="/dashboard/users/2">User 2</Link>
        </li>
        <li>
          <Link href="/dashboard/users/3">User 3</Link>     
        </li>
      </ul>
    </div>
  );
};

export default page;
