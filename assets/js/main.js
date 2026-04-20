/**
* 最大幅に基づいてviewport設定を切り替える関数。
* @function
* @param {number} maxWidth - viewportを固定する際の最大幅
*/
const switchViewport = (maxWidth) => {
  const viewport = document.querySelector('meta[name="viewport"]');
  const value =
    window.outerWidth > maxWidth
      ? "width=device-width,initial-scale=1"
      : `width=${maxWidth}`;
  if (viewport.getAttribute("content") !== value) {
    viewport.setAttribute("content", value);
  }
};
addEventListener("resize", () => switchViewport(375));
switchViewport(375);



// ハンバーガーメニュー
document.addEventListener("DOMContentLoaded", () => {
  //定義
  const drawerIcon = document.querySelector('.p-drawer__icon');
  const drawer = document.querySelector('.p-drawer');
  const drawerNavItem = document.querySelectorAll('.p-drawer__body a[href^="#"]');
  const headerHeight = document.querySelector('.p-header').offsetHeight;
  const breakpoint = 768;
  let isMenuOpen = false;
  let isMenuOpenAtBreakpoint = false;

  //メニューを開くアニメーション
  const openMenu = () => {
    if (!drawer.classList.contains("js-show")) {
      drawer.classList.add("js-show");
      drawerIcon.classList.add("js-show");
    }
  }

  //メニューを閉じるアニメーション
  const closeMenu = () => {
    if (drawer.classList.contains("js-show")) {
      drawer.classList.remove("js-show");
      drawerIcon.classList.remove("js-show");
      isMenuOpen = false;
    }
  }

  //メニューの開閉動作
  const toggleMenu = () => {
    if (!drawer.classList.contains("js-show")) {
      openMenu();
    } else {
      closeMenu();
    }
  };

  //リサイズ処理
  const handleResize = () => {
    const bp = breakpoint;
    const windowWidth = window.innerWidth;
    if (windowWidth > bp && isMenuOpenAtBreakpoint) {
      closeMenu();
    } else if (windowWidth <= bp && drawer.classList.contains("js-show")) {
      isMenuOpenAtBreakpoint = true;
    }
  };

  //メニュー外クリック処理
  const clickOuter = (event) => {
    if (drawer.classList.contains("js-show") && !drawer.contains(event.target) && isMenuOpen) {
      closeMenu();
    } else if (drawer.classList.contains("js-show") && !drawer.contains(event.target)) {
      isMenuOpen = true;
    }
  }

  //該当箇所までスクロール
  const linkScroll = (target) => {
    if (target) {
      const targetPosition = target.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = targetPosition - headerHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  }

  //ヘッダーアイコン クリック時
  drawerIcon.addEventListener("click", toggleMenu);
  //画面幅リサイズ時
  window.addEventListener("resize", handleResize);
  //メニュー外クリック時
  document.addEventListener("click", clickOuter);
  //ページ内リンクナビメニュー クリック時
  drawerNavItem.forEach(item => {
    item.addEventListener("click", event => {
      event.preventDefault();
      closeMenu();
      const targetItem = document.querySelector(item.getAttribute("href"));
      linkScroll(targetItem);
    });
  });
});


//アコーディオンメニュー
$('.p-faq__list > .p-faq__question').on('click', function() {

  // $('.p-faq__question').removeClass('is_open');
  // $('.p-faq__question').next().slideUp();

  if($(this).hasClass('is_open')) {
    $(this).removeClass('is_open');
    $(this).next().slideUp();
  } else {
  $(this).addClass('is_open');
  $(this).next().slideDown();
  }
});


//メガメニュー　

jQuery(function($) {
  $('.mega-menu').on('click', function() {
    if ($(this).hasClass('js-show')) {
      // メニューが開いている状態 ===================
      // 全てのメニューを非表示にして js-activeを消す
      $('.Js-mega-menu').hide();
      $('.mega-menu').removeClass('js-show');
      $('.Js-bg').removeClass('js-show');

      // 背景スクロールできるようにする
      $('body').css('overflow', 'visible');
      // ========================================
    } else {
      // メニューが閉じている状態 ===================
      // 全てのメニューを非表示にして js-activeを消す
      $('.Js-mega-menu').hide();
      $('.mega-menu').removeClass('js-show');

      // クリックしたものに該当しているメニューを出現してjs-activeをつける
      $($(this).attr('mega-menu')).fadeIn();
      $(this).addClass('js-show');
      $('.Js-bg').addClass('js-show');

      // 背景スクロールできないようにする
      $('body').css('overflow', 'hidden');
      // ========================================
    }
    return false;
  });

  $(document).on('click', function(event) {
    var target = $(event.target);
    // 該当箇所以外をクリックした場合
    if (target.closest('.Js-mega-menu').length == 0) {
      // メガメニュー消したりスクロールができるようにする
      $('.Js-bg').removeClass('js-show');
      $('.Js-mega-menu').hide();
      $('.mega-menu').removeClass('js-show');
      $('body').css('overflow', 'visible');
    }
  });
});

window.addEventListener('load',function(){
  gsap.registerPlugin(ScrollTrigger);
 
   //見出しの文字が下から出現
   const underTextItems = document.querySelectorAll('.c-heading__Lv2');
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

    //カードの文字が右からから出現
   const slideLeftImage = document.querySelectorAll('.p-voice__card');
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
  });

   //カードの文字が右からから出現2
   const slideLeftImage = document.querySelectorAll('.p-benefit__card');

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

       //カードの文字が右からから出現2
   const slideLeftImage2 = document.querySelectorAll('.p-how-to-use__card');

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


       //カードの文字が下からから出現
   const slideUpImage = document.querySelectorAll('.p-solution__item');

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

           //カードの文字が下からから出現2
   const slideUpImage2 = document.querySelectorAll('.p-feature__item');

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

              //カードの文字が下からから出現3
   const slideUpImage3 = document.querySelectorAll('.p-realization__card');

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

                  //カードの文字が下からから出現3
   const slideUpImage4 = document.querySelectorAll('.p-realization__image');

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

     //カードの文字が右から出現3
   const slideRightImage = document.querySelectorAll('.p-realization__text-content');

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

      const slideUpImage5 = document.querySelectorAll('.p-realization__imageItem');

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

        //キャッチコピーの出現アニメーション
document.addEventListener("DOMContentLoaded", () => {
  
  const mainText = document.querySelectorAll(".p-fv__title span");
  const mainText2 = document.querySelector(".p-fv__text span");

  
  mainText.forEach((element, index) => {
    element.style.animationDelay = `${index * 0.2}s`;
    element.classList.add('is-active');
   
  });
  setTimeout(() => {
    mainText2.classList.add('is-active');
  }, 500);
  
});

    //マウスカーソルが上に乗ったら画像を大きくする
    const container = document.querySelector('.img-container1');
const image = document.querySelector('.img-base1');
const magnifier = document.querySelector('.img-magnifier1');
const magnifiedImage = magnifier.querySelector('img');

// マウスが画像上に入ったとき
container.addEventListener('mouseenter', () => {
  magnifier.style.display = 'block';
});

// マウスが画像から離れたとき
container.addEventListener('mouseleave', () => {
  magnifier.style.display = 'none';
});

// マウスの動きに応じてルーペを動かす
container.addEventListener('mousemove', (e) => {
  const rect = image.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  // ルーペの位置を更新
  const magnifierSize = magnifier.offsetWidth / 4;
  magnifier.style.left = `${x - magnifierSize}px`;
  magnifier.style.top = `${y - magnifierSize}px`;

  // 拡大画像の位置を更新
  const scale = magnifiedImage.offsetWidth / image.offsetWidth;
  magnifiedImage.style.left = `${-x * scale + magnifierSize}px`;
  magnifiedImage.style.top = `${-y * scale + magnifierSize}px`;
});

    //マウスカーソルが上に乗ったら画像を大きくする
    const container2 = document.querySelector('.img-container2');
const image2 = document.querySelector('.img-base2');
const magnifier2 = document.querySelector('.img-magnifier2');
const magnifiedImage2 = magnifier2.querySelector('img');

// マウスが画像上に入ったとき
container2.addEventListener('mouseenter', () => {
  magnifier2.style.display = 'block';
});

// マウスが画像から離れたとき
container2.addEventListener('mouseleave', () => {
  magnifier2.style.display = 'none';
});

// マウスの動きに応じてルーペを動かす
container2.addEventListener('mousemove', (e) => {
  const rect = image2.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  // ルーペの位置を更新
  const magnifierSize = magnifier2.offsetWidth / 4;
  magnifier2.style.left = `${x - magnifierSize}px`;
  magnifier2.style.top = `${y - magnifierSize}px`;

  // 拡大画像の位置を更新
  const scale = magnifiedImage2.offsetWidth / image2.offsetWidth;
  magnifiedImage2.style.left = `${-x * scale + magnifierSize}px`;
  magnifiedImage2.style.top = `${-y * scale + magnifierSize}px`;
});


  
  



