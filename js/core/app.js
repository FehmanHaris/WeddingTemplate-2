$(window).on("load", function () {
  setTimeout(() => {
    $("#loader").addClass("hide");
  }, 1500);
});

$(document).ready(function () {
  loadSections();
  initAnimations();
  createConfetti();

  $(document).on("click", ".floating-nav button", function () {
    const target = $(this).data("scroll");
    $("html, body").animate(
      {
        scrollTop: $(target).offset().top,
      },
      800,
    );
  });
});

function loadSections() {
  $("#hero").load("sections/hero.html");
  $("#couple").load("sections/couple.html");
  $("#countdown").load("sections/countdown.html");
  $("#events").load("sections/events.html");
  $("#gallery").load("sections/gallery.html");
  $("#wishes").load("sections/wishes.html");
  $("#footer").load("sections/footer.html");
}

function initAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  });

  document.querySelectorAll(".fade-up").forEach((item) => {
    observer.observe(item);
  });
}

function createConfetti() {
  for (let i = 0; i < 80; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.animationDuration = Math.random() * 3 + 2 + "s";
    document.body.appendChild(confetti);
    setTimeout(() => {
      confetti.remove();
    }, 5000);
  }
}
