function toggleMenu() {
    const menu = document.querySelector(".menu");
    menu.classList.toggle("active");
  }

var more = document.querySelector("#click");
more.addEventListener("click",function(){
  more.innerHTML = ""
  more.style = "";

});

var moreimg = document.querySelector("#more");
moreimg.addEventListener("click",function(){
  moreimg.innerHTML = " ";
  moreimg.style = "";

});


 


  gsap.from("nav .school-logo ", {
    opacity : 0,  
   
    duration : 0.5,  // kitne time tak
    delay : 0.5,   //let yaa thodi dar baad aana 
    y : -20,    // y row me
     // x row me 
    stagger : 1, //1 -1 karke aate hai text

  })

  gsap.from("nav .menu",{
opacity : 0,
duration : 0.5,
delay : 0.5,
y : -20,
stagger : 1,

  })

  gsap.from(".left-box",{
    opacity : 0,
duration : 0.5,
delay : 0.5,
scale : 0,
  })



  gsap.from(".page2",{
    transform : "translateX(-105%)",
    scrollTrigger : {
        trigger : ".box",
        scroller : "body",  
        // markers : true,         //marker aa jave hai kab start hove kab band hove 
        start : "top 150%",   //jha se start hove hai bija 
        end : "top -150%",     
        scrub : 2,              //smoot ho jave hai 
        pin : true,
    }
    })

    gsap.from(".first ",{
   
      duration : 0.3,
      delay : 0.4,
      stagger : 0.25,
      
      opacity : 0,
      scrollTrigger : {
       trigger: ".page2",
   scroller : "body",
   start : "top -20%",
   scrub : 1,
 
   
      }
     
     
   })
    gsap.from(".page4 img",{
   
      duration : 0.3,
      delay : 0.4,
      stagger : 0.25,
      
      opacity : 0,
      scrollTrigger : {
       trigger: ".page3",
   scroller : "body",
   start : "top -50%",
   scrub : 1,
   
 
   
      }
     
     
   })
    gsap.from(".star",{
   
      duration : 0.3,
      delay : 0.4,
      // stagger : 0.25,
      scale : 0,
      
      opacity : 0,
      scrollTrigger : {
       trigger: ".text",
   scroller : "body",
   start : "top 90%",
   scrub : 1,
   marker  : true,
 
   
      }
     
     
   })