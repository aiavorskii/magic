import React, {useEffect, useState} from 'react';
import {useNavigate} from 'react-router-dom';
import CenteredBox from './CenteredBox';
import { Room } from '../../shared/types';
import axios from "../axios";
import {AxiosResponse} from "axios";

const RoomList: React.FC = () => {
    const [rooms, setRooms] = useState<Room[]>([]);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchRooms = async () => {
            try {
                const response: AxiosResponse<Room[]> = await axios.get('/rooms');

                if (response.status !== 200) {
                    throw new Error("Failed to fetch rooms");
                }

                setRooms(response.data);
            } catch (e) {
                setError("Could not load rooms. Please try again.");
                console.error(e);
            }
        };

        fetchRooms();
    }, []);

    if (error) {
        return <div>{error}</div>;
    }

    const handleRoomClick = (id: number) => {
        navigate(`/room/${id}`);
    };

    return (
        <CenteredBox title="Rooms">
            <div className="max-w-md mx-auto p-4">
                <ul className="space-y-4">
                    {rooms.map(room => (
                        <li
                            onClick={() => handleRoomClick(room.id)}
                            key={room.id}
                            className="p-4 border border-gray-200 rounded-lg shadow hover:bg-teal-200 cursor-pointer">
                            <h3 className="text-lg font-semibold">{room.name}</h3>
                            <p className="text-gray-700">{room.description}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </CenteredBox>
    );
}

export default RoomList;