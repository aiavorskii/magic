import { Server } from 'colyseus';
import http from "http";
import express from "express";
import { Request, Response } from 'express';
import cors from "cors";
import { Room as RoomType, User } from "../shared/types";
import { monitor } from "@colyseus/monitor";
import path from 'path';
import { promises as fs } from 'fs';
import GameRoom from './Room';
import { randomBytes } from "node:crypto";

const app = express();
app.use(cors({
    origin: '*',
    credentials: true
}));

app.use("/colyseus", monitor());

app.get('/rooms', async (_req: Request, res: Response) => {  // Changed to app.get instead of app.route
    const rooms = await fetchRooms();
    res.json(rooms);
});

app.post('/auth', express.json(), async (req: Request, res: Response, next) => {  // Changed to app.post
    const {username, password} = req.body;

    const buffer = await fs.readFile(path.resolve(__dirname, '../db/users.json'), 'utf-8');
    const users: User[] = JSON.parse(buffer);

    const user = users.find(
        (user: { username: string; password: string }) => user.username === username && user.password === password
    );

    if (user) {
        let authToken = randomBytes(16).toString('hex');
        res.json({authToken});
        return;
    }

    res.status(401).json({message: 'Invalid username or password'});
});

const server = http.createServer(app);

// TODO initialize rooms and game server probable should be moved to a separate file
const gameServer = new Server({server});

async function fetchRooms() {
    const response = await fs.readFile(path.resolve(__dirname, '../db/rooms.json'), 'utf-8');
    const data: RoomType[] = await JSON.parse(response);
    return data;
}

(async () => {
    try {
        const rooms = await fetchRooms();
        for (const room of rooms) {
            gameServer.define(room.name, GameRoom);
        }
    } catch (error) {
        console.error('Failed to initialize rooms:', error);
    }
})();

gameServer.listen(2567);