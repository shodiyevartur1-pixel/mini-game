class CustomHeader extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        header {
          background-color: #4f46e5;
          color: white;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 1rem;
        }
        .title {
          font-size: 1.5rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
      </style>
      <header>
        <div class="container">
          <div class="title">
            <i data-feather="activity"></i>
            <span>Arthur's GAME</span>
          </div>
        </div>
      </header>
    `;
  }
}
customElements.define('custom-header', CustomHeader);