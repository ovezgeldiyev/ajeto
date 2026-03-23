$(function () {
  $(".detail__inner-slider").slick({
    dots: true,
    infinite: true,
    centerMode: false,
    arrows: false,
    speed: 600,
    slidesToShow: 2,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 540,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  });
});
