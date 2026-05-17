
let string = "";
let buttons = document.querySelectorAll(".button");
let display = document.querySelector(".display");
buttons.forEach((button) => {
button.addEventListener("click", (e)=>{
    if(e.target.innerHTML === "="){
        string = eval(string);
        display.innerHTML = string;
      
    }
    else{
    string += e.target.innerHTML;
    display.innerHTML = string;
    }
    if(e.target.innerHTML === "C"){
        string = "";
       display.innerHTML = "";
    }
   
    
}); 
});