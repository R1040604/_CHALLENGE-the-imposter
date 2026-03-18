let ended = false;
let counter = 20;
const votingText = document.querySelector(".imposters__voting");
const votingSpan = votingText.querySelector("span");
const impostersContainer = document.querySelector(".imposters");
const imposters = document.querySelectorAll(".imposter");

impostersContainer.addEventListener("click", (e)=>{
    if(ended) return;
    if(!e.target.classList.contains("imposter")) return;

    imposters.forEach((i) => i.classList.remove("voted"));
    e.target.classList.add("voted");
});

let timerStarted = false;

impostersContainer.addEventListener("click", (e)=>{
if(timerStarted) return;
timerStarted = true;

const intervalId = setInterval(()=>{
    counter --;
    votingSpan.textContent = counter;

  if(counter <= 10){
  votingText.style.color = "red";
  }

if(counter <= 0){
clearInterval(intervalId);
ended = true;
votingText.textContent = "Voting Ended";
}
}, 1000);
});