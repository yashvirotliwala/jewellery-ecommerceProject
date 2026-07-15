import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';

const SignupPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState(false);

    const validate = () => {
        let tempErrors = {};
        if (!formData.name) tempErrors.name = "Name is required.";
        if (!formData.email) tempErrors.email = "Email is required.";
        else if (!/\S+@\S+\.\S+/.test(formData.email)) tempErrors.email = "Email format is invalid.";
        if (!formData.password) tempErrors.password = "Password is required.";
        else if (formData.password.length < 6) tempErrors.password = "Password must be at least 6 characters.";
        if (formData.password !== formData.confirmPassword) tempErrors.confirmPassword = "Passwords do not match.";
        
        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            localStorage.setItem('user', JSON.stringify({ name: formData.name, email: formData.email }));
            setSuccess(true);
            // CHANGED: Redirects to Home Page ('/') instead of Login
            setTimeout(() => navigate('/'), 1500); 
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <Container className="py-5" style={{ maxWidth: '500px' }}>
            <h2 className="text-center brand-font mb-4">Create Account</h2>
            {success && <Alert variant="success">Signup Successful! Redirecting to Home...</Alert>}
            
            <Form onSubmit={handleSubmit} noValidate>
                <Form.Group className="mb-3">
                    <Form.Label>Full Name</Form.Label>
                    <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} isInvalid={!!errors.name} placeholder="Enter your name" />
                    <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} isInvalid={!!errors.email} placeholder="Enter email" />
                    <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Password</Form.Label>
                    <Form.Control type="password" name="password" value={formData.password} onChange={handleChange} isInvalid={!!errors.password} placeholder="Password" />
                    <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-4">
                    <Form.Label>Confirm Password</Form.Label>
                    <Form.Control type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} isInvalid={!!errors.confirmPassword} placeholder="Confirm Password" />
                    <Form.Control.Feedback type="invalid">{errors.confirmPassword}</Form.Control.Feedback>
                </Form.Group>

                <Button type="submit" className="btn-gold w-100 py-2 mb-3">
                    REGISTER
                </Button>

                <div className="text-center">
                    Already have an account?{' '}
                    <Button as={Link} to="/login" variant="outline-dark" size="sm" className="ms-2 px-4 rounded-0">
                        LOGIN
                    </Button>
                </div>
            </Form>
        </Container>
    );
};

export default SignupPage;