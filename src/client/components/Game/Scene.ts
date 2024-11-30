import Phaser from "phaser";
import {Client, Room} from "colyseus.js";
import {default as Config} from "../../../shared/game-config";
import {Player, State} from "../../../shared/schemas";

class GameScene extends Phaser.Scene {
    private readonly CATEGORY_PLAYER = 0x0002;
    private readonly CATEGORY_NONE = 0x0000;
    private readonly SPEED = 2;

    private lastProcessedInput: number = 0;
    private pendingInputs: any[] = [];
    private inputSequenceNumber: number = 0;

    private roomName: string;
    private color: number;
    private cursors: Phaser.Types.Input.Keyboard.CursorKeys;
    private server: Client;
    private sessionID: string;
    private RADIUS = 60;
    private room: Room<State>;
    private playerObjects: Map<string,
        Phaser.Physics.Matter.Image |
        Phaser.GameObjects.GameObject |
        Phaser.Physics.Matter.Sprite>;

    constructor(roomName: string, color: number) {
        super({key: roomName});
        this.roomName = roomName;
        this.color = color;
        this.server = new Client('ws://localhost:2567');
        this.playerObjects = new Map();
    }

    preload() {
        this.load.setBaseURL('http://localhost:3001');
        this.load.image('dude', '../../public/output.png');
    }

    create() {
        this.setBackground();
        this.matter.world.setBounds(10, 10, Config.width - 20, Config.height - 20);
        this.cursors = this.input.keyboard.createCursorKeys();

        this.server.joinOrCreate<State>(this.roomName).then(room => {
            this.room = room;
            this.sessionID = room.sessionId;

            let image = this.add.image(0, 0, 'dude');
            image.setDisplaySize(60, 60);

            const playerObject = this.matter.add.gameObject(image, {
                shape: {
                    type: 'circle',
                    radius: this.RADIUS / 2
                },
                isSensor: true,
            });

            this.playerObjects.set(this.sessionID, playerObject);
            this.playerObjects.get(this.sessionID).setPosition(Config.width / 2, Config.height / 2);

            room.onMessage("positions", (players: Player[]) => {
                this.processServerUpdate(players);
            });
        }).catch(e => {
            console.error("join error", e);
        });
    }

    update() {
        if (!this.playerObjects.has(this.sessionID)) return;

        let input = {
            sequenceNumber: this.inputSequenceNumber++,
            left: this.cursors.left.isDown,
            right: this.cursors.right.isDown,
            up: this.cursors.up.isDown,
            down: this.cursors.down.isDown,
            timestamp: Date.now()
        };

        const playerObject = this.playerObjects.get(this.sessionID) as Phaser.Physics.Matter.Image;
        const velocity = {x: 0, y: 0};

        if (input.left) velocity.x += -this.SPEED;
        if (input.right) velocity.x += this.SPEED;
        if (input.up) velocity.y += -this.SPEED;
        if (input.down) velocity.y += this.SPEED;

        playerObject.setVelocity(velocity.x, velocity.y);

        this.pendingInputs.push({
            ...input,
            velocity
        });

        this.room.send('move', {
            input,
            velocity
        });
    }

    private setBackground() {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        canvas.width = Config.width; // match your game width
        canvas.height = Config.height; // match your game height

        const gradient = ctx.createRadialGradient(
            Config.width / 2, Config.height / 2, 0, // inner circle (x, y, radius)
            Config.width / 2, Config.height / 2, Config.width / 2 // outer circle (x, y, radius)
        );

        // "color": "0xff8f00" read this from this.color and set as gradient color

        gradient.addColorStop(0, this.color.toString(16).replace('0x', '#'));
        gradient.addColorStop(1, 'gray');

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, Config.width, Config.height);

        const gradientImage = canvas.toDataURL();

        // Create a temporary DOM image to load the gradient
        const tmpImg = new Image();
        tmpImg.src = gradientImage;

        tmpImg.onload = () => {
            // Create a new texture with the gradient image
            const texture = this.textures.addImage('gradient', tmpImg);

            // Create a sprite with the gradient texture
            this.add.sprite(Config.width / 2, Config.height / 2, 'gradient');
        }
    }

    private processServerUpdate(players: Player[]) {
        try {
            Object.entries(players).forEach(
                ([playerId, player]) => {
                    if (player.id === this.sessionID) {
                        const playerObject = this.playerObjects.get(this.sessionID);
                        playerObject.setPosition(player.x, player.y);

                        this.pendingInputs = this.pendingInputs.filter(input => {
                            if (input.sequenceNumber <= player.lastProcessedInput) {
                                return false;
                            }

                            const velocity = {
                                x: input.velocity.x,
                                y: input.velocity.y
                            };

                            playerObject.setVelocity(velocity.x, velocity.y);
                            return true;
                        });
                    } else {
                        if (!this.playerObjects.has(player.id)) {
                            const circle = this.add.circle(player.x, player.y, 30, 0xff0000);

                            const otherPlayer = this.matter.add.gameObject(circle, {
                                shape: {
                                    type: 'circle',
                                    radius: 30
                                },
                                isSensor: true,
                            }) as Phaser.Physics.Matter.Image;

                            this.playerObjects.set(player.id, otherPlayer);
                        }
                        this.playerObjects.get(player.id).setPosition(player.x, player.y);
                    }
                }
            );
        } catch (e) {
            console.error(e);
        }
    }

    destroy() {
        if (this.room) {
            this.room.leave();
        }
    }
}

export default GameScene;