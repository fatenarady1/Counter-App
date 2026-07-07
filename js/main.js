
function updateCounter(){

    number.textContent= count;
}
let reset = document.getElementById("reset");
let decrement = document.getElementById("decrement");
let increment = document.getElementById("increment");
let number = document.getElementById("number");

let count=0;
number.innerHTML= count;
decrement.addEventListener("click", function(){
    
        count --;
        updateCounter();
    
});

increment.addEventListener("click", function(){
   
        count++;
        updateCounter();
    
});

reset.addEventListener("click", function(){
   
    count =0;
    updateCounter()

});
