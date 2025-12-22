AOS.init({duration:900,once:true});
function r(min,max){return Math.floor(Math.random()*(max-min+1))+min}
document.getElementById("servers").innerText=r(120,480)
document.getElementById("users").innerText=r(8000,45000)
