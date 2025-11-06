class FooterInfo extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                }
                .footer-container {
                    background: linear-gradient(135deg, var(--dark-color) 0%, #1a1a2e 100%);
                    color: white;
                    padding: 2rem 0;
                    margin-top: 3rem;
                }
                .footer-content {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 var(--spacing);
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                .copyright {
                    font-size: 0.9rem;
                    opacity: 0.8;
                }
                .social-links {
                    display: flex;
                    gap: 1.5rem;
                }
                .social-links a {
                    color: white;
                    text-decoration: none;
                    transition: var(--transition);
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    opacity: 0.8;
                }
                .social-links a:hover {
                    opacity: 1;
                    color: var(--accent-color);
                }
                .social-icon {
                    font-size: 1.2rem;
                }
                @media (max-width: 768px) {
                    .footer-content {
                        flex-direction: column;
                        gap: 1.5rem;
                        text-align: center;
                    }
                }
            </style>
            <div class="footer-container">
                <div class="footer-content">
                    <div class="copyright">
                        &copy; 2025 todos los derechos reservados.
                    </div>
                    <div class="social-links">
                        <a href="https://github.com/JuvenR/MicroFrontends" aria-label="GitHub">
                            GitHub
                        </a>
                    </div>
                </div>
            </div>
        `;
    }
}

customElements.define('footer-info', FooterInfo);