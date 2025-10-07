let count=0;
document.getElementById("inBT").onclick=function(){
    count++;
    document.getElementById("countLabel").textContent=count;
}
document.getElementById("decBT").onclick=function(){
    count--;
    document.getElementById("countLabel").textContent=count;
}
document.getElementById("resetBt").onclick=function(){
    count=0
    document.getElementById("countLabel").textContent=count;
}
