window.addEventListener('load',function(){
  gsap.registerPlugin(ScrollTrigger);
  animateOnScroll1();
  animateOnScroll2();
  animateOnScroll3();
  animateOnScroll4();
  animateOnScroll5();

});
 


 //gsapとScrollTriggerを使用して、スクロールに合わせて要素がアニメーションするように関数化する


  function animateOnScroll1() {
   //見出しの文字が下から出現
   const underTextItems = document.querySelectorAll('.c-heading__Lv2');
   if (underTextItems) {
   underTextItems.forEach(item => {
     ScrollTrigger.create({
       trigger: item,
       start: "top 70%", // 要素が上部から70%の位置で発火
       onEnter: () => {
         // 要素内に入ったら、js-showクラスをつける
         item.classList.add("is-active");
       }
     });
   });
  };

    //カードの文字が右からから出現
   const slideLeftImage = document.querySelectorAll('.p-voice__card');
   if (slideLeftImage) {
   slideLeftImage.forEach(item => {
       ScrollTrigger.create({
         trigger: item,
         start: "top 70%", // 要素が上部から70%の位置で発火
         end: "top 70%",
         onEnter: () => {
           // 要素内に入ったら、js-showクラスをつける
           item.classList.add("is-active");
         },
       
       });
      });
    };
  };
  


   //カードの文字が右からから出現2
   function animateOnScroll2() {
   const slideLeftImage = document.querySelectorAll('.p-benefit__card');
   if (slideLeftImage) {
   setTimeout(() => {
    
   
   slideLeftImage.forEach((item, index) => {
       ScrollTrigger.create({
         trigger: item,
         start: "top 70%", // 要素が上部から70%の位置で発火
         end: "top 70%",
         onEnter: () => {
           // 要素内に入ったら、js-showクラスをつける
           item.classList.add("is-active");
           item.style.animationDelay = `${index * 0.1}s`; 
         },
       
       });
     
      });
    }, 1000);
  };

       //カードの文字が右からから出現2
   const slideLeftImage2 = document.querySelectorAll('.p-how-to-use__card');
   if (slideLeftImage2) {
   setTimeout(() => {
    
   
   slideLeftImage2.forEach((item, index) => {
       ScrollTrigger.create({
         trigger: item,
         start: "top 70%", // 要素が上部から70%の位置で発火
         end: "top 70%",
         onEnter: () => {
           // 要素内に入ったら、js-showクラスをつける
           item.classList.add("is-active");
           item.style.animationDelay = `${index * 0.2}s`; 
         },
       
       });
     
      });
    }, 1000);
  };
};


       //カードの文字が下からから出現
   function animateOnScroll3() {
   const slideUpImage = document.querySelectorAll('.p-solution__item');
   if (slideUpImage) {
   setTimeout(() => {
    
   
   slideUpImage.forEach((item, index) => {
       ScrollTrigger.create({
         trigger: item,
         start: "top 70%", // 要素が上部から70%の位置で発火
         end: "top 70%",
         onEnter: () => {
           // 要素内に入ったら、js-showクラスをつける
           item.classList.add("is-active");
           item.style.animationDelay = `${index * 0.2}s`; 
         },
       
       });
     
      });
    }, 1000);
  };

           //カードの文字が下からから出現2
   const slideUpImage2 = document.querySelectorAll('.p-feature__item');
   if (slideUpImage2.length > 0) {
   setTimeout(() => {
    
   
   slideUpImage2.forEach((item, index) => {
       ScrollTrigger.create({
         trigger: item,
         start: "top 100%", // 要素が上部から70%の位置で発火
         end: "top 100%",
         onEnter: () => {
           // 要素内に入ったら、js-showクラスをつける
           item.classList.add("is-active");
           item.style.animationDelay = `${index * 0.2}s`; 
         },
       
       });
     
      });
    }, 1000);
  }
};

              //カードの文字が下からから出現3
   function animateOnScroll4() {
   const slideUpImage3 = document.querySelectorAll('.p-realization__card');
   if (slideUpImage3.length > 0) {
   setTimeout(() => {
    
   
   slideUpImage3.forEach((item, index) => {
       ScrollTrigger.create({
         trigger: item,
         start: "top 70%", // 要素が上部から70%の位置で発火
         end: "top 70%",
         onEnter: () => {
           // 要素内に入ったら、js-showクラスをつける
           item.classList.add("is-active");
           item.style.animationDelay = `${index * 0.2}s`; 
         },
       
       });
     
      });
    }, 1000);
  };

                  //カードの文字が下からから出現3
   const slideUpImage4 = document.querySelectorAll('.p-realization__image');
   if (slideUpImage4.length > 0) {
     slideUpImage4.forEach((item, index) => {
       ScrollTrigger.create({
         trigger: item,
         start: "top 70%", // 要素が上部から70%の位置で発火
         end: "top 70%",
         onEnter: () => {
           // 要素内に入ったら、js-showクラスをつける
           item.classList.add("is-active");
          
         },
       
       });
     
      });
    };
  };

     //カードの文字が右から出現3
     function animateOnScroll5() {
   const slideRightImage = document.querySelectorAll('.p-realization__text-content');
   if (slideRightImage.length > 0) {
   slideRightImage.forEach((item, index) => {
     ScrollTrigger.create({
       trigger: item,
       start: "top 70%", // 要素が上部から70%の位置で発火
       end: "top 70%",
       onEnter: () => {
         // 要素内に入ったら、js-showクラスをつける
         item.classList.add("is-active");
        
       },
     
     });
   
    });
  };

      const slideUpImage5 = document.querySelectorAll('.p-realization__imageItem');
      if (slideUpImage5.length > 0) {
      slideUpImage5.forEach((item, index) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 70%", // 要素が上部から70%の位置で発火
          end: "top 70%",
          onEnter: () => {
            // 要素内に入ったら、js-showクラスをつける
            item.classList.add("is-active");
            item.style.animationDelay = `${index * 0.3}s`; 
          },
        
        });
      
       });
      };

        //スクロールに合わせて後ろの画像が動く
       gsap.utils.toArray('.js-parallax').forEach(wrap => {
        const y = wrap.getAttribute('data-y') || -160;
        gsap.to(wrap, {
          y: y,    
          scrollTrigger: {
            trigger: wrap,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          }
        });
      });
    };


    


