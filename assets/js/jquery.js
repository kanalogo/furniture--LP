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
      $($(this).attr('data-mega-menu')).fadeIn();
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

