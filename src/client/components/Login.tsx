import React, {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import Button from "./Button";
import Cookies from 'js-cookie';
import Field from "./Form/Field";
import CenteredBox from "./CenteredBox";
import Form from "./Form/Form";
import axios from "../axios";

type LoginProps = {
    setIsAuthenticated: (isAuth: boolean) => void;
};

const Login: React.FC<LoginProps> = ({setIsAuthenticated}) => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleLogin = async () => {
        try {
            const response = await axios.post('/auth', {username, password});
            let authToken = response.data.authToken;
            if (authToken) {
                Cookies.set('authToken', authToken, {expires: 1});
                setIsAuthenticated(true);
                navigate('/room-list');  // Redirect to Dashboard on successful login
            } else {
                setError("Invalid username or password");
            }
        } catch (e) {
            console.error("Failed to load user data", e);
            setError("Something went wrong. Please try again.");
        }
    };
    return (
        <CenteredBox title="Login">
            <Form
                submitCallback={(e) => {
                    e.preventDefault();
                    handleLogin();
                }}
            >
                <Field label="Username" name="username" onChange={(e) => setUsername(e.target.value)}/>
                <Field label="Password" name="password" onChange={(e) => setPassword(e.target.value)} type="password"/>
                {error && <p className="text-red-500 mb-3">{error}</p>}
                <Button name="Login"/>
            </Form>
        </CenteredBox>
    );
};

export default Login;
