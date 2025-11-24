import React, {useState, useEffect} from  'react';
import axios from 'axios';
import {Container, Table, Button} from 'react-bootstrap';
import UserModal from '../Modals/UseModal';

const API_URL = "https://6911d70152a60f10c81f7bf3.mockapi.io/students";

const ShowList = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalShow, setModalShow] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);

    const fetchUsers = async () => {
        try {
            const response = await axios.get(API_URL);
            setUsers(response.data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching users:", error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleDelete = async (id) => {
        if(window.confirm("Are you sure you want to delete this user?")){
            try {
                await axios.delete(`${API_URL}/${id}`);
                setUsers(users.filter(user => user.id !== id));
            } catch (error) {
                console.error("Error deleting user:", error);
            }
        }
    };

    const openAddModal = () => {
        setCurrentUser(null);
        setModalShow(true);
    };
    const openEditModal = (user) => {
        setCurrentUser(user);
        setModalShow(true);
    };
    const handleSave = async (user) => {
        try {
            if(currentUser){
                const response = await axios.put(`${API_URL}/${user.id}`, user);
                setUsers(users.map(u => u.id === currentUser.id ? response.data : u));
            } else {
                const response = await axios.post(API_URL, user);
                setUsers([...users, response.data]);
            }
            setModalShow(false);
        } catch (error) {
            console.error("Error saving user:", error);
        }
    };

    if(loading) return <div className="text-center mt-5">Loading...</div>;

    return (
        <Container className="mt-5">
            <h2 className="text-center mb-4">System of Menber manage</h2>

            <div className="text-end mb-3">
                <Button variant="success" onClick={openAddModal}>
                    Add User
                </Button>
            </div>

            <Table striped bordered hover responsive shadow-sm>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Country</th>
                        <th>Job</th>
                        <th>ID</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.name}</td>
                            <td>{user.phone}</td>
                            <td>{user.country}</td>
                            <td>{user.job}</td>
                            <td>{user.id}</td>
                            <td>
                                <Button
                                    variant="warning"
                                    size="sm"
                                    className="me-2"
                                    onClick={() => openEditModal(user)}
                                    >
                                    Edit
                                </Button>
                                <Button
                                    variant="danger"
                                    size="sm"
                                    className="me-2"
                                    onClick={() => handleDelete(user.id)}
                                    >
                                    Delete
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>

            <UserModal
                show={modalShow}
                onClose={() => setModalShow(false)}
                onSave={handleSave}
                user={currentUser}
            />
        </Container>
    );
};
export default ShowList;