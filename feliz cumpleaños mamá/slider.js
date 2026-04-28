let imgs=["img/mama1.jpg","img/mama1.jpg"];
let i=0;

setInterval(()=>{
i=(i+1)%imgs.length;
document.getElementById("slider").src=imgs[i];
},2000);