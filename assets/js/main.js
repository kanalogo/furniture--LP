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
  loopeOnAnimation();

});


  
  



