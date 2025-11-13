const myLabel = document.getElementById("myLabel");

updateClock()
setInterval(updateClock, 1000);

function updateClock(){

    let date = new Date()
    myLabel.innerHTML = formatDate(date)

    function formatDate(date){
        let hours = date.getHours()
        let minutes = date.getMinutes()
        let seconds = date.getSeconds()
        let meridiem = hours >= 12 ? "PM" : "AM"
        
        hours = (hours % 12) || 12; 
        hours = formatZeroes(hours);
        minutes = formatZeroes(minutes);
        seconds = formatZeroes(seconds);

        return `${hours}:${minutes}:${seconds}:${meridiem}`;
    }

    function formatZeroes(time){
        time = time.toString();
        return time.length < 2 ? "0" + time : time
    }
}
