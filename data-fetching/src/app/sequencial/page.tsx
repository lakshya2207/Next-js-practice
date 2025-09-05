// app/page.tsx or app/posts/page.tsx (Next.js App Router)
import React from "react";
import User from "./user";

type Post = {
  id: number;
  title: string;
  body: string;
  userId: number;
};

async function fetchPosts(): Promise<Post[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  if (!res.ok) throw new Error("Failed to fetch posts");
  return res.json();
}

export default async function Page() {
  const posts = await fetchPosts();

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-10 text-gray-800">
          Blog Posts
        </h1>
        <ul className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
          {posts.map((post) => (
            <li
              key={post.id}
              className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <h2 className="text-xl font-semibold mb-2 text-blue-600">
                {post.title}
              </h2>
              <p className="text-gray-700">{post.body}</p>
              <p className="text-gray-700">
                Written by : <User id={post.userId} />{" "}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
