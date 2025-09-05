// app/[id]/page.tsx

import React from "react";

type Post = {
  id: number;
  title: string;
  body: string;
  userId: number;
};

type Album = {
  userId: number;
  id: number;
  title: string;
};

// Fetch only posts for a specific user
async function fetchPosts(userId: number): Promise<Post[]> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
  if (!res.ok) throw new Error("Failed to fetch posts");
  return res.json();
}

// Fetch only albums for a specific user
async function fetchAlbums(userId: number): Promise<Album[]> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/albums?userId=${userId}`);
  if (!res.ok) throw new Error("Failed to fetch albums");
  return res.json();
}

export default async function Page({ params }: { params: { id: string } }) {
  const userId = parseInt(params.id);

  // Fetch both in parallel using query params
  const [posts, albums] = await Promise.all([
    fetchPosts(userId),
    fetchAlbums(userId),
  ]);

  return (
    <main className="min-h-screen bg-gray-100 p-8 text-black">
      <h1 className="text-4xl font-bold mb-6">User {userId} Dashboard</h1>
      <div className="flex justify-around gap-6 flex-wrap">
        <section className="w-full md:w-5/12">
          <h2 className="text-2xl font-semibold mb-4">Posts</h2>
          <ul className="space-y-4">
            {posts.length === 0 ? (
              <p className="text-gray-500">No posts found for this user.</p>
            ) : (
              posts.map((post) => (
                <li key={post.id} className="bg-white p-4 rounded shadow">
                  <h3 className="text-lg font-bold">{post.title}</h3>
                  <p>{post.body}</p>
                </li>
              ))
            )}
          </ul>
        </section>

        <section className="w-full md:w-5/12">
          <h2 className="text-2xl font-semibold mb-4">Albums</h2>
          <ul className="space-y-2">
            {albums.length === 0 ? (
              <p className="text-gray-500">No albums found for this user.</p>
            ) : (
              albums.map((album) => (
                <li key={album.id} className="bg-white p-3 rounded shadow">
                  {album.title}
                </li>
              ))
            )}
          </ul>
        </section>
      </div>
    </main>
  );
}
