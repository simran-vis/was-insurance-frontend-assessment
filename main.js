document.addEventListener("DOMContentLoaded", () => {

  /* ===============================
     MEGA MENU OVERLAY
  =============================== */
  const overlay = document.querySelector(".mega-menu-background");
  const navDropdowns = document.querySelectorAll(".nav-item.dropdown");

  navDropdowns.forEach(dd => {
    dd.addEventListener("show.bs.dropdown", () => {
      overlay.style.display = "block";
    });

    dd.addEventListener("hide.bs.dropdown", () => {
      setTimeout(() => {
        if (!document.querySelector(".dropdown-menu.show")) {
          overlay.style.display = "none";
        }
      }, 150);
    });
  });

  overlay.addEventListener("click", () => {
    document.querySelectorAll(".dropdown-toggle.show")
      .forEach(btn => btn.click());
    overlay.style.display = "none";
  });

  /* ===============================
     TAB SWITCH (Single / Multi)
  =============================== */
  const tabButtons = document.querySelectorAll(".tab-btn");
  const singleTrip = document.querySelector(".single-trip");
  const multiTrip = document.querySelector(".multi-trip");

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      tabButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      if (btn.dataset.tab === "multi") {
        singleTrip.classList.add("d-none");
        multiTrip.classList.remove("d-none");
      } else {
        multiTrip.classList.add("d-none");
        singleTrip.classList.remove("d-none");
      }
    });
  });

  /* ===============================
     AGE ADD BOX
  =============================== */
  const ageContainer = document.querySelector(".age-container");
  const addAgeBtn = document.querySelector(".add-age");

  addAgeBtn.addEventListener("click", () => {
    const ageBox = document.createElement("div");
    ageBox.className = "age-box";
    ageBox.innerHTML = `<input type="number" min="0" placeholder="Age">`;
    ageContainer.insertBefore(ageBox, addAgeBtn);
  });

  const countries = [
  "Bali [Indonesia]",
  "India",
  "New Zealand",
  "USA [United States]",
  "Thailand",
  "Singapore",
  "Malaysia",
  "Vietnam",
  "Japan",
  "Australia",
  "United Kingdom",
  "France",
  "Germany"
];

document.querySelectorAll(".destination-wrapper").forEach(wrapper => {
  const input = wrapper.querySelector(".destination-input");
  const dropdown = wrapper.querySelector(".destination-dropdown");
  const chipContainer = wrapper.nextElementSibling;

  let selected = [];

  function renderDropdown(list) {
    dropdown.innerHTML = "";

    list.forEach(item => {
      if (selected.includes(item)) return;

      const li = document.createElement("li");
      li.textContent = item;

      li.addEventListener("click", () => {
        selected.push(item);
        renderChips();
        dropdown.style.display = "none";
        input.value = "";
      });

      dropdown.appendChild(li);
    });
  }

  function renderChips() {
    chipContainer.innerHTML = "";

    selected.forEach(item => {
      const chip = document.createElement("div");
      chip.className = "destination-chip";
      chip.innerHTML = `${item} <span>×</span>`;

      chip.querySelector("span").addEventListener("click", () => {
        selected = selected.filter(i => i !== item);
        renderChips();
      });

      chipContainer.appendChild(chip);
    });
  }

  input.addEventListener("focus", () => {
    renderDropdown(countries);
    dropdown.style.display = "block";
  });

  input.addEventListener("input", () => {
    const val = input.value.toLowerCase();
    const filtered = countries.filter(c =>
      c.toLowerCase().includes(val)
    );
    renderDropdown(filtered);
    dropdown.style.display = "block";
  });

  document.addEventListener("click", e => {
    if (!wrapper.contains(e.target)) {
      dropdown.style.display = "none";
    }
  });
});


});

document.addEventListener("DOMContentLoaded", () => {
  const dropdown = document.querySelector(".excess-dropdown");
  const button = dropdown.querySelector(".excess-selected");
  const options = dropdown.querySelector(".excess-options");
  const valueText = dropdown.querySelector(".selected-value");

  // Toggle dropdown
  button.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdown.classList.toggle("open");
    options.style.display = dropdown.classList.contains("open") ? "block" : "none";
  });

  // Select option
  options.querySelectorAll("li").forEach(item => {
    item.addEventListener("click", () => {
      valueText.textContent = item.textContent;

      options.querySelectorAll("li").forEach(li => li.classList.remove("active"));
      item.classList.add("active");

      dropdown.classList.remove("open");
      options.style.display = "none";
    });
  });

  // Click outside close
  document.addEventListener("click", () => {
    dropdown.classList.remove("open");
    options.style.display = "none";
  });
});

//back button 
function goBack() {
  window.history.back();
}
