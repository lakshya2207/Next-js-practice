import { serverSideFunction } from "@/utils/server-utils";
const Server = () => {
  const text = serverSideFunction();
  return <div>Server {text}</div>;
};

export default Server;
