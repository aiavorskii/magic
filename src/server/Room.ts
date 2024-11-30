import {Player, State} from "../shared/schemas";
import { Room, Client } from 'colyseus';
import Config from '../shared/game-config';

class GameRoom extends Room<State> {
    private readonly PHYSICS_UPDATE_RATE = 1000 / 60;
    private tickInterval: NodeJS.Timeout;

    onCreate() {
        this.setState(new State());

        this.onMessage("move", (client: Client, message: {input: any, velocity: {x: number, y: number}}) => {
            const player = this.state.players.get(client.sessionId);
            if (player) {
                const validatedVelocity = this.validateVelocity(message.velocity);

                player.velocityX = validatedVelocity.x;
                player.velocityY = validatedVelocity.y;

                player.lastProcessedInput = message.input.sequenceNumber;
            }
        });

        this.tickInterval = setInterval(() => this.tick(), this.PHYSICS_UPDATE_RATE);
    }


    private tick() {
        this.state.players.forEach(player => {
            const nextX = player.x + player.velocityX;
            const nextY = player.y + player.velocityY;

            if (this.isValidPosition(nextX, nextY)) {
                player.x = nextX;
                player.y = nextY;
            }
        });

        this.broadcast("positions", this.state.players);
    }

    onJoin(client: Client) {
        let player = new Player();
        player.id = client.sessionId;
        player.x = Config.width / 2;
        player.y = Config.height / 2;
        player.username = `Player ${client.sessionId}`;
        this.state.players.set(client.sessionId, player);
    }

    onLeave(client: Client) {
        console.log(`Client left: ${client.sessionId}`);
    }

    private validateVelocity(velocity: {x: number, y: number}) {
        const MAX_SPEED = 2;
        return {
            x: Math.max(-MAX_SPEED, Math.min(MAX_SPEED, velocity.x)),
            y: Math.max(-MAX_SPEED, Math.min(MAX_SPEED, velocity.y))
        };
    }

    private isValidPosition(x: number, y: number): boolean {
        return x >= 0 && x <= Config.width - 30 && y >= 0 && y <= Config.height - 30;
    }
}

export default GameRoom;