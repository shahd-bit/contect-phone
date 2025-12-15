var openFormBtn = document.getElementById("openFormBtn");
var formOverlay = document.getElementById("formOverlay");
var cancelBtn = document.getElementById("cancelBtn");
var imageInput = document.getElementById("contactImage");
var previewImage = document.getElementById("previewImage");
var saveBtn = document.getElementById("saveBtn");
var categorySelect = document.getElementById("category");
var contactsContainer = document.getElementById("contactsContainer");
var noContacts = document.getElementById("noContacts");
var favoriteInput = document.getElementById("favorite");
var emergencyInput = document.getElementById("emergency");
var totalCount = document.getElementById("totalCount");
var favoriteCount = document.getElementById("favoriteCount");
var emergencyCount = document.getElementById("emergencyCount");
var searchInput = document.getElementById("searchInput");

var nameInput = document.querySelector("input[placeholder='Full Name']");
var phoneInput = document.querySelector("input[placeholder='Phone Number']");

var nameError = document.createElement("div");
nameError.className = "text-danger small mt-1";
nameInput.parentNode.insertBefore(nameError, nameInput.nextSibling);

var phoneError = document.createElement("div");
phoneError.className = "text-danger small mt-1";
phoneInput.parentNode.insertBefore(phoneError, phoneInput.nextSibling);

var contactsData = JSON.parse(localStorage.getItem("contacts")) || [];
var editIndex = null;

openFormBtn.onclick = function () {
  editIndex = null;
  saveBtn.textContent = "Save Contact";
  resetForm();
  formOverlay.style.display = "flex";
};

cancelBtn.onclick = function () {
  formOverlay.style.display = "none";
};

function resetForm() {
  var inputs = document.querySelectorAll("#contactForm input, #contactForm textarea");
  for (var i = 0; i < inputs.length; i++) {
    inputs[i].value = "";
  }
  favoriteInput.checked = false;
  emergencyInput.checked = false;
  categorySelect.selectedIndex = 0;
  previewImage.src = "https://via.placeholder.com/120";
  nameError.textContent = "";
  phoneError.textContent = "";
}

function updateCounters() {
  var total = contactsData.length;
  var favs = 0;
  var emgs = 0;

  for (var i = 0; i < contactsData.length; i++) {
    if (contactsData[i].favorite) favs++;
    if (contactsData[i].emergency) emgs++;
  }

  totalCount.textContent = total;
  favoriteCount.textContent = favs;
  emergencyCount.textContent = emgs;
}

function saveToLocalStorage() {
  localStorage.setItem("contacts", JSON.stringify(contactsData));
}

function openEditForm(contact) {
  editIndex = contactsData.indexOf(contact);
  if (editIndex === -1) return;

  document.querySelector("input[placeholder='Full Name']").value = contact.name;
  document.querySelector("input[placeholder='Address']").value = contact.address;
  document.querySelector("input[placeholder='Phone Number']").value = contact.phone;
  document.querySelector("input[placeholder='Email Address']").value = contact.email;
  previewImage.src = contact.image;
  categorySelect.value = contact.category || "";
  favoriteInput.checked = contact.favorite;
  emergencyInput.checked = contact.emergency;

  saveBtn.textContent = "Update Contact";
  formOverlay.style.display = "flex";
  nameError.textContent = "";
  phoneError.textContent = "";
}

function toggleFavorite(contact, card, btn) {
  contact.favorite = !contact.favorite;

  btn.classList.toggle("fa-solid", contact.favorite);
  btn.classList.toggle("fa-regular", !contact.favorite);
  btn.classList.toggle("text-warning", contact.favorite);

  var starIcon = card.querySelector(".favorite-on-img");

  if (contact.favorite && !starIcon) {
    var star = document.createElement("i");
    star.className = "fa-solid fa-star text-warning favorite-on-img";
    card.querySelector(".position-relative").appendChild(star);
  } else if (!contact.favorite && starIcon) {
    starIcon.remove();
  }

  saveToLocalStorage();
  updateCounters();
  renderSideContacts();
}

function toggleEmergency(contact, card, btn) {
  contact.emergency = !contact.emergency;

  btn.classList.toggle("fa-solid", contact.emergency);
  btn.classList.toggle("fa-regular", !contact.emergency);
  btn.classList.toggle("text-danger", contact.emergency);

  var heartIcon = card.querySelector(".emergency-on-img");

  if (contact.emergency && !heartIcon) {
    var heart = document.createElement("i");
    heart.className = "fa-solid fa-heart text-danger emergency-on-img";
    card.querySelector(".position-relative").appendChild(heart);
  } else if (!contact.emergency && heartIcon) {
    heartIcon.remove();
  }

  saveToLocalStorage();
  updateCounters();
  renderSideContacts();
}

