import React, { useState, useMemo } from 'react';
import { Container, Row, Col, Card, Form, InputGroup, Badge, Button } from 'react-bootstrap';
import products from '../data/products.js';

const Dashboard = () => {
    const [sortOption, setSortOption] = useState('default');
    const [searchQuery, setSearchQuery] = useState('');
    const [cart, setCart] = useState([]);

    const processedProducts = useMemo(() => {
        let filtered = products.filter(p => 
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.category.toLowerCase().includes(searchQuery.toLowerCase())
        );

        if (sortOption === 'price-low') filtered.sort((a, b) => a.price - b.price);
        if (sortOption === 'price-high') filtered.sort((a, b) => b.price - a.price);
        if (sortOption === 'rating') filtered.sort((a, b) => b.rating - a.rating);
        if (sortOption === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));

        return filtered;
    }, [sortOption, searchQuery]);

    const handleAddToCart = (product) => {
        setCart([...cart, product]);
        alert(`${product.name} added to cart!`);
    };

    return (
        <Container fluid className="py-4 px-4">
            <Row className="mb-4 align-items-center">
                <Col md={4}>
                    <h2 className="mb-0">Our Collection</h2>
                </Col>
                <Col md={4}>
                    <InputGroup>
                        <Form.Control
                            placeholder="Search jewelry..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </InputGroup>
                </Col>
                <Col md={4} className="d-flex justify-content-md-end align-items-center gap-3">
                    <Button variant="outline-dark position-relative" size="sm">
                        🛒 Cart
                        <Badge bg="danger" pill style={{ position: 'absolute', top: '-5px', right: '-5px' }}>
                            {cart.length}
                        </Badge>
                    </Button>
                    <Form.Select 
                        style={{ width: 'auto' }} 
                        value={sortOption} 
                        onChange={(e) => setSortOption(e.target.value)}
                    >
                        <option value="default">Sort By</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                        <option value="rating">Avg. Rating</option>
                        <option value="name">Name: A-Z</option>
                    </Form.Select>
                </Col>
            </Row>

            <Row>
                {processedProducts.length > 0 ? (
                    processedProducts.map(product => (
                        <Col lg={3} md={4} sm={6} className="mb-4" key={product.id}>
                            <Card className="product-card h-100">
                                <Card.Img variant="top" src={product.image} />
                                <Card.Body className="d-flex flex-column">
                                    <div className="mb-2">
                                        <Badge bg="light" text="dark" className="me-2 border">{product.material}</Badge>
                                        <Badge bg="light" text="dark" className="border">{product.category}</Badge>
                                    </div>
                                    <Card.Title className="fs-6 fw-bold">{product.name}</Card.Title>
                                    <div className="mt-auto d-flex justify-content-between align-items-center">
                                        <h5 className="mb-0 text-success">₹{product.price}</h5>
                                        <span className="text-muted small">⭐ {product.rating}</span>
                                    </div>
                                    <Button 
                                        className="btn-gold mt-3 w-100" 
                                        size="sm"
                                        onClick={() => handleAddToCart(product)}
                                    >
                                        Add to Cart
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))
                ) : (
                    <Col className="text-center py-5">
                        <h4 className="text-muted">No jewelry found matching your search.</h4>
                    </Col>
                )}
            </Row>
        </Container>
    );
};

export default Dashboard;