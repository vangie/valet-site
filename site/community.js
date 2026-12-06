class ValetCommunity extends HTMLElement {
  connectedCallback() {
    const listeners = new AbortController();
    this.listeners = listeners;
    const assets = new URL(this.dataset.assets || "assets/", document.baseURI);
    const logo = new URL("qq-logo.png", assets);
    const qr = new URL("qq-group-153914582.webp", assets);
    this.innerHTML = `
      <button class="community-toggle" type="button" aria-expanded="false" aria-controls="community-code">
        <img src="${logo}" alt="" width="17" height="19">
        <span class="community-zh">QQ群：</span><span class="community-en">QQ group:</span><span>153914582</span>
      </button>
      <div id="community-code" class="community-code" hidden>
        <div class="community-card">
          <img src="${qr}" alt="" width="180" height="180" loading="lazy" decoding="async">
          <p><span class="community-zh">用 QQ 扫码申请入群</span><span class="community-en">Scan with QQ to request to join</span></p>
        </div>
      </div>`;

    const toggle = this.querySelector(".community-toggle");
    const code = this.querySelector(".community-code");
    const listen = (element, type, callback) => element.addEventListener(type, callback, { signal: listeners.signal });
    let pinned = false;

    const showCode = (visible) => {
      code.hidden = !visible;
      toggle.setAttribute("aria-expanded", String(visible));
    };

    const dismiss = () => {
      pinned = false;
      showCode(false);
    };

    listen(this, "pointerenter", (event) => {
      if (event.pointerType === "mouse") showCode(true);
    });
    listen(this, "pointerleave", (event) => {
      if (event.pointerType === "mouse" && !pinned) showCode(false);
    });
    listen(toggle, "click", () => {
      pinned = !pinned;
      showCode(pinned);
    });
    listen(document, "pointerdown", (event) => {
      if (!code.hidden && !this.contains(event.target)) dismiss();
    });
    listen(toggle, "blur", () => {
      if (pinned) dismiss();
    });
    listen(document, "keydown", (event) => {
      if (event.key === "Escape" && !code.hidden) dismiss();
    });
  }

  disconnectedCallback() {
    this.listeners.abort();
  }
}

customElements.define("valet-community", ValetCommunity);
