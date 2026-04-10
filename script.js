//gestion du texte
const textes=["DEVELOPPEUR WEB","PROGRAMMEUR"]
let i=0
setInterval(()=>{
    i=i+1
    if(i>=textes.length){
        i=0
    }
    document.getElementById("message").innerHTML=textes[i];

},3000)
//gestion de la souris
const trace=document.createElement('div')
trace.classList.add('trace');
document.body.appendChild(trace)

document.addEventListener("mousemove",function(event){
    trace.style.left=event.clientX+'px';
    trace.style.top=event.clientY+'px';
})
//gestion du formulaire
const envoyer=document.querySelector(".envoyer")
const nom=document.querySelector(".input1")
nom.addEventListener("input",()=>{
    console.log(nom.value);
});
const email=document.querySelector(".input2")
email.addEventListener("input",()=>{
    console.log(email.value);
});
const message=document.querySelector(".input3")
message.addEventListener("input",()=>{
    console.log(message.value);
});
const form=document.querySelector("#form")
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    console.log("formulaire envoyé");
})