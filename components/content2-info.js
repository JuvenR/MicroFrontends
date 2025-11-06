class Content2Info extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.features = [
            "Desarrollo independiente por equipos",
            "Despliegue independiente de componentes",
            "Tecnologías heterogéneas en un mismo proyecto",
            "Aislamiento de fallos",
            "Mejor experiencia de desarrollo",
            "Reducción de la complejidad del código"
        ];
        this.count = 0;
    }

    connectedCallback() {
        this.render();
        this.addEventListeners();
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                }
                .content-container {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    padding: 3rem 2rem;
                    margin: 2rem 0;
                    border-radius: var(--border-radius);
                    box-shadow: var(--box-shadow);
                    position: relative;
                    overflow: hidden;
                }
                .content-container::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0,0,0,0.1);
                }
                .content-wrapper {
                    position: relative;
                    z-index: 1;
                    display: flex;
                    gap: 3rem;
                    align-items: flex-start;
                }
                h2 {
                    font-family: 'Montserrat', sans-serif;
                    font-size: 2.5rem;
                    margin-bottom: 2rem;
                    text-align: center;
                    width: 100%;
                }
                .features {
                    flex: 1;
                    background: rgba(255,255,255,0.1);
                    padding: 2rem;
                    border-radius: var(--border-radius);
                    backdrop-filter: blur(10px);
                }
                .demo {
                    flex: 1;
                    background: rgba(255,255,255,0.1);
                    padding: 2rem;
                    border-radius: var(--border-radius);
                    backdrop-filter: blur(10px);
                    text-align: center;
                }
                .feature-list {
                    list-style-type: none;
                    padding: 0;
                }
                .feature-list li {
                    padding: 1rem 0;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
                    font-size: 1.1rem;
                    display: flex;
                    align-items: center;
                }
                .feature-list li:last-child {
                    border-bottom: none;
                }
                .feature-list li::before {
                    content: "✓";
                    color: var(--accent-color);
                    font-weight: bold;
                    margin-right: 1rem;
                    font-size: 1.2rem;
                }
                .counter {
                    font-size: 4rem;
                    font-weight: bold;
                    color: var(--accent-color);
                    text-align: center;
                    margin: 1rem 0;
                    font-family: 'Montserrat', sans-serif;
                    text-shadow: 0 2px 10px rgba(0,0,0,0.2);
                }
                .demo-buttons {
                    display: flex;
                    gap: 1rem;
                    justify-content: center;
                    margin-top: 1.5rem;
                }
                .btn {
                    display: inline-block;
                    background: rgba(255,255,255,0.2);
                    color: white;
                    padding: 0.75rem 1.5rem;
                    border-radius: 50px;
                    text-decoration: none;
                    font-weight: bold;
                    transition: var(--transition);
                    border: none;
                    cursor: pointer;
                    font-size: 1rem;
                    border: 2px solid transparent;
                    font-family: 'Montserrat', sans-serif;
                }
                .btn:hover {
                    background: rgba(255,255,255,0.3);
                    transform: translateY(-3px);
                }
                .btn-accent {
                    background: var(--accent-color);
                    color: var(--dark-color);
                }
                .btn-accent:hover {
                    background: #33d1a3;
                }
                @media (max-width: 768px) {
                    .content-wrapper {
                        flex-direction: column;
                        gap: 2rem;
                    }
                    h2 {
                        font-size: 2rem;
                    }
                    .content-container {
                        padding: 2rem 1rem;
                    }
                }
            </style>
            <div class="content-container">
                <h2>Ventajas de los Microfrontends</h2>
                
                <div class="content-wrapper">
                    <div class="features">
                        <h3 style="margin-bottom: 1.5rem;">Características Principales</h3>
                        <ul class="feature-list">
                            ${this.features.map(feature => `<li>${feature}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="demo">
                        <h3 style="margin-bottom: 1.5rem;">Demostración Interactiva</h3>
                        <p>Este contador muestra cómo los Web Components pueden tener estado interno:</p>
                        <div class="counter">${this.count}</div>
                        <div class="demo-buttons">
                            <button class="btn increment">Incrementar</button>
                            <button class="btn btn-accent decrement">Decrementar</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    addEventListeners() {
        const incrementButton = this.shadowRoot.querySelector('.increment');
        const decrementButton = this.shadowRoot.querySelector('.decrement');
        const counterElement = this.shadowRoot.querySelector('.counter');
        
        incrementButton.addEventListener('click', () => {
            this.count++;
            counterElement.textContent = this.count;
            this.animateCounter(counterElement);
        });
        
        decrementButton.addEventListener('click', () => {
            this.count--;
            counterElement.textContent = this.count;
            this.animateCounter(counterElement);
        });
    }

    animateCounter(element) {
        element.style.transform = 'scale(1.1)';
        setTimeout(() => {
            element.style.transform = 'scale(1)';
        }, 150);
    }
}

customElements.define('content2-info', Content2Info);