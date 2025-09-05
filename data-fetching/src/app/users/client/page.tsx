"use client"
import React, { useEffect, useState } from "react";

type User = {
    id: number;
    name: string;
    email: string;
    username: string;
};

const UsersPage: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => res.json())
            .then((data) => {
                setUsers(data);
                setLoading(false);
            });
    }, []);

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <h1>Users</h1>
            <ul>
                {users.map((user) => (
                    <li key={user.id}>
                        <strong>{user.name}</strong> ({user.username}) - {user.email}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default UsersPage;