input.onButtonPressed(Button.A, function () {
    score = 0
    basic.showNumber(score)
})
let score = 0
score = 0
basic.showNumber(score)
basic.forever(function () {
    if (pins.digitalReadPin(DigitalPin.P0) == 1) {
        score += 1
        music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Dadadadum), music.PlaybackMode.UntilDone)
        basic.showNumber(score)
    }
})
