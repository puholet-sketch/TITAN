type CartLine = { id: string; name: string; priceRub: number; image: string; qty: number };

const KEY = "titan-cart-v1";

function read(): CartLine[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

function write(items: CartLine[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
  render();
}

function money(n: number) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(n);
}

function render() {
  const items = read();
  const countEl = document.getElementById("cart-count");
  const listEl = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  if (countEl) countEl.textContent = String(items.reduce((s, i) => s + i.qty, 0));
  if (totalEl) totalEl.textContent = money(items.reduce((s, i) => s + i.priceRub * i.qty, 0));
  if (!listEl) return;
  if (!items.length) {
    listEl.innerHTML = `<p class="text-sm text-mute">Пока пусто. Выберите модель из линейки.</p>`;
    return;
  }
  listEl.innerHTML = items
    .map(
      (i) => `
      <div class="flex gap-3" data-id="${i.id}">
        <img src="${i.image}" alt="" class="h-16 w-16 rounded-lg object-cover" />
        <div class="flex-1">
          <p class="text-sm font-medium">${i.name}</p>
          <p class="text-xs text-mute">${money(i.priceRub)}</p>
          <div class="mt-2 flex items-center gap-2 text-sm">
            <button data-act="dec" class="rounded border border-line px-2">−</button>
            <span>${i.qty}</span>
            <button data-act="inc" class="rounded border border-line px-2">+</button>
            <button data-act="rm" class="ml-auto text-mute hover:text-paper">Удалить</button>
          </div>
        </div>
      </div>`,
    )
    .join("");
}

function add(line: Omit<CartLine, "qty">) {
  const items = read();
  const found = items.find((i) => i.id === line.id);
  if (found) found.qty += 1;
  else items.push({ ...line, qty: 1 });
  write(items);
  open();
}

function open() {
  document.getElementById("cart-drawer")?.classList.remove("translate-x-full");
  document.getElementById("cart-backdrop")?.classList.remove("hidden");
}

function close() {
  document.getElementById("cart-drawer")?.classList.add("translate-x-full");
  document.getElementById("cart-backdrop")?.classList.add("hidden");
}

document.getElementById("cart-open")?.addEventListener("click", open);
document.getElementById("cart-close")?.addEventListener("click", close);
document.getElementById("cart-backdrop")?.addEventListener("click", close);

document.getElementById("cart-items")?.addEventListener("click", (e) => {
  const t = e.target as HTMLElement;
  const row = t.closest("[data-id]") as HTMLElement | null;
  const act = t.getAttribute("data-act");
  if (!row || !act) return;
  const id = row.dataset.id!;
  const items = read();
  const line = items.find((i) => i.id === id);
  if (!line) return;
  if (act === "inc") line.qty += 1;
  if (act === "dec") line.qty -= 1;
  if (act === "rm" || line.qty <= 0) {
    write(items.filter((i) => i.id !== id));
    return;
  }
  write(items);
});

document.querySelectorAll<HTMLElement>("[data-add-cart]").forEach((btn) => {
  btn.addEventListener("click", () => {
    add({
      id: btn.dataset.id!,
      name: btn.dataset.name!,
      priceRub: Number(btn.dataset.price),
      image: btn.dataset.image!,
    });
  });
});

render();

declare global {
  interface Window {
    titanCart: { add: typeof add; open: typeof open };
  }
}
window.titanCart = { add, open };
