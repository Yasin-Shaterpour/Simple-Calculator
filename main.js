const display = document.getElementById("display");
const themeToggle = document.getElementById('themeToggle')
const buttons = document.querySelectorAll("button");
let expression = "";
buttons.forEach((button) => {

button.addEventListener("click" , (e) => {
  
const value = e.target.getAttribute("data-value");

if(value === "C"){
  expression = '';
  display.value = expression;
}else if(value === "="){
try{
expression = eval(expression);
display.value = expression;
}
catch{
  expression = '';
  display.value = "Not Correct"
}
  
}else{
  expression += value;
  display.value = expression
}

})
})

// activating theme-toggle JS

themeToggle.addEventListener("click" , (e) => {
  themeToggle.classList.toggle('active');
  const imgElement = e.target;

  if(themeToggle.classList.contains(`active`)){

    imgElement.src = 'assets/sun.png'
    document.documentElement.style.setProperty('--background-color' , '#fcfcfc')
    document.documentElement.style.setProperty('--main-color' , '#e0e6e5')
    document.documentElement.style.setProperty('--text-color' , '#1a1a1a')
  }
   else {

    document.documentElement.style.setProperty('--background-color' , '#1a1a1a');
    document.documentElement.style.setProperty('--main-color' , '#2F3332');
    document.documentElement.style.setProperty('--text-color' , '#fcfcfc');
    imgElement.src = 'assets/moon.png'
  }

})