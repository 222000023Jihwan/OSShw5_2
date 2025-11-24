import React, {useState, useEffect} from 'react';
import {Modal, Button, Form} from 'react-bootstrap';

const UserModal = ({show, onClose, onSave, user}) => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        country:'',
        job: '',
        id: ''
    });

    useEffect(() => {
        if(user){
            setFormData(user);
        }else{
            setFormData({name: '', phone: '', country: '', job: '', id: ''});
        }
    }, [user, show]);

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData({...formData, [name]: value});
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
        onClose();
    };

    return (
        <Modal show={show} onHide={onClose}>
            <Modal.Header closeButton>
                <Modal.Title>{user ? 'Edit User' : 'Add User'}</Modal.Title>
            </Modal.Header>
            
            <Modal.Body>
                <Form>
                    <Form.Group controlId="formName">
                        <Form.Label>Name</Form.Label>
                        <Form.Control
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder = "Enter name"
                        />
                    </Form.Group>

                    <Form.Group controlId="formPhone">
                        <Form.Label>Phone</Form.Label>
                        <Form.Control
                            type="text"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="010-1234-5678"
                        />
                    </Form.Group>


                    <Form.Group controlId="formCountry">
                        <Form.Label>Country</Form.Label>
                        <Form.Control
                            type="text"
                            name="country"
                            value={formData.country}
                            onChange={handleChange}
                            placeholder="Enter country"
                        />
                    </Form.Group>
                    
                    <Form.Group controlId="formJob">
                        <Form.Label>Job</Form.Label>
                        <Form.Control
                            type="text"
                            name="job"
                            value={formData.job}
                            onChange={handleChange}
                            placeholder="Enter job"
                        />
                    </Form.Group>

                    <Form.Group controlId="formid">
                        <Form.Label>id</Form.Label>
                        <Form.Control
                            type="text"
                            name="id"
                            value={formData.id}
                            onChange={handleChange}
                            placeholder="Enter id"
                        />
                    </Form.Group>

                    <Button variant="primary" type="submit" onClick={handleSubmit}>
                        Save
                    </Button>
                </Form>
            </Modal.Body>
        </Modal>
    );
};
export default UserModal;
