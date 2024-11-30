import React, {useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import CenteredBox from "./CenteredBox";
import {Room as RoomType} from "../../shared/types";
import GameField from "./GameField";

const Room: React.FC = () => {
    const {id} = useParams<{ id: string }>();
    const [roomInfo, setRoomInfo] = useState<RoomType | null>(null);

    useEffect(() => {
        // Fetch room information from the server
        const fetchRoomInfo = async () => {
            try {
                const response = await fetch(`http://localhost:2567/rooms/`);
                const data: RoomType[] = await response.json();
                const roomInfo = data.find((room) => room.id === parseInt(id!));

                if (!roomInfo) {
                    throw new Error("Room not found");
                }

                setRoomInfo(roomInfo);
            } catch (error) {
                console.error("Error fetching room info:", error);
            }
        };

        fetchRoomInfo();
    }, [id]);

    return (
        <CenteredBox title="Room">
            {roomInfo ? (
                <div className="room-info">
                    <h2 className="text-xl font-bold">{roomInfo.name}</h2>
                    <p className="text-gray-700">{roomInfo.description}</p>
                </div>
            ) : (
                <p>Loading room info...</p>
            )}
            {roomInfo && <GameField room={roomInfo}/>}
        </CenteredBox>
    );
};

export default Room;
