/* Digital Clock *//////////////////////////////////////

let clockDiv = document.getElementById("clockDiv");

setInterval(() => {
    showTime();
}, 1000);


function showTime() {
    let time = new Date();
    let hour = time.getHours();
    let min = time.getMinutes();
    let sec = time.getSeconds();
    let am_pm = "AM";

    if (hour > 12) {
        hour -= 12;
        am_pm = "PM";
    };

    if (hour == 0) {
        hour = 12;
        am_pm = "AM";
    };

    hour = hour < 10 ? "0" + hour : hour;
    min = min < 10 ? "0" + min : min;
    sec = sec < 10 ? "0" + sec : sec;



    let currentTime = `<span style="color:red">${hour}</span>:<span style="color:yellow">${min}</span>:<span style="color:green">${sec}</span> ${am_pm}`;
    clockDiv.innerHTML = currentTime;

};

showTime();


/* Analog Clock *//////////////////////////////////////


setInterval(() => {
    let time = new Date();
    let hr = time.getHours();
    let min = time.getMinutes();
    let sec = time.getSeconds();

    hour_rotation = 30 * hr + min / 2;
    minute_rotation = 6 * min;
    second_rotation = 6 * sec;


    hour.style.transform = `rotate(${hour_rotation}deg)`;
    minute.style.transform = `rotate(${minute_rotation}deg)`;
    second.style.transform = `rotate(${second_rotation}deg)`;


}, 1000);














