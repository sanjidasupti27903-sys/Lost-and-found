import { createToast } from "../utils.js";

export function initNavigation() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav]").forEach((link) => {
    const href = link.getAttribute("href");
    link.classList.toggle("active", href === currentPage);
  });

  const toggle = document.querySelector("[data-mobile-toggle]");
  const nav = document.querySelector("[data-site-nav]");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", nav.classList.contains("open"));
    });
  }
}

export function initCustomSelects(root = document) {
  root.querySelectorAll("[data-custom-select]").forEach((select) => {
    if (select.dataset.enhanced === "true") return;
    select.dataset.enhanced = "true";

    const wrapper = document.createElement("div");
    wrapper.className = "custom-select";
    select.parentNode.insertBefore(wrapper, select);
    wrapper.appendChild(select);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "select-trigger";
    button.setAttribute("aria-haspopup", "listbox");
    button.innerHTML = `<span>${select.options[select.selectedIndex]?.text || "Select"}</span><i class="icon-chevron"></i>`;
    wrapper.appendChild(button);

    const menu = document.createElement("div");
    menu.className = "select-menu";
    menu.setAttribute("role", "listbox");
    wrapper.appendChild(menu);

    [...select.options].forEach((option) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "select-option";
      item.setAttribute("role", "option");
      item.dataset.value = option.value;
      item.textContent = option.textContent;
      item.setAttribute("aria-selected", option.selected ? "true" : "false");
      menu.appendChild(item);

      item.addEventListener("click", () => {
        select.value = option.value;
        button.querySelector("span").textContent = option.textContent;
        menu.querySelectorAll(".select-option").forEach((node) => node.setAttribute("aria-selected", "false"));
        item.setAttribute("aria-selected", "true");
        wrapper.classList.remove("open");
        select.dispatchEvent(new Event("change", { bubbles: true }));
      });
    });

    button.addEventListener("click", () => {
      document.querySelectorAll(".custom-select.open").forEach((node) => {
        if (node !== wrapper) node.classList.remove("open");
      });
      wrapper.classList.toggle("open");
    });
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".custom-select")) {
      document.querySelectorAll(".custom-select.open").forEach((node) => node.classList.remove("open"));
    }
  });
}

export function initDatepickers(root = document) {
  root.querySelectorAll("[data-datepicker]").forEach((input) => {
    if (input.dataset.datepickerReady === "true") return;
    input.dataset.datepickerReady = "true";
    input.setAttribute("autocomplete", "off");

    const panel = document.createElement("div");
    panel.className = "datepicker-panel";
    input.insertAdjacentElement("afterend", panel);

    let shownDate = input.value ? new Date(`${input.value}T00:00:00`) : new Date();

    const render = () => {
      const year = shownDate.getFullYear();
      const month = shownDate.getMonth();
      const first = new Date(year, month, 1);
      const days = new Date(year, month + 1, 0).getDate();
      const offset = first.getDay();
      const monthName = shownDate.toLocaleString("en", { month: "long", year: "numeric" });

      panel.innerHTML = `
        <div class="datepicker-head">
          <button type="button" data-prev-month aria-label="Previous month"></button>
          <strong>${monthName}</strong>
          <button type="button" data-next-month aria-label="Next month"></button>
        </div>
        <div class="datepicker-week">
          <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
        </div>
        <div class="datepicker-grid"></div>
      `;

      const grid = panel.querySelector(".datepicker-grid");
      for (let i = 0; i < offset; i += 1) {
        grid.appendChild(document.createElement("span"));
      }
      for (let day = 1; day <= days; day += 1) {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = day;
        const value = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
        button.dataset.dateValue = value;
        if (input.value === value) button.classList.add("selected");
        grid.appendChild(button);
      }
    };

    input.addEventListener("focus", () => {
      panel.classList.add("open");
      render();
    });

    input.addEventListener("click", () => {
      panel.classList.add("open");
      render();
    });

    panel.addEventListener("click", (event) => {
      const target = event.target;
      if (target.matches("[data-prev-month]")) {
        shownDate = new Date(shownDate.getFullYear(), shownDate.getMonth() - 1, 1);
        render();
      }
      if (target.matches("[data-next-month]")) {
        shownDate = new Date(shownDate.getFullYear(), shownDate.getMonth() + 1, 1);
        render();
      }
      if (target.matches("[data-date-value]")) {
        input.value = target.dataset.dateValue;
        input.dispatchEvent(new Event("change", { bubbles: true }));
        panel.classList.remove("open");
      }
    });
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".field")) {
      document.querySelectorAll(".datepicker-panel.open").forEach((panel) => panel.classList.remove("open"));
    }
  });
}

export function initDropdowns(root = document) {
  root.querySelectorAll("[data-dropdown]").forEach((dropdown) => {
    if (dropdown.dataset.ready === "true") return;
    dropdown.dataset.ready = "true";
    const button = dropdown.querySelector("[data-dropdown-button]");
    if (!button) return;
    button.addEventListener("click", () => {
      dropdown.classList.toggle("open");
    });
  });

  if (document.documentElement.dataset.dropdownCloseReady !== "true") {
    document.documentElement.dataset.dropdownCloseReady = "true";
    document.addEventListener("click", (event) => {
      if (!event.target.closest("[data-dropdown]")) {
        document.querySelectorAll("[data-dropdown].open").forEach((dropdown) => dropdown.classList.remove("open"));
      }
    });
  }
}

export function initCopyButtons(root = document) {
  root.querySelectorAll("[data-copy-link]").forEach((button) => {
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copyLink || window.location.href);
        createToast("Link copied");
      } catch {
        createToast("Copy is not available in this browser");
      }
    });
  });
}

export function initUi(root = document) {
  initNavigation();
  initCustomSelects(root);
  initDatepickers(root);
  initDropdowns(root);
  initCopyButtons(root);
}
