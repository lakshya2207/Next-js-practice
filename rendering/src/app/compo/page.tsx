import Link from "next/link";

const Component = () => {
  return (
    <div className="h-screen w-screen flex flex-col">
      Component
      <Link href={"/compo/client"}>Client</Link>
      <Link href={"/compo/server"}>Server</Link>
    </div>
  );
};

export default Component;
