$(document).on("submit", "#wishForm", function (e) {
  e.preventDefault();

  const name = $("#guestName").val();
  const wish = $("#guestWish").val();

  const card = `
        <div class="wish-card fade-up">
            <h4>${name}</h4>
            <p>${wish}</p>
        </div>
    `;

  $("#wishList").prepend(card);

  $("#wishForm")[0].reset();
});
