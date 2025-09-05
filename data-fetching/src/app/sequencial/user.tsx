type Author = {
  id: number;
  name: string;
};

export default async function User({ id }: { id: number }) {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`
  );
  const author: Author = await response.json();
  return <b>{author.name}</b>;
}