function deleteContact(contact) {
  var newData = [];

  for (var i = 0; i < contactsData.length; i++) {
    if (contactsData[i] !== contact) {
      newData[newData.length] = contactsData[i];
    }
  }

  contactsData = newData;
  saveToLocalStorage();
  renderContacts();
}

saveBtn.onclick = function () {
  var name = nameInput.value.trim();
  var phone = phoneInput.value.trim();
  var address = document.querySelector("input[placeholder='Address']").value.trim();
  var email = document.querySelector("input[placeholder='Email Address']").value.trim();
  var category = categorySelect.value;

  removeError(nameInput);
  removeError(phoneInput);

  var hasError = false;

  if (name.length < 4) {
    showError(nameInput, "Name must be at least 4 characters!");
    hasError = true;
  }

  var egyptPhonePattern = /^(010|011|012|015)[0-9]{8}$/;
  if (!egyptPhonePattern.test(phone)) {
    showError(phoneInput, "Enter valid Egyptian phone number");
    hasError = true;
  }

  if (hasError) return;

  var newContact = {
    name: name,
    address: address,
    phone: phone,
    email: email,
    image: previewImage.src,
    category: category !== "Choose..." ? category : "",
    favorite: favoriteInput.checked,
    emergency: emergencyInput.checked
  };

  if (editIndex !== null) {
    contactsData[editIndex] = newContact;
    editIndex = null;
    Swal.fire({ icon: "success", title: "Contact Updated!", showConfirmButton: false, timer: 1200 });
  } else {
    contactsData[contactsData.length] = newContact;
    Swal.fire({ icon: "success", title: "Contact Saved!", showConfirmButton: false, timer: 1200 });
  }

  saveToLocalStorage();
  renderContacts();
  resetForm();
  saveBtn.textContent = "Save Contact";
  formOverlay.style.display = "none";
};

function showError(input, message) {
  var error = document.createElement("div");
  error.className = "text-danger small mt-1";
  error.innerText = message;

  if (!input.nextElementSibling || !input.nextElementSibling.classList.contains("text-danger")) {
    input.parentNode.insertBefore(error, input.nextSibling);
  }
}

function removeError(input) {
  if (input.nextElementSibling && input.nextElementSibling.classList.contains("text-danger")) {
    input.nextElementSibling.remove();
  }
}

searchInput.addEventListener("input", function () {
  var query = this.value.toLowerCase().trim();
  var filtered = [];

  for (var i = 0; i < contactsData.length; i++) {
    var c = contactsData[i];
    if (
      c.name.toLowerCase().indexOf(query) !== -1 ||
      c.phone.indexOf(query) !== -1 ||
      (c.email && c.email.toLowerCase().indexOf(query) !== -1)
    ) {
      filtered[filtered.length] = c;
    }
  }

  renderContacts(filtered);
});

