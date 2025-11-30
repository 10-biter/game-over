namespace game {
    //%groups="[game over]"


    //%block="gameover to player$p"
    //%group="game over"
    export function gameoverToPlayer(p:number): void {
        if (p == 1) {
            music.play(music.melodyPlayable(music.powerUp), music.PlaybackMode.InBackground)
            game.splash("player 1 wins!")
            game.reset()

        } else if (p == 2) {
            music.play(music.melodyPlayable(music.powerUp), music.PlaybackMode.InBackground)
            game.splash("player 2 wins!")
            game.reset()
        }

    }
}
