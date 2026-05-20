function formatNumber(number) {
  return number < 10 ? `0${number}` : number;
}

function scrollToSection(id) {
  $("html, body").animate(
    {
      scrollTop: $(id).offset().top,
    },
    800,
  );
}

function debounce(func, wait) {
  let timeout;

  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };

    clearTimeout(timeout);

    timeout = setTimeout(later, wait);
  };
}
