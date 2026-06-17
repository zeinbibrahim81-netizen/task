
//icon toggle navbar

const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('show-menu'); 
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const sunBtn = document.getElementById('sunBtn');
  const moonBtn = document.getElementById('moonBtn');

  if (sunBtn && moonBtn) {
    

    sunBtn.addEventListener('click', () => {
      document.body.classList.add('light-mode'); 
      moonBtn.classList.remove('active-theme');    
      sunBtn.classList.add('active-theme');      
      moonBtn.style.color = '#888';                
    });

    moonBtn.addEventListener('click', () => {
      document.body.classList.remove('light-mode');    
      
      sunBtn.classList.remove('active-theme');     
      moonBtn.classList.add('active-theme');      
      sunBtn.style.color = '#888';              
    });
    
  }
});


//swipper
if (document.querySelector('.mySwiper')){
const swiper = new Swiper('.mySwiper', {
  
    loop: true,
    watchOverflow: true,
     observer: true,         
    observeParents: true, 
     rewind: false, 
    pagination: {
        el: '.swiper-pagination',
        clickable: true, 
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    }
});

}


//calculator
const buttonscalc=document.querySelectorAll('.buttons-calc')
// // getbuttoncalc.addEvenet
if (buttonscalc.length > 0){
const result=document.getElementById("result")
buttonscalc.forEach((btn)=>{

btn.addEventListener("click",(e)=>{
let valueinput = e.target.innerText;
if (valueinput === "×") valueinput = "*";
if (valueinput === "÷") valueinput = "/";

// // valueinput === "C"
// //   ? result.value = ""
// //   : valueinput === "="
// //     ? result.value = eval(result.value)
// //     : result.value += valueinput;

// //     console.log(result.value);


if (valueinput === "C") {
  ClearResult()
}

else if (valueinput === "=") {
calculate()}
else if(valueinput === "Del"){
deleteOneChar()

}

else {
  result.value += valueinput;
}

}
)

})

function ClearResult(){
  result.value = "";

}
function calculate(){

	  try {
    result.value = eval(result.value);
  } catch (error) {
    result.value = "error";
  }
}

function deleteOneChar(){
let currentcontent=result.value;
	result.value = currentcontent.substring(0, currentcontent.length-1) 
}
}
//encalculator 

// contact page
const form=document.getElementById('form')
const Nameinput=document.getElementById('Nameinput')
const EmailInput=document.getElementById('EmailInput')
const TextArea=document.getElementById('TextArea')
const successMessage=document.getElementById('successMessage')

if(form){

	if (sessionStorage.getItem('formSubmitted')==='true'){

		successMessage.classList.remove('d-none')
			setTimeout(()=>{
	 successMessage.classList.add('d-none');
	  sessionStorage.removeItem('formSubmitted');
},2000)
	}
form.addEventListener('submit',(e)=>{

		let error=false;

		function validate(forminput,setforminput){

if(setforminput){

forminput.classList.add('is-invalid')
forminput.classList.remove('is-valid')
		error=true;
}else{

	forminput.classList.remove('is-invalid')
	forminput.classList.add('is-valid')

}
		}

		validate(Nameinput,Nameinput.value.trim().length<3 )

		validate(EmailInput,EmailInput.value.trim().length ==='')

		validate(TextArea,TextArea.value.trim().length<10 )

if(error){
		e.preventDefault()

}else{
	// setTimeout(()=>{
	// successMessage.classList.remove('d-none')
	// },4000)
	   sessionStorage.setItem('formSubmitted', 'true');
}
})
Nameinput.focus();
}
//end contact page 

//product 
const inputcount=document.querySelectorAll(".input-count")
const minaus=document.querySelectorAll(".minausbtn")
const plus=document.querySelectorAll(".plusbtn")
  
if (minaus.length > 0 && plus.length > 0) {
for (let index = 0; index < plus.length; index++) {
plus[index].addEventListener('click',(e)=>
{


let count=parseInt(inputcount[index].value)  ;

   ++count;


inputcount[index].value = count;
  


})
}
for (let index = 0; index < minaus.length; index++) {


  
minaus[index].addEventListener('click',(e)=>
{


let count=parseInt(inputcount[index].value)  ;
if(count>1){
--count;}


inputcount[index].value = count;
  


})
}
}
//end product

//blog
const customModal = document.getElementById('customModal');
const modalTitle = document.getElementById('customModalTitle');
const modalBody = document.getElementById('customModalBody');
const closeBtn = document.querySelector('.close-modal-btn');
const btntoggleblog = document.querySelectorAll('.btn.btn-custom.blog');
if (btntoggleblog.length > 0 && customModal){
btntoggleblog.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        const currentBtn = e.currentTarget;
        
        const cardBody = currentBtn.closest('.card-body'); 
    
        const currentTitleElement = cardBody.querySelector('.card-title');
        const currentTextElement = cardBody.querySelector('.card-text.blog');
        

            const titleText = currentTitleElement.innerText;
            const fullBlogText = currentTextElement.innerText;
            
            //
            modalTitle.innerText = titleText;
            modalBody.innerText = fullBlogText;
            
   
            customModal.style.display = "block";

    });
});
closeBtn.addEventListener('click', () => {
    customModal.style.display = "none";
});
window.addEventListener('click', (e) => {
    if (e.target === customModal) {
        customModal.style.display = "none";
    }
});
}



