
let hours = document.getElementById("hour")
let minute = document.getElementById("minute")
let second = document.getElementById("second")

setInterval(() => {
    let date = new Date()

    let gethour = date.getHours()
    let getminute = date.getMinutes()
    let getsecond = date.getSeconds()

    let h=((gethour/12)*360)+((getminute/60)*30)
    let m = ((getminute/60)*360) + ((getsecond/60)*6)
    let s = ((getsecond/60) *360)

    second.style.transform = `rotate(${s}deg)`;
    minute.style.transform = `rotate(${m}deg)`;
    hours.style.transform = ` rotate(${h}deg)`;

}, 1000)


