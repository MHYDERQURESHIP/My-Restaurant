// Modal Functionality
const orderModal = document.getElementById("orderModal");
const orderBtn = document.getElementById("orderBtn");
const heroOrderBtn = document.getElementById("heroOrderBtn");
const closeBtn = document.querySelector(".close");
const orderForm = document.getElementById("orderForm");
const orderMessage = document.getElementById("orderMessage");

if (orderBtn) orderBtn.onclick = openModal;
if (heroOrderBtn) heroOrderBtn.onclick = openModal;

function openModal() {
  orderModal.style.display = "flex";
}

if (closeBtn) {
  closeBtn.onclick = () => {
    orderModal.style.display = "none";
    orderMessage.textContent = "";
  };
}

window.onclick = (e) => {
  if (e.target == orderModal) {
    orderModal.style.display = "none";
  }
};

// Handle Order Form
if (orderForm) {
  orderForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const food = document.getElementById("food").value;
    const quantity = document.getElementById("quantity").value;

    orderMessage.textContent = `Thank you, ${name}! Your order of ${quantity} ${food}(s) has been received.`;
    orderForm.reset();
  });
}