function renderContacts(list) {
  var displayList = list || contactsData;
  contactsContainer.innerHTML = "";

  if (displayList.length === 0) {
    contactsContainer.classList.add("d-none");
    noContacts.style.display = "block";
    return;
  }

  contactsContainer.classList.remove("d-none");
  noContacts.style.display = "none";

  var html = "";

  for (var i = 0; i < displayList.length; i++) {
    var c = displayList[i];

    html +=
      '<div class="col-12 col-md-6">' +
      '<div class="contact-card p-3 h-100 position-relative">' +
      '<div class="d-flex align-items-center gap-3 mb-3 position-relative">' +
      '<div>' +
      '<img src="' + c.image + '" class="contact-img">' +
      (c.favorite ? '<i class="fa-solid fa-star text-warning favorite-on-img"></i>' : '') +
      (c.emergency ? '<i class="fa-solid fa-heart text-danger emergency-on-img"></i>' : '') +
      '</div>' +
      '<div class="w-100">' +
      '<h5 class="fw-bold mb-1">' + c.name + '</h5>' +
      '<div class="d-flex gap-2 text-muted">' +
      '<i class="fa-solid fa-phone text-primary"></i>' +
      '<span>' + c.phone + '</span>' +
      '</div>' +
      '</div>' +
      '</div><hr>' +
      '<div class="d-flex gap-2 mb-2"><div class="icon-box purple"><i class="fa-solid fa-envelope"></i></div><span>' + c.email + '</span></div>' +
      '<div class="d-flex gap-2 mb-2"><div class="icon-box green"><i class="fa-solid fa-location-dot"></i></div><span>' + c.address + '</span></div>' +
      '<hr>' +
      (c.category ? '<span class="badge bg-info category-span">' + c.category + '</span>' : '') +
      '<div class="d-flex justify-content-between align-items-center mt-2">' +
      '<div class="d-flex gap-2">' +
      '<div class="bottom-icon green"><i class="fa-solid fa-phone"></i></div>' +
      '<div class="bottom-icon purple"><i class="fa-solid fa-envelope"></i></div>' +
      '</div>' +
      '<div class="d-flex gap-3 fs-5">' +
      '<i class="fa-regular fa-star favorite-btn"></i>' +
      '<i class="fa-regular fa-heart emergency-btn"></i>' +
      '<i class="fa-solid fa-trash delete-btn text-danger"></i>' +
      '<i class="fa-solid fa-pen edit-btn text-primary"></i>' +
      '</div></div></div></div>';
  }

  contactsContainer.innerHTML = html;

  var cards = contactsContainer.querySelectorAll(".contact-card");

  for (var j = 0; j < cards.length; j++) {
    (function (contact, card) {
      card.querySelector(".favorite-btn").onclick = function () {
        toggleFavorite(contact, card, card.querySelector(".favorite-btn"));
      };
      card.querySelector(".emergency-btn").onclick = function () {
        toggleEmergency(contact, card, card.querySelector(".emergency-btn"));
      };
      card.querySelector(".delete-btn").onclick = function () {
        deleteContact(contact);
      };
      card.querySelector(".edit-btn").onclick = function () {
        openEditForm(contact);
      };
    })(displayList[j], cards[j]);
  }

  updateCounters();
  renderSideContacts();
}
function renderSideContacts() {
  var favoritesContainer = document.querySelector(".favorites-container");
  var emergencyContainer = document.querySelector(".emergency-container");

  var favBox = "";
  var emgBox = "";
  var hasFav = false;
  var hasEmg = false;

  for (var i = 0; i < contactsData.length; i++) {
    var c = contactsData[i];
    if (c.favorite) {
      hasFav = true;
      favBox += `
      <div class="d-flex align-items-center gap-2 mb-2 p-2 border rounded">
        <img src="${c.image}" class="rounded-circle" width="35" height="35"><span>${c.name}</span>
        <i class="fa-solid fa-phone text-primary ms-auto phone-icon" style="cursor:pointer;"></i>
        <i class="fa-solid fa-envelope text-purple ms-2 message-icon" style="cursor:pointer;"></i>
      </div>
      `;
    }
    if (c.emergency) {
      hasEmg = true;
      emgBox += `
      <div class="d-flex align-items-center gap-2 mb-2 p-2 border rounded">
        <img src="${c.image}" class="rounded-circle" width="35" height="35"><span>${c.name}</span>
        <i class="fa-solid fa-phone text-primary ms-auto phone-icon" style="cursor:pointer;"></i>
        <i class="fa-solid fa-envelope text-purple ms-2 message-icon" style="cursor:pointer;"></i>
      </div>
      `;
    }
  }

  favoritesContainer.innerHTML = hasFav ? favBox : '<div class="no-contact text-center mt-2"><p class="fw-semibold text-muted">No contacts yet</p></div>';
  emergencyContainer.innerHTML = hasEmg ? emgBox : '<div class="no-contact text-center mt-2"><p class="fw-semibold text-muted">No contacts yet</p></div>';


  favoritesContainer.querySelectorAll(".phone-icon").forEach((el, idx) => {
    el.onclick = function() { window.location.href = 'tel:' + contactsData.filter(c=>c.favorite)[idx].phone; };
  });
  favoritesContainer.querySelectorAll(".message-icon").forEach((el, idx) => {
    el.onclick = function() { window.location.href = 'mailto:' + contactsData.filter(c=>c.favorite)[idx].email; };
  });
  emergencyContainer.querySelectorAll(".phone-icon").forEach((el, idx) => {
    el.onclick = function() { window.location.href = 'tel:' + contactsData.filter(c=>c.emergency)[idx].phone; };
  });
  emergencyContainer.querySelectorAll(".message-icon").forEach((el, idx) => {
    el.onclick = function() { window.location.href = 'mailto:' + contactsData.filter(c=>c.emergency)[idx].email; };
  });
}
renderContacts();