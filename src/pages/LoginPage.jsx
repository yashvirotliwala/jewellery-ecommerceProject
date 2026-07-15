import React, { useState } from 'react';
import { Container, Form, Button, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const LoginPage = ({ handleLogin }) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState({});
    const [authError, setAuthError] = useState('');

    const validate = () => {
        let tempErrors = {};
        if (!formData.email) tempErrors.email = "Email is required.";
        if (!formData.password) tempErrors.password = "Password is required.";
        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setAuthError('');
        if (validate()) {
            const storedUser = JSON.parse(localStorage.getItem('user'));
            if (storedUser && storedUser.email === formData.email) {
                handleLogin(); // This updates the state to show "Logout"
                
                // FIX: Push to home page instead of using navigate to prevent blank glitch
                navigate('/'); 
            } else {
                setAuthError("Invalid credentials. Please sign up first.");
            }
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <Container className="py-5" style={{ maxWidth: '450px' }}>
            <h2 className="text-center brand-font mb-4">Welcome Back</h2>
            {authError && <Alert variant="danger">{authError}</Alert>}
            
            <Form onSubmit={handleSubmit} noValidate>
                <Form.Group className="mb-3">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} isInvalid={!!errors.email} className="search-input" />
                    <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-4">
                    <Form.Label>Password</Form.Label>
                    <Form.Control type="password" name="password" value={formData.password} onChange={handleChange} isInvalid={!!errors.password} className="search-input" />
                    <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
                </Form.Group>

                <Button type="submit" className="btn-gold w-100 py-2">
                    LOGIN
                </Button>
            </Form>
        </Container>
    );
};

export default LoginPage;