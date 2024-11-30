import React, {useEffect, useState} from 'react';
import Phaser from 'phaser';
import {Room} from "../../shared/types";
import Scene from './Game/Scene';
import GameConfig from "../../shared/game-config";

const GameField: React.FC<{ room: Room }> = ({room}) => {
    useEffect(() => {
        const gameScene = new Scene(room.name, room.color);

        const config: Phaser.Types.Core.GameConfig = {
            type: Phaser.AUTO,
            width: GameConfig.width,
            height: GameConfig.height,
            scene: gameScene,
            parent: "game-field",
            physics: {
                default: 'matter',
                matter: {
                    gravity: {
                        y: 0,
                        x: 0
                    },
                    debug: true
                }
            },
        };

        const game = new Phaser.Game(config);

        return () => {
            game.destroy(true);
        };
    }, []);

    return <div id="game-field"/>;
};

export default GameField;