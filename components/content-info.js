class ContentInfo extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.cards = [
            {
                title: "Modularidad",
                description: "Desarrolla componentes independientes que pueden ser actualizados y desplegados por separado.",
                icon: "🧩",
                color: "#6C63FF"
            },
            {
                title: "Escalabilidad",
                description: "Permite que diferentes equipos trabajen en paralelo sin interferencias.",
                icon: "📈",
                color: "#FF6584"
            },
            {
                title: "Flexibilidad Tecnológica",
                description: "Utiliza diferentes frameworks y tecnologías en un mismo proyecto.",
                icon: "🛠️",
                color: "#42E2B8"
            },
            {
                title: "Mantenimiento Simplificado",
                description: "Actualiza partes específicas de tu aplicación sin afectar el resto.",
                icon: "🔧",
                color: "#FFB74D"
            }
        ];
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
                    background: white;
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
                    height: 4px;
                    background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
                }
                h2 {
                    color: var(--dark-color);
                    font-family: 'Montserrat', sans-serif;
                    font-size: 2.5rem;
                    margin-bottom: 1rem;
                    text-align: center;
                }
                .intro {
                    font-size: 1.2rem;
                    margin-bottom: 2rem;
                    color: var(--dark-color);
                    line-height: 1.7;
                    text-align: center;
                    max-width: 800px;
                    margin-left: auto;
                    margin-right: auto;
                }
                .card-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                    gap: 2rem;
                    margin: 3rem 0;
                }
                .card {
                    background: white;
                    border-radius: var(--border-radius);
                    padding: 2rem;
                    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
                    transition: var(--transition);
                    border-top: 4px solid;
                    text-align: center;
                    position: relative;
                    overflow: hidden;
                }
                .card::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 4px;
                    background: currentColor;
                }
                .card:hover {
                    transform: translateY(-10px);
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
                }
                .card-icon {
                    font-size: 3rem;
                    margin-bottom: 1.5rem;
                }
                .card h3 {
                    margin: 0 0 1rem 0;
                    color: var(--dark-color);
                    font-size: 1.5rem;
                    font-family: 'Montserrat', sans-serif;
                }
                .card p {
                    color: #666;
                    line-height: 1.6;
                }
                .actions {
                    margin-top: 2rem;
                    text-align: center;
                }
                .btn {
                    display: inline-block;
                    background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
                    color: white;
                    padding: 0.75rem 2rem;
                    border-radius: 50px;
                    text-decoration: none;
                    font-weight: bold;
                    transition: var(--transition);
                    border: none;
                    cursor: pointer;
                    font-size: 1rem;
                    box-shadow: 0 4px 15px rgba(108, 99, 255, 0.3);
                    font-family: 'Montserrat', sans-serif;
                }
                .btn:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 6px 20px rgba(108, 99, 255, 0.4);
                }
                @media (max-width: 768px) {
                    .content-container {
                        padding: 2rem 1rem;
                        margin: 1rem 0;
                    }
                    .card-grid {
                        grid-template-columns: 1fr;
                        gap: 1.5rem;
                    }
                    h2 {
                        font-size: 2rem;
                    }
                }
            </style>
            <div class="content-container">
                <h2>Bienvenidos al Ejemplo Microfrontend</h2>
                <p class="intro">
                    Descubre cómo nuestra solución de microfrontends puede transformar 
                    la forma en que desarrollas y despliegas aplicaciones web modernas. 
                    Cada componente funciona de manera independiente, demostrando la 
                    potencia de la arquitectura de microfrontends.
                </p>
                
                <div class="card-grid">
                    ${this.cards.map(card => `
                        <div class="card" style="color: ${card.color}">
                            <div class="card-icon">${card.icon}</div>
                            <h3>${card.title}</h3>
                            <p>${card.description}</p>
                        </div>
                    `).join('')}
                </div>
                
                <div class="actions">
                    <button class="btn" id="infoBtn">Más Información</button>
                </div>
            </div>
        `;
    }

    addEventListeners() {
        const button = this.shadowRoot.getElementById('infoBtn');
        button.addEventListener('click', () => {
            this.showMoreInfo();
        });
    }

    showMoreInfo() {
        const modal = document.createElement('div');
        modal.innerHTML = `
            <style>
                .modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0,0,0,0.5);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    z-index: 1000;
                    animation: fadeIn 0.3s ease;
                }
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .modal-content {
                    background: white;
                    padding: 2rem;
                    border-radius: var(--border-radius);
                    max-width: 500px;
                    width: 90%;
                    text-align: center;
                    position: relative;
                    animation: slideUp 0.3s ease;
                }
                @keyframes slideUp {
                    from { transform: translateY(20px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
                .modal-close {
                    position: absolute;
                    top: 1rem;
                    right: 1rem;
                    background: none;
                    border: none;
                    font-size: 1.5rem;
                    cursor: pointer;
                    color: #999;
                }
                .modal-close:hover {
                    color: #333;
                }

                .btn {
                    display: inline-block;
                    background-color: var(--primary-color, #ff7a00);
                    color: white;
                    border: none;
                    border-radius: 8px;
                    padding: 0.6rem 1.2rem;
                    font-size: 1rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: background-color 0.3s, transform 0.2s;
                }
            </style>
            <div class="modal-overlay">
                <div class="modal-content">
                    <button class="modal-close">&times;</button>
                    <h3 style="color: var(--primary-color); margin-bottom: 1rem;">Falta terminar</h3>
                    <button class="btn" style="margin-top: 1rem;">Cerrar</button>
                </div>
            </div>
        `;

        const closeBtn = modal.querySelector('.modal-close');
        const overlay = modal.querySelector('.modal-overlay');
        const closeBtn2 = modal.querySelector('.btn');
        
        const closeModal = () => modal.remove();
        
        closeBtn.addEventListener('click', closeModal);
        closeBtn2.addEventListener('click', closeModal);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal();
        });

        document.body.appendChild(modal);
    }
}

customElements.define('content-info', ContentInfo);