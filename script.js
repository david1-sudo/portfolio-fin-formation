const texte=document.querySelector(".couleur")
function defiletexte(){
    position-=1
    texte.computedStyleMap.transform='translateX(&{posiyion}px'
    if (position<-texte.scrollWidth){
        position=texte.offsetwidth;

    }
    requestAnimationFrame(defiletexte);
}