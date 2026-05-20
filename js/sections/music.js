$(document).on("click", "#musicToggle", function () {
  const music = document.getElementById("bgMusic");

  if (music.paused) {
    music.play();

    $(this).addClass("active");
  } else {
    music.pause();

    $(this).removeClass("active");
  }
});
