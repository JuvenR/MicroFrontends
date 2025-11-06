class HeaderInfo extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.currentPage = 'inicio';
    }

    connectedCallback() {
        this.render();
        this.addEventListeners();
    }

    static get observedAttributes() {
        return ['current-page'];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (name === 'current-page' && oldValue !== newValue) {
            this.currentPage = newValue;
            this.updateActiveLink();
        }
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                }
                .header-container {
                    background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
                    color: white;
                    padding: 1rem 0;
                    box-shadow: var(--box-shadow);
                    position: sticky;
                    top: 0;
                    z-index: 100;
                }
                .header-content {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 var(--spacing);
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                .logo {
                    font-size: 1.8rem;
                    font-weight: bold;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    font-family: 'Montserrat', sans-serif;
                }
                .logo-icon {
                    font-size: 2rem;
                }
                .nav-links {
                    display: flex;
                    gap: 2rem;
                    list-style: none;
                }
                .nav-links a {
                    color: white;
                    text-decoration: none;
                    padding: 0.5rem 1rem;
                    border-radius: var(--border-radius);
                    transition: var(--transition);
                    font-weight: 600;
                    position: relative;
                    overflow: hidden;
                }
                .nav-links a::before {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 100%;
                    height: 2px;
                    background: var(--accent-color);
                    transform: scaleX(0);
                    transition: transform 0.3s ease;
                }
                .nav-links a:hover::before,
                .nav-links a.active::before {
                    transform: scaleX(1);
                }
                .nav-links a:hover,
                .nav-links a.active {
                    color: var(--accent-color);
                }
                .mobile-menu-btn {
                    display: none;
                    background: none;
                    border: none;
                    color: white;
                    font-size: 1.5rem;
                    cursor: pointer;
                }
                @media (max-width: 768px) {
                    .nav-links {
                        display: none;
                        position: absolute;
                        top: 100%;
                        left: 0;
                        right: 0;
                        background: var(--primary-dark);
                        flex-direction: column;
                        padding: 1rem;
                        gap: 0;
                        box-shadow: var(--box-shadow);
                    }
                    .nav-links.show {
                        display: flex;
                    }
                    .nav-links a {
                        display: block;
                        padding: 1rem;
                        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                    }
                    .nav-links a::before {
                        display: none;
                    }
                    .mobile-menu-btn {
                        display: block;
                    }
                }
            </style>
            <div class="header-container">
                <div class="header-content">
                    <div class="logo">
                        Logo
                    </div>
                    
                    <button class="mobile-menu-btn" aria-label="Abrir menú">☰</button>
                    
                    <nav>
                        <ul class="nav-links">
                            <li><a href="#inicio" data-page="inicio">Inicio</a></li>
                            <li><a href="#servicios" data-page="servicios">Servicios</a></li>
                            <li><a href="#acerca" data-page="acerca">Acerca de</a></li>
                            <li><a href="#contacto" data-page="contacto">Contacto</a></li>
                        </ul>
                    </nav>
                </div>
            </div>
        `;
    }

    addEventListeners() {
        const links = this.shadowRoot.querySelectorAll('.nav-links a');
        const mobileBtn = this.shadowRoot.querySelector('.mobile-menu-btn');
        const navLinks = this.shadowRoot.querySelector('.nav-links');

        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.getAttribute('data-page');
                this.setAttribute('current-page', page);
                this.dispatchEvent(new CustomEvent('page-change', {
                    detail: { page },
                    bubbles: true
                }));
                // Cerrar menú móvil después de hacer clic
                navLinks.classList.remove('show');
            });
        });

        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('show');
        });

        // Cerrar menú al hacer clic fuera
        document.addEventListener('click', (e) => {
            if (!this.contains(e.target)) {
                navLinks.classList.remove('show');
            }
        });
    }

    updateActiveLink() {
        const links = this.shadowRoot.querySelectorAll('.nav-links a');
        links.forEach(link => {
            link.classList.toggle('active', 
                link.getAttribute('data-page') === this.currentPage
            );
        });
    }
}

customElements.define('header-info', HeaderInfo);