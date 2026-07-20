function 右折 () {
    共通(135, 220)
}
function 後進 () {
    共通(205, 65)
}
function 実際の角度 (角度: number) {
    return 角度 * 2 / 3
}
function 共通 (_1: number, _2: number) {
    pins.servoWritePin(AnalogPin.P1, 実際の角度(_1))
    pins.servoWritePin(AnalogPin.P2, 実際の角度(_2))
}
function 左折 () {
    共通(50, 135)
}
function 前進 () {
    共通(65, 205)
}
function 停止 () {
    共通(135, 135)
}
let 磁石に気が付いた = 0
basic.showIcon(IconNames.Happy)
前進()
basic.forever(function () {
    if (磁石に気が付いた == 0) {
        if (input.magneticForce(Dimension.Strength) > 200) {
            磁石に気が付いた = 1
        }
    } else {
        後進()
        basic.pause(3000)
        右折()
        basic.pause(3000)
        前進()
        磁石に気が付いた = 0
    }
})
