document.querySelector(".cart-up-btn").addEventListener("click", function () {
  let amountEl = document.querySelector(".amount");
  let current = parseInt(amountEl.innerHTML);
  amountEl.innerHTML = current + 1;
});

document.querySelector(".cart-down-btn").addEventListener("click", function () {
  let amountEl = document.querySelector(".amount");
  let current = parseInt(amountEl.innerHTML);
  if (current > 0) {
    amountEl.innerHTML = current - 1;
  }
});

const mainPageMainImage = document.querySelector(".main-img > img");
const mainPageThumbnails = document.querySelectorAll(".side-imgs img");
const mainPagePrevBtn = document.querySelector(".prev-btn");
const mainPageNextBtn = document.querySelector(".next-btn");

let mainPageCurrentIndex = 0;
const totalMainImages = mainPageThumbnails.length;

if (mainPageThumbnails.length > 0) {
  mainPageThumbnails[0].classList.add("active");
}

if (mainPagePrevBtn) {
  mainPagePrevBtn.addEventListener("click", function () {
    mainPageCurrentIndex =
      (mainPageCurrentIndex - 1 + totalMainImages) % totalMainImages;
    updateMainImage();
  });
}

if (mainPageNextBtn) {
  mainPageNextBtn.addEventListener("click", function () {
    mainPageCurrentIndex = (mainPageCurrentIndex + 1) % totalMainImages;
    updateMainImage();
  });
}

function updateMainImage() {
  mainPageMainImage.src = mainPageThumbnails[mainPageCurrentIndex].src.replace(
    "-thumbnail",
    ""
  );
  mainPageThumbnails.forEach((th) => th.classList.remove("active"));
  mainPageThumbnails[mainPageCurrentIndex].classList.add("active");
}

mainPageThumbnails.forEach((img, index) => {
  img.addEventListener("click", () => {
    mainPageCurrentIndex = index;
    updateMainImage();
  });
});

mainPageMainImage.addEventListener("click", function () {
  if (window.innerWidth > 768) {
    modal.style.display = "block";
  }
});

// MODAL
const modal = document.querySelector(".modal");
const modalMainImgage = document.querySelector(".modal-main-img img");
const modalThumbnails = document.querySelectorAll(".modal-side-imgs img");
const modalPrevBtn = document.querySelector(".modal-prev-btn");
const modalNextBtn = document.querySelector(".modal-next-btn");

const totalImages = modalThumbnails.length;
let currentIndex = 0;

if (modalThumbnails.length > 0) {
  modalThumbnails[0].classList.add("active");
}

modalThumbnails.forEach((img) => {
  img.addEventListener("click", () => {
    modalThumbnails.forEach((th) => th.classList.remove("active"));
    img.classList.add("active");
    modalMainImgage.src = img.src.replace("-thumbnail", "");
  });
});

const modalColseBtn = document.querySelector(".modal-close-button img");

modalColseBtn.addEventListener("click", function () {
  modal.style.display = "none";
});

modalPrevBtn.addEventListener("click", function () {
  currentIndex = (currentIndex - 1 + totalImages) % totalImages;
  updateModalImage();
});

modalNextBtn.addEventListener("click", function () {
  currentIndex = (currentIndex + 1) % totalImages;
  updateModalImage();
});

function updateModalImage() {
  modalMainImgage.src = modalThumbnails[currentIndex].src.replace(
    "-thumbnail",
    ""
  );
  modalThumbnails.forEach((th) => th.classList.remove("active"));
  modalThumbnails[currentIndex].classList.add("active");
}

// Cart logic
const cartModal = document.querySelector(".cart-modal");
const addCartBtn = document.querySelector(".add-cart-btn");
const addCartAmount = document.querySelector(".amount");
const itemPriceEl = document.querySelector(".price");
const cartLogo = document.querySelector(".cart img");
const checkoutBtn = document.querySelector(".checkout-btn");

addCartBtn.addEventListener("click", function () {
  const cartBody = cartModal.querySelector(".cart-modal-body");
  let cartItemsList = cartBody.querySelector(".cart-items-list");
  const quantity = parseInt(addCartAmount.textContent);

  if (quantity > 0) {
    const emptyMsg = cartBody.querySelector("p");
    if (emptyMsg) {
      emptyMsg.remove();
    }

    if (!cartItemsList) {
      cartItemsList = document.createElement("ul");
      cartItemsList.classList.add("cart-items-list");
      cartBody.insertBefore(
        cartItemsList,
        cartBody.querySelector(".checkout-btn")
      );
    }

    const newItem = document.createElement("li");
    newItem.classList.add("cart-item");
    const price = parseFloat(itemPriceEl.textContent.replace("$", ""));

    newItem.innerHTML = `
      <div class="cart-item-thumbnail">
        <img src="./images/image-product-1-thumbnail.jpg" alt="Sneakers" />
      </div>
      <div class="cart-item-details">
        <p class="product-name">Fall Limited Edition Sneakers</p>
        <div class="cart-item-pricing">
          <span class="item-price">$${price.toFixed(2)}</span> x
          <span class="item-amount">${quantity}</span>
          <span class="item-total-price">$${(price * quantity).toFixed(
            2
          )}</span>
        </div>
      </div>
      <button class="cart-delete-btn">
        <img src="./images/icon-delete.svg" alt="Remove item" />
      </button>
    `;

    cartItemsList.appendChild(newItem);

    cartModal.style.display = "block";

    const deleteBtn = newItem.querySelector(".cart-delete-btn");
    deleteBtn.addEventListener("click", () => {
      newItem.remove();

      if (cartItemsList.children.length === 0) {
        cartItemsList.remove();
        const emptyMsg = document.createElement("p");
        emptyMsg.textContent = "Your cart is empty.";
        cartBody.insertBefore(
          emptyMsg,
          cartBody.querySelector(".checkout-btn")
        );
      }
    });
  }
});

cartLogo.addEventListener("click", function () {
  if (cartModal.style.display == "block") {
    cartModal.style.display = "none";
  } else {
    cartModal.style.display = "block";
  }
});

checkoutBtn.addEventListener("click", function () {
  const quantity = parseInt(addCartAmount.textContent);
  if (quantity > 0) {
    alert("Complete order");
  } else {
    alert("Your cart is empty");
  }
});

// Mobile menu logic
const menuBtn = document.querySelector(".menu-btn");
const mobileMenu = document.querySelector(".mobile-menu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
});

const menuCloseBtn = document.querySelector(".mobile-menu-close-button");
menuCloseBtn.addEventListener("click", function () {
  mobileMenu.classList.remove("open");
});
