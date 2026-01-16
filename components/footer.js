class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        footer {
          background-color: #312e81;
          color: white;
          padding: 1.5rem;
          text-align: center;
          margin-top: auto;
        }
        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
        }
        .copyright {
          font-size: 0.875rem;
          opacity: 0.8;
        }
      </style>
      <footer>
        <div class="footer-content">
          <p class="copyright">© ${new Date().getFullYear()} Matchy Matchy Memory Madness. All rights reserved.</p>
        </div>
      </footer>
    `;
  }
}
customElements.define('custom-footer', CustomFooter);