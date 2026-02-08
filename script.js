let count = 0;

function increase(){
    count++;
    document.getElementById("value").innerText = count;
}
function decrease(){
    count--;
    document.getElementById("value").innerText = count;
}
function resetcount(){
    count=0;
       document.getElementById("value").innerText = count;
}