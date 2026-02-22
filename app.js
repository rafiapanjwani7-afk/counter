function increment(){
    var value=document.getElementById("counter").innerHTML;
    value++;
    document.getElementById("counter").innerHTML=value;
}
function decrement(){
    var value=document.getElementById("counter").innerHTML;
    value--;
    document.getElementById("counter").innerHTML=value;
}
function reset(){
    document.getElementById("counter").innerHTML=0;
}