import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { login } from "../store/authSlice";

{/*function login(payload) { // action creators are functions that create and return objects
    return {type: "auth/login", payload};
}; // returns an action object ( JS function that signifies an action) -  
*/}

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(login({ username }));
    }
    return (
    <div className="d-flex justify-content-center align-center">
        <Container>
            <Row className="w-100 mt-5">
                <Col xs={12} className="border p-4">
                    <h2> Login </h2>

                    <Form onSubmit={handleSubmit}>
                        <Form.Group>
                            <Form.Label>Username</Form.Label>
                            <Form.Control type="text" placeholder="Enter username" value={username} onChange={(e) => setUsername(e.target.value)} required />
                        </Form.Group>

                        <Form.Group className="mb-4" controlId="formBasicPassword">
                            <Form.Label>Password</Form.Label>
                            <Form.Control type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                        </Form.Group>

                        <Button variant="primary" type="submit" className="w-100">
                            Login
                        </Button>
                    </Form>

                </Col>
            </Row>
        </Container>
    </div>);
}