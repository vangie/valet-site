const community = document.querySelector(".community");
const toggle = community.querySelector(".community-toggle");
const code = document.querySelector("#community-code");
let pinned = false;

function showCode(visible) {
  code.hidden = !visible;
  toggle.setAttribute("aria-expanded", String(visible));
}

function dismiss() {
  pinned = false;
  showCode(false);
}

community.addEventListener("pointerenter", (event) => {
  if (event.pointerType === "mouse") showCode(true);
});
community.addEventListener("pointerleave", (event) => {
  if (event.pointerType === "mouse" && !pinned) showCode(false);
});
toggle.addEventListener("click", () => {
  pinned = !pinned;
  showCode(pinned);
});
document.addEventListener("pointerdown", (event) => {
  if (!code.hidden && !community.contains(event.target)) dismiss();
});
toggle.addEventListener("blur", () => {
  if (pinned) dismiss();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !code.hidden) dismiss();
});
