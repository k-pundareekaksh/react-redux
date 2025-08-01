import React from 'react';
import { Container, Nav, Navbar, NavbarBrand, Button } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { Link, Outlet } from 'react-router-dom';
import { logout } from '../store/authSlice';

export default function HomePageLayout() {
    const user = useSelector((state) => state.auth.user);
    const dispatch = useDispatch();

    const handleLogout = () => {
        dispatch(logout());
    };
    return (
        <>
            <Navbar bg="dark" variant="dark" expand="lg">
                <Container>
                    {/* User link component for client side nagivation */}
                    <Navbar.Brand as={Link} to="/">
                        React-Redux
                    </Navbar.Brand>

                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            {/* Navigation links using React Router */}
                            <Nav.Link as={Link} to="/">
                                Homepage
                            </Nav.Link>
                            <Nav.Link as={Link} to="/profile">
                                Profile Page
                            </Nav.Link>
                        </Nav>
                        <Nav>
                            {user && (
                                <Navbar.Text className="me-3">
                                    Signed in as: <strong> {user.username} </strong>
                                </Navbar.Text>
                            )}
                            <Button variant="outline-light" onClick={handleLogout}>
                                Logout
                            </Button>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
            <Outlet />
        </>
    );
}
