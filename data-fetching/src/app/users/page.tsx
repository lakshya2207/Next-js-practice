import Link from "next/link"

function Users() {
  return (
    <div>Users
        <Link href={'/users/client'}>Client</Link>
        <Link href={'/users/server'}>Server</Link>
    </div>
  )
}

export default Users