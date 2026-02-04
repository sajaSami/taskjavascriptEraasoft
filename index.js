let fanSpeed=0;
let fantemp=0;
let fanstates=false;
const stateText = document.getElementById("stateText");
const speedText = document.getElementById("speedText");
const tempText = document.getElementById("tempText");

function incresetempratera(){
    if(fantemp <29 && fanstates==true){
        fantemp++;
        tempText.textContent = fantemp;
        console.log('fan temp increse:'+fantemp)
    }
    else {
    alert("وصلت للحد المسموح");
}
} 
function decreseTempratera(){
    if(fantemp >16 &&fanstates==true){
        fantemp--;
        tempText.textContent = fantemp;
        console.log('fan temp decrese :'+fantemp)
    }else {
    alert("وصلت للحد المسموح");
}
} 
function toggleFan(){
    if(fanstates==false){
        fanstates=true;
        fanSpeed=1;
         stateText.textContent = "ON";
        speedText.textContent = fanSpeed;
        tempText.textContent = fantemp;
        console.log('fan is open & fan speed is: 1')
    }else{
        fanstates=false;
        fanSpeed=0;
          stateText.textContent = "OFF";
        speedText.textContent = fanSpeed;
        console.log('fan is closed')
    }
}
function changeSpeed() {
    if (fanstates==false) {
        alert("المكيف مطفأ");
        return;
    }

    fanSpeed++;

    if (fanSpeed > 3) {
        fanSpeed = 1;
    }
    speedText.textContent = fanSpeed;

    console.log("fanSpeed is: " + fanSpeed);
}


