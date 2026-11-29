let Btn = document.getElementById("Btn")
let clicksDisplay = document.getElementById("clicksDisplay")

let upgradeClicker = document.getElementById("upgradeClicker")
let autoClicker = document.getElementById("autoClicker")

let clicks = 0
let multiplier = 1
let multipilerCost = 25
let autoClickers = 0 
let autoClickersCost = 15


function displayClicksAmt() {
    clicksDisplay.innerText = "You have "+Math.round(clicks*100)/100+" clicks. "
}
Btn.addEventListener('click', function(){
    clicks+=multiplier
    displayClicksAmt()
})

upgradeClicker.addEventListener('click', function(){
    if (clicks>=multipilerCost){
        clicks-=multipilerCost
        multipilerCost*=1.3
        multiplier++
        displayClicksAmt()
        upgradeClicker.innerText = "Upgrade clicker for "+Math.round(multipilerCost*100)/100+" clicks."
    }
    else{
        alert("not enough clicks")
    } 
})

autoClicker.addEventListener("click", function(){
    if (clicks>=autoClickersCost){
        clicks-=autoClickersCost
        autoClickersCost*=1.25
        autoClickers++
        displayClicksAmt()
        autoClicker.innerText = "Purchase auto clicker for "+Math.round(autoClickersCost*100)/100+" clicks."
    }
     else {
        alert("not enough clicks");
    }
});

setInterval(function(){
    clicks+=autoClickers*0.1
    displayClicksAmt()
},1000/6)


  const img = document.getElementById('my-img');
  const normalSrc = 'base.jpg';
  const pressedSrc = 'click.jpg';

  const setNormal = () => {
    img.src = normalSrc;
  };

  img.addEventListener('pointerdown', () => {
    img.src = pressedSrc;
  });

  img.addEventListener('pointerup', setNormal);
  img.addEventListener('pointerleave', setNormal);
  img.addEventListener('pointercancel', setNormal);
