function addContactCard(contact) {
    // Main contact card
    var card = document.createElement("div");
    card.className = "contact-card p-3 mb-3";

    card.innerHTML =`

  <div class="d-flex align-items-center gap-3 mb-3">
    <img src="./img/profile.jpg" class="contact-img">

    <div class="w-100">
      <h5 class="mb-1 fw-bold">شَهَد علي</h5>

      <div class="d-flex align-items-center text-muted gap-2">
        <i class="fa-solid fa-phone text-primary"></i>
        <span>01280271486</span>
      </div>
    </div>
  </div>

  <hr>


  <div class="d-flex align-items-center gap-2 mb-2">
    <div class="icon-box purple"><i class="fa-solid fa-envelope"></i></div>
    <span class="text-muted">shhdai563@gmail.com</span>
  </div>

  <div class="d-flex align-items-center gap-2 mb-2">
    <div class="icon-box green"><i class="fa-solid fa-location-dot"></i></div>
    <a href="#" class="text-decoration-none">https://pin.it/4RUYBknk1</a>
  </div>

  <hr>

  <div class="d-flex align-items-center justify-content-between">

    <div class="d-flex gap-2">
      <div class="bottom-icon green"><i class="fa-solid fa-phone"></i></div>
      <div class="bottom-icon purple"><i class="fa-solid fa-envelope"></i></div>
    </div>

    <div class="d-flex gap-3 text-muted fs-5">
      <i class="fa-regular fa-star"></i>
      <i class="fa-regular fa-heart"></i>
      <i class="fa-solid fa-pen"></i>
      <i class="fa-solid fa-trash"></i>
    </div>

  </div>

</div>`

    contactsContainer.appendChild(card);

    // Sidebar: Favorite
    if(contact.favorite) {
        var favCard = document.createElement("div");
        favCard.className = "mb-2";
        favCard.textContent = contact.name + " ("+contact.phone+")";
        favContainer.appendChild(favCard);
    }

    // Sidebar: Emergency
    if(contact.emergency) {
        var emCard = document.createElement("div");
        emCard.className = "mb-2";
        emCard.textContent = contact.name + " ("+contact.phone+")";
        emContainer.appendChild(emCard);
    }
}
