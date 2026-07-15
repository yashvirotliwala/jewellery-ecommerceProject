import React, { useState, useMemo } from 'react';
import { Container, Row, Col, Card, Button, Form, Pagination } from 'react-bootstrap';
import products from '../data/productGenerator';

const HomePage = ({ addToCart }) => { // <-- MAKE SURE addToCart IS HERE
    const [sortOption, setSortOption] = useState('default');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 12;

    const categories = ['All', 'Necklace', 'Ring', 'Earrings', 'Bracelet'];

    const processedProducts = useMemo(() => {
        let filtered = products;
        
        if (selectedCategory !== 'All') {
            filtered = filtered.filter(p => p.category === selectedCategory);
        }

        if (searchQuery) {
            filtered = filtered.filter(p => 
                p.name.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        if (sortOption === 'price-low') filtered = [...filtered].sort((a, b) => a.price - b.price);
        if (sortOption === 'price-high') filtered = [...filtered].sort((a, b) => b.price - a.price);

        return filtered;
    }, [sortOption, selectedCategory, searchQuery]);

    const totalPages = Math.ceil(processedProducts.length / productsPerPage);
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = processedProducts.slice(indexOfFirstProduct, indexOfLastProduct);

    const handleFilterChange = (action) => {
        setCurrentPage(1);
        action();
    };

    const renderPaginationItems = () => {
        let items = [];
        const maxPagesToShow = 5;
        let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
        let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

        if (endPage - startPage + 1 < maxPagesToShow) {
            startPage = Math.max(1, endPage - maxPagesToShow + 1);
        }

        items.push(<Pagination.Prev key="prev" disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)} />);
        
        for (let number = startPage; number <= endPage; number++) {
            items.push(
                <Pagination.Item 
                    key={number} 
                    active={number === currentPage} 
                    onClick={() => setCurrentPage(number)}
                    style={{ borderRadius: 0 }}
                >
                    {number}
                </Pagination.Item>
            );
        }
        
        items.push(<Pagination.Next key="next" disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)} />);
        
        return items;
    };

    return (
        <>
            <div className="hero-section">
                <Container>
                    <div style={{ backgroundColor: 'rgba(0, 0, 0, 0.3)', padding: '40px 60px', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <p className="text-uppercase small mb-2" style={{ letterSpacing: '4px', color: '#b76e79' }}>New Collection 2024</p>
                        <h1 className="display-2 fw-bold mb-3 brand-font">Timeless Elegance</h1>
                        <p className="lead mb-4" style={{ maxWidth: '500px', margin: '0 auto', opacity: 0.9 }}>
                            Discover our exquisite collection of handcrafted jewelry.
                        </p>
                        <Button variant="outline-light" size="lg" className="px-5 py-3 mt-2 rounded-0" href="#collections">
                            VIEW COLLECTION
                        </Button>
                    </div>
                </Container>
            </div>

            <Container className="py-5" id="collections">
                <div className="filter-section">
                    <Row className="align-items-center">
                        <Col xs={12} md={12} lg={3} className="mb-3 mb-lg-0">
                            <h2 className="filter-title">Our Collections</h2>
                            <p className="filter-subtitle">Showing {processedProducts.length} results</p>
                        </Col>
                        <Col xs={12} md={12} lg={9}>
                            <Row className="align-items-center g-3">
                                <Col xs={12} md={6} lg={5}>
                                    <Form.Control 
                                        type="text" 
                                        className="search-input"
                                        placeholder="Search jewelry..." 
                                        value={searchQuery}
                                        onChange={(e) => handleFilterChange(() => setSearchQuery(e.target.value))}
                                    />
                                </Col>
                                <Col xs={12} md={6} lg={4} className="d-flex gap-2 flex-wrap">
                                    {categories.map(cat => (
                                        <Button 
                                            key={cat}
                                            variant="outline-dark"
                                            size="sm"
                                            className={`filter-btn ${selectedCategory === cat ? 'active-filter' : ''}`}
                                            onClick={() => handleFilterChange(() => setSelectedCategory(cat))}
                                        >
                                            {cat}
                                        </Button>
                                    ))}
                                </Col>
                                <Col xs={12} md={12} lg={3}>
                                    <Form.Select 
                                        className="sort-select"
                                        value={sortOption} 
                                        onChange={(e) => handleFilterChange(() => setSortOption(e.target.value))}
                                    >
                                        <option value="default">Sort By</option>
                                        <option value="price-low">Price: Low to High</option>
                                        <option value="price-high">Price: High to Low</option>
                                    </Form.Select>
                                </Col>
                            </Row>
                        </Col>
                    </Row>
                </div>

                <Row>
                    {currentProducts.length > 0 ? (
                        currentProducts.map(product => (
                            <Col lg={3} md={4} sm={6} key={product.id}>
                                <Card className="product-card">
                                    <div className="card-img-wrapper">
                                        <Card.Img variant="top" src={product.image} alt={product.name} />
                                    </div>
                                    <Card.Body className="text-center">
                                        <p className="text-muted text-uppercase small mb-1">{product.category}</p>
                                        <Card.Title className="fs-6 fw-bold">{product.name}</Card.Title>
                                        <h5 className="mt-2" style={{ color: '#b76e79' }}>$ {product.price}</h5>
                                        
                                        {/* EXPLICIT ADD TO CART BUTTON */}
                                        <Button 
                                            className="btn-gold w-100 mt-3" 
                                            size="sm"
                                            onClick={() => {
                                                if(addToCart) addToCart(product);
                                            }}
                                        >
                                            ADD TO CART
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

                {totalPages > 1 && (
                    <div className="d-flex justify-content-center mt-5">
                        <Pagination className="rounded-0">
                            {renderPaginationItems()}
                        </Pagination>
                    </div>
                )}
            </Container>
        </>
    );
};

export default HomePage;