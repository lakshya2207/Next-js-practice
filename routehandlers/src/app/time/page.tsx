import Link from "next/link";

const TimePage = () => {
  return (
    <div>
      <h1>Time Page</h1>
      <ul>
        <li>
          <Link href="/time/dtime">Go to DTime</Link>
        </li>
        <li>
          <Link href="/time/stime">Go to STime</Link>
        </li>
      </ul>
    </div>
  );
};

export default TimePage;
