import React from 'react'
import { Container } from 'react-bootstrap'
import { useSelector } from 'react-redux'

export default function ProfilePage() {
    const user = useSelector((state) => state.auth.user);
    return (
        <Container className="mt-5 text-center">
            <h1>Profile Page!</h1>
            <p>
                Welcome to your profile page, <b>{user.username}</b>!
            </p>
            <p>
                This is where your user-specific details will be displayed.
            </p>
        </Container>
    )
}
