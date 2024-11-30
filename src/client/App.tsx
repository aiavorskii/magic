import React, {useEffect, useState} from 'react';
import {BrowserRouter as Router, Route, Routes, Navigate} from 'react-router-dom';
import Cookies from 'js-cookie';
import Login from './components/Login';
import RoomList from './components/RoomList';
import Room from './components/Room';

const App: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(!!Cookies.get('authToken'));

    useEffect(() => {
        // Whenever the auth token changes in cookies, update `isAuthenticated`
        const token = Cookies.get('authToken');
        setIsAuthenticated(!!token);
    }, []);

    return (
        <Router>
            <Routes>
                <Route
                    path="/login"
                    element={ isAuthenticated ? <Navigate to="/room-list"/> : <Login setIsAuthenticated={setIsAuthenticated}/> }
                />
                <Route
                    path="/room-list"
                    element={isAuthenticated ? <RoomList/> : <Navigate to='/login'/>}
                />
                <Route
                    path="/room/:id"
                    element={isAuthenticated ? <Room/> : <Navigate to="/login"/>}
                />
                <Route
                    path="/"
                    element={<Navigate to={isAuthenticated ? '/room-list' : '/login'}/>}
                />
            </Routes>
        </Router>
    )
};

export default App;
