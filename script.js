const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      navLinks.classList.toggle("is-open", !isOpen);
    });

    navLinks.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      }
    });

    const bookingDialog = document.querySelector("#booking-dialog");
    const bookingForm = document.querySelector("#booking-form");
    const bookingDate = document.querySelector("#booking-date");

    document.querySelector("#booking-open").addEventListener("click", () => {
      bookingDialog.showModal();
    });

    document.querySelector(".booking-close").addEventListener("click", () => {
      bookingDialog.close();
    });

    const today = new Date();
    bookingDate.min = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0")
    ].join("-");

    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!bookingForm.reportValidity()) return;

      const booking = new FormData(bookingForm);
      const order = Array.from(bookingForm.querySelectorAll(".booking-order-row"))
        .map((row) => {
          const checkbox = row.querySelector(".booking-item-toggle");
          const quantityInput = row.querySelector('input[name="quantity"]');
          return {
            item: checkbox.dataset.item,
            quantity: Number(quantityInput.value),
            price: Number(checkbox.dataset.price),
            selected: checkbox.checked
          };
        })
        .filter((item) => item.selected);
      const total = order.reduce((sum, item) => sum + item.quantity * item.price, 0);
      const formatUGX = (amount) => new Intl.NumberFormat("en-UG").format(amount);
      const message = [
        "Hello Thanks Jesus Cafe, I would like to book a table.",
        `Name: ${booking.get("name")}`,
        `Phone: ${booking.get("phone")}`,
        `Date: ${booking.get("date")}`,
        `Time: ${booking.get("time")}`,
        `Number of guests: ${booking.get("guests")}`,
        `Order: ${order.length ? order.map((item) => `${item.item} x ${item.quantity} - UGX ${formatUGX(item.quantity * item.price)}`).join("; ") : "Table only"}`,
        `Estimated bill: UGX ${formatUGX(total)}`,
        `Additional requests: ${booking.get("notes") || "None"}`
      ].join("\n");
      window.location.assign(`https://wa.me/256780831989?text=${encodeURIComponent(message)}`);
    });

    const orderRows = bookingForm.querySelectorAll(".booking-order-row");
    const bookingTotal = document.querySelector("#booking-total");
    const updateBookingTotal = () => {
      let total = 0;
      orderRows.forEach((row) => {
        const checkbox = row.querySelector(".booking-item-toggle");
        const quantityInput = row.querySelector('input[name="quantity"]');
        quantityInput.disabled = !checkbox.checked;
        if (checkbox.checked) {
          const quantity = Number(quantityInput.value);
          total += (Number.isInteger(quantity) && quantity >= 1 ? quantity : 1)
            * Number(checkbox.dataset.price);
        }
      });
      bookingTotal.textContent = `UGX ${new Intl.NumberFormat("en-UG").format(total)}`;
    };
    orderRows.forEach((row) => {
      const checkbox = row.querySelector(".booking-item-toggle");
      const quantityInput = row.querySelector('input[name="quantity"]');
      checkbox.addEventListener("change", updateBookingTotal);
      quantityInput.addEventListener("input", () => {
        const quantity = Number(quantityInput.value);
        if (!Number.isInteger(quantity) || quantity < 1) quantityInput.value = "1";
        else if (quantity > 30) quantityInput.value = "30";
        updateBookingTotal();
      });
    });

    const promo = document.querySelector("#promo");
    const promoClose = document.querySelector(".promo-close");

    promo.addEventListener("click", (event) => {
      if (!event.target.closest(".promo-close") && promo.classList.contains("collapsed")) {
        promo.classList.remove("collapsed");
      }
    });

    promoClose.addEventListener("click", () => {
      promo.hidden = true;
    });

    let promoCycle;
    const runPromoCycle = () => {
      window.clearInterval(promoCycle);
      promoCycle = window.setInterval(() => {
        if (!promo.hidden) promo.classList.toggle("collapsed");
      }, 6000);
    };

    window.setTimeout(() => {
      if (!promo.hidden) promo.classList.add("collapsed");
      runPromoCycle();
    }, 6000);

    document.querySelector("#year").textContent = new Date().getFullYear();

