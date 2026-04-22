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

  function DrawerMenu() {
    if (drawerIcon && drawer) {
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
};
  };


        //キャッチコピーの出現アニメーション

  function FirstViewAnimation() {
  
  const mainText = document.querySelectorAll(".p-fv__title span");
  const mainText2 = document.querySelector(".p-fv__text span");

  if (mainText && mainText2) {
  mainText.forEach((element, index) => {
    element.style.animationDelay = `${index * 0.2}s`;
    element.classList.add('is-active');
   
  });
  setTimeout(() => {
    mainText2.classList.add('is-active');
  }, 500);
};
  };
  



function loopeOnAnimation() {
    //マウスカーソルが上に乗ったら画像を大きくする
    const container = document.querySelector('.img-container1');
const image = document.querySelector('.img-base1');
const magnifier = document.querySelector('.img-magnifier1');
const magnifiedImage = magnifier.querySelector('img');


if (container && image && magnifier && magnifiedImage) {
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
};

    //マウスカーソルが上に乗ったら画像を大きくする
    const container2 = document.querySelector('.img-container2');
const image2 = document.querySelector('.img-base2');
const magnifier2 = document.querySelector('.img-magnifier2');
const magnifiedImage2 = magnifier2.querySelector('img');

// マウスが画像上に入ったとき
if (container2 && image2 && magnifier2 && magnifiedImage2) {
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
};
};



 // ページの読み込みが完了したらアニメーションを実行
document.addEventListener("DOMContentLoaded", () => {

  FirstViewAnimation();
  DrawerMenu();
  loopeOnAnimation();

});


  
  



