// Smooth scrolling for navigation

document.querySelectorAll('nav a').forEach(link => {

    link.addEventListener('click', function(e) {

        if(this.getAttribute('href').startsWith("#")){

            e.preventDefault();

            document.querySelector(this.getAttribute('href'))
                .scrollIntoView({
                    behavior:'smooth'
                });

        }

    });

});


// Header shadow while scrolling

window.addEventListener("scroll",function(){

    const header=document.querySelector("header");

    if(window.scrollY>50){

        header.style.boxShadow="0 10px 20px rgba(0,0,0,.15)";

    }

    else{

        header.style.boxShadow="0 3px 10px rgba(0,0,0,.08)";

    }

});

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}

else{

topBtn.style.display="none";

}

});

topBtn.onclick=function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

}