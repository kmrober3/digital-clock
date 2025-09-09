class Clock {
    retrieveTime() { 
        let time = new Date(); 
        return {
            hours: time.getHours().toString().padStart(2, "0").padEnd(3, ":"),
            minutes: time.getMinutes().toString().padStart(2, "0").padEnd(3, ":"),
            seconds: time.getSeconds().toString().padStart(2, "0")
        };
    }  
}  

let currentTime = new Clock(); 

function displayTime() {
    let time = currentTime.retrieveTime();
    document.getElementById("hours").textContent = time.hours;
    document.getElementById("minutes").textContent = time.minutes;  
    document.getElementById("seconds").textContent = time.seconds; 
}  

displayTime();
setInterval(displayTime, 1000);