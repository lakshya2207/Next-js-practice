import React from "react";

type User = {
  id: number;
  name: string;
  email: string;
  username: string;
};

async function fetchUsers(): Promise<User[]> {
  await new Promise((resolve) =>
    setTimeout(() => {
      resolve(undefined);
    }, 500)
  );
//   throw new Error("Server error")
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!res.ok) throw new Error("Failed to fetch users");
  return res.json();
}

export default async function UsersPage() {
  const users = await fetchUsers();

  return (
    <main>
      <h1>Users</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong> ({user.username}) - {user.email}
          </li>
        ))}
      </ul>
    </main>
  );
}
