import React from 'react';
import { Navbar, Nav, Container, Offcanvas, Badge } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

const CustomNavbar = ({ isLoggedIn, handleLogout, cart, setShowCart }) => {
    const navigate = useNavigate();

    const onLogout = () => {
        handleLogout();
        navigate('/');
    };

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <Navbar expand="lg" className="navbar-custom sticky-top" variant="dark">
            <Container>
                <Navbar.Brand as={Link} to="/" className="brand-font fs-4">
                    LUXE <span style={{ color: '#b76e79' }}>JEWELS</span>
                </Navbar.Brand>
                <Navbar.Toggle aria-controls={`offcanvasNavbar-expand-lg`} />
                <Navbar.Offcanvas
                    id={`offcanvasNavbar-expand-lg`}
                    aria-labelledby={`offcanvasNavbarLabel-expand-lg`}
                    placement="end"
                    className="bg-dark text-white"
                >
                    <Offcanvas.Header closeButton closeVariant="white">
                        <Offcanvas.Title id={`offcanvasNavbarLabel-expand-lg`} className="brand-font text-white">
                            LUXE <span style={{ color: '#b76e79' }}>JEWELS</span>
                        </Offcanvas.Title>
                    </Offcanvas.Header>
                    <Offcanvas.Body>
                        <Nav className="justify-content-end flex-grow-1 pe-3 align-items-lg-center">
                            <Nav.Link as={Link} to="/">Home</Nav.Link>
                            <Nav.Link as={Link} to="/about">About</Nav.Link>
                            <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
                            
                            {/* CART ICON */}
                            <div 
                                className="nav-link d-lg-inline-block d-none" 
                                style={{ cursor: 'pointer', position: 'relative' }} 
                                onClick={() => setShowCart(true)}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-bag" viewBox="0 0 16 16">
                                    <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5z"/>
                                </svg>
                                {totalItems > 0 && (
                                    <Badge pill bg="danger" style={{ position: 'absolute', top: '-5px', right: '-10px', fontSize: '0.6rem' }}>
                                        {totalItems}
                                    </Badge>
                                )}
                            </div>

                            {!isLoggedIn ? (
                                <>
                                    <Nav.Link as={Link} to="/signup" className="ms-lg-2">Sign Up</Nav.Link>
                                    <Nav.Link as={Link} to="/login">Login</Nav.Link>
                                </>
                            ) : (
                                <Nav.Link onClick={onLogout} style={{ color: '#b76e79', cursor: 'pointer' }} className="ms-lg-2">
                                    Logout
                                </Nav.Link>
                            )}
                        </Nav>
                    </Offcanvas.Body>
                </Navbar.Offcanvas>
            </Container>
        </Navbar>
    );
};

export default CustomNavbar;