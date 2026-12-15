$(function () {
  let adet = 0;
  let toplam = 0;

  function guncelle() {
    $('#adet').text(adet);
    $('#toplam').text(toplam);
  }

  $('.ekle').on('click', function () {
    const kart = $(this).closest('.kart');
    kart.addClass('secili');
    adet++;
    toplam += kart.data('fiyat');
    guncelle();
  });

  $('#temizle').on('click', function () {
    adet = 0;
    toplam = 0;
    $('.kart').removeClass('secili');
    guncelle();
  });

  $('.filtre').on('click', function () {
    const secim = $(this).data('kategori');
    $('.filtre').removeClass('aktif');
    $(this).addClass('aktif');
    $('.kart').hide();
    if (secim === 'hepsi') {
      $('.kart').fadeIn(300);
    } else {
      $('.kart[data-kategori="' + secim + '"]').fadeIn(300);
    }
  });

  $('.detay-dugme').on('click', function () {
    $(this).siblings('.detay').slideToggle(200);
  });
});
