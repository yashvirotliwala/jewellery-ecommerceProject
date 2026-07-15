import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CustomNavbar from './components/Navbar';
import CustomFooter from './components/Footer';
import CartSidebar from './components/CartSidebar';
import HomePage from './pages/HomePage';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import CartPage from './pages/CartPage';
import CheckoutSuccess from './pages/CheckoutSuccess'; // NEW IMPORT
import SignupPage from './pages/SignupPage';
import LoginPage from './pages/LoginPage';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [cart, setCart] = useState([]);
    const [showCart, setShowCart] = useState(false);

    const handleLogin = () => setIsLoggedIn(true);
    const handleLogout = () => {
        setIsLoggedIn(false);
        localStorage.removeItem('user');
    };

    const addToCart = (product) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id);
            if (existingItem) {
                return prevCart.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
        setShowCart(true);
    };

    const updateQuantity = (id, amount) => {
        setCart(prevCart =>
            prevCart.map(item =>
                item.id === id ? { ...item, quantity: item.quantity + amount } : item
            ).filter(item => item.quantity > 0)
        );
    };

    const removeFromCart = (id) => {
        setCart(prevCart => prevCart.filter(item => item.id !== id));
    };

    // NEW: Function to clear cart after successful checkout
    const handleCheckoutSuccess = () => {
        setCart([]);
        setShowCart(false);
    };

    return (
        <Router>
            <div className="App d-flex flex-column min-vh-100">
                <CustomNavbar
                    isLoggedIn={isLoggedIn}
                    handleLogout={handleLogout}
                    cart={cart}
                    setShowCart={setShowCart}
                />

                <main className="flex-grow-1">
                    <Routes>
                        <Route path="/" element={<HomePage addToCart={addToCart} />} />
                        <Route path="/about" element={<AboutUs />} />
                        <Route path="/contact" element={<ContactUs />} />
                        <Route
                            path="/cart"
                            element={
                                <CartPage
                                    cart={cart}
                                    updateQuantity={updateQuantity}
                                    removeFromCart={removeFromCart}
                                />
                            }
                        />
                        <Route path="/signup" element={<SignupPage />} />
                        <Route
                            path="/login"
                            element={<LoginPage handleLogin={handleLogin} />}
                        />
                    </Routes>
                </main>

                <CustomFooter />

                <CartSidebar
                    show={showCart}
                    handleClose={() => setShowCart(false)}
                    cart={cart}
                    updateQuantity={updateQuantity}
                    removeFromCart={removeFromCart}
                    onCheckoutSuccess={handleCheckoutSuccess} // NEW PROP
                />
            </div>
        </Router>
    );
}

export default App;