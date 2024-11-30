import { Schema, MapSchema, type } from '@colyseus/schema';

export class Player extends Schema {
    @type("string") id: string;
    @type("number") x: number;
    @type("number") y: number;
    @type("string") username: string;
    @type("number") velocityX: number = 0;
    @type("number") velocityY: number = 0;
    @type("number") lastProcessedInput: number = 0;
}

export class State extends Schema {
    @type({ map: Player }) players = new MapSchema<Player>();
}
