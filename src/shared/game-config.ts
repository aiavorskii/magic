const GameConfig = {
    width: 2000,
    height: 1000,
    fps: {
        target: 30,    // Set your desired FPS (default is 60)
        forceSetTimeOut: false // `true` if you want to force setTimeout instead of requestAnimationFrame
    },
}

export default GameConfig;