import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';

export default function Home() {

    const [users, setUsers] = useState([]);

    const { userId } = useParams()

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = async () => {
        const result = await axios.get("http://localhost:8080/users");
        setUsers(result.data);
    };

    const deleteUser = async (userId) => {
        await axios.delete(`http://localhost:8080/users/${userId}`)
        loadUsers()
    }

    return (
        <div className='container'>
            <div className='py-4'>
                <table className=" table border shadow">
                    <thead>
                        <tr>
                            <th scope="col">#</th>
                            <th scope="col">First Name</th>
                            <th scope="col">Last Name</th>
                            <th scope="col">Email</th>
                            <th scope="col">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user, index) => (
                            // Explicitly return JSX inside the map
                            <tr key={index}>
                                <th scope="row">{index + 1}</th>
                                <td>{user.firstName}</td>
                                <td>{user.lastName}</td>
                                <td>{user.email}</td>
                                <td>
                                    <Link className='btn btn-primary mx-2' to={`/viewUser/${user.userId}`}>View</Link>

                                    <Link className='btn btn-outline-primary mx-2'
                                        to={`/editUser/${user.userId}`}
                                    >Edit</Link>
                                    <button className='btn btn-danger mx-2'
                                        onClick={() => deleteUser(user.userId)}
                                    >Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}