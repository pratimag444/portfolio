// ===== ENHANCED PORTFOLIO JAVASCRIPT =====

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e){
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Back-to-top button with enhanced functionality
const moveTop = document.getElementById('move-top');
if (moveTop) {
    window.addEventListener('scroll', () => {
        if(window.scrollY > 150){
            moveTop.classList.remove('d-none');
            moveTop.classList.add('animate-in');
        } else {
            moveTop.classList.add('d-none');
            moveTop.classList.remove('animate-in');
        }
    });

    moveTop.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

document.querySelectorAll('.scroll-animate').forEach(el => {
    observer.observe(el);
});

// 3D Card Effects
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
});

// Interactive Calculator Demo
function initCalculator() {
    const calculator = document.getElementById('calculator');
    if (!calculator) return;

    let display = '0';
    let previousValue = null;
    let operation = null;
    let waitingForSecondValue = false;

    calculator.addEventListener('click', (e) => {
        const button = e.target;
        const value = button.textContent;

        if (button.classList.contains('number')) {
            if (waitingForSecondValue) {
                display = value;
                waitingForSecondValue = false;
            } else {
                display = display === '0' ? value : display + value;
            }
        } else if (button.classList.contains('operator')) {
            if (previousValue !== null && !waitingForSecondValue) {
                display = calculate(previousValue, display, operation);
            }
            previousValue = display;
            operation = value;
            waitingForSecondValue = true;
        } else if (button.classList.contains('equals')) {
            if (previousValue !== null && operation !== null) {
                display = calculate(previousValue, display, operation);
                previousValue = null;
                operation = null;
            }
        } else if (button.classList.contains('clear')) {
            display = '0';
            previousValue = null;
            operation = null;
            waitingForSecondValue = false;
        }

        const displayElement = document.getElementById('calculator-display');
        if (displayElement) {
            displayElement.textContent = display;
        }
    });
}

function calculate(a, b, operation) {
    a = parseFloat(a);
    b = parseFloat(b);
    switch (operation) {
        case '+': return a + b;
        case '-': return a - b;
        case '×': return a * b;
        case '÷': return a / b;
        default: return b;
    }
}

// Form Validation Demo
function initFormValidation() {
    const form = document.getElementById('demo-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        let isValid = true;
        let message = 'Form submitted successfully!';
        
        if (!data.email || !data.email.includes('@')) {
            isValid = false;
            message = 'Please enter a valid email address.';
        }
        
        if (!data.password || data.password.length < 6) {
            isValid = false;
            message = 'Password must be at least 6 characters.';
        }
        
        showNotification(message, isValid ? 'success' : 'error');
    });
}

// Color Picker Demo
function initColorPicker() {
    const colorPicker = document.getElementById('color-picker');
    if (!colorPicker) return;

    colorPicker.addEventListener('input', (e) => {
        const color = e.target.value;
        const preview = document.getElementById('color-preview');
        const value = document.getElementById('color-value');
        
        if (preview) preview.style.backgroundColor = color;
        if (value) value.textContent = color;
    });
}

// Simple Game Demo
function initGameDemo() {
    const gameContainer = document.getElementById('game-demo');
    if (!gameContainer) return;

    let score = 0;
    let gameRunning = false;
    let target = null;

    const startButton = document.createElement('button');
    startButton.textContent = 'Start Game';
    startButton.className = 'btn btn-primary mb-3';
    startButton.onclick = startGame;

    const scoreDisplay = document.createElement('div');
    scoreDisplay.id = 'game-score';
    scoreDisplay.className = 'mb-3';
    scoreDisplay.textContent = 'Score: 0';

    gameContainer.appendChild(startButton);
    gameContainer.appendChild(scoreDisplay);

    function startGame() {
        if (gameRunning) return;
        gameRunning = true;
        score = 0;
        scoreDisplay.textContent = 'Score: 0';
        startButton.textContent = 'Game Running...';
        createTarget();
    }

    function createTarget() {
        if (!gameRunning) return;
        
        target = document.createElement('div');
        target.className = 'game-target';
        target.style.cssText = `
            position: absolute;
            width: 50px;
            height: 50px;
            background-color: hsl(${Math.random() * 360}, 70%, 60%);
            border-radius: 50%;
            left: ${Math.random() * (gameContainer.offsetWidth - 50)}px;
            top: ${Math.random() * (gameContainer.offsetHeight - 50)}px;
            cursor: pointer;
            transition: all 0.3s ease;
        `;
        
        target.onclick = () => {
            score++;
            scoreDisplay.textContent = `Score: ${score}`;
            target.remove();
            setTimeout(createTarget, 500);
        };
        
        gameContainer.appendChild(target);
        
        setTimeout(() => {
            if (target && target.parentNode) {
                target.remove();
                gameOver();
            }
        }, 2000);
    }

    function gameOver() {
        gameRunning = false;
        startButton.textContent = 'Start Game';
        showNotification(`Game Over! Final Score: ${score}`, 'info');
    }
}

// ===== FULL STACK PAGE DEMOS =====

// CRUD Operations Demo
function initCrudDemo() {
    console.log('Initializing CRUD Demo...');
    const addButton = document.getElementById('add-item');
    const nameInput = document.getElementById('item-name');
    const descInput = document.getElementById('item-description');
    const itemsContainer = document.getElementById('items-container');
    
    console.log('CRUD elements found:', { addButton, nameInput, descInput, itemsContainer });
    
    if (!addButton || !nameInput || !descInput || !itemsContainer) {
        console.log('CRUD Demo: Some elements not found, skipping initialization');
        return;
    }

    let items = [
        { id: 1, name: 'Sample Item', description: 'This is a sample description' }
    ];

    function renderItems() {
        itemsContainer.innerHTML = '';
        items.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'item-entry';
            itemElement.innerHTML = `
                <span class="item-name">${item.name}</span>
                <span class="item-desc">${item.description}</span>
                <div class="item-actions">
                    <button class="btn btn-warning btn-sm edit-item" data-id="${item.id}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-danger btn-sm delete-item" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            itemsContainer.appendChild(itemElement);
        });

        // Add event listeners for edit and delete
        document.querySelectorAll('.edit-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.closest('button').dataset.id);
                const item = items.find(item => item.id === id);
                if (item) {
                    nameInput.value = item.name;
                    descInput.value = item.description;
                    addButton.textContent = 'Update Item';
                    addButton.dataset.editId = id;
                }
            });
        });

        document.querySelectorAll('.delete-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.closest('button').dataset.id);
                items = items.filter(item => item.id !== id);
                renderItems();
                showNotification('Item deleted successfully!', 'success');
            });
        });
    }

    addButton.addEventListener('click', () => {
        const name = nameInput.value.trim();
        const description = descInput.value.trim();
        
        if (!name || !description) {
            showNotification('Please fill in all fields!', 'error');
            return;
        }

        if (addButton.dataset.editId) {
            // Update existing item
            const id = parseInt(addButton.dataset.editId);
            const index = items.findIndex(item => item.id === id);
            if (index !== -1) {
                items[index] = { id, name, description };
                showNotification('Item updated successfully!', 'success');
            }
            delete addButton.dataset.editId;
            addButton.textContent = 'Add Item';
        } else {
            // Add new item
            const newId = Math.max(...items.map(item => item.id), 0) + 1;
            items.push({ id: newId, name, description });
            showNotification('Item added successfully!', 'success');
        }

        nameInput.value = '';
        descInput.value = '';
        renderItems();
    });

    renderItems();
}

// API Response Demo
function initApiDemo() {
    console.log('Initializing API Demo...');
    const fetchButton = document.getElementById('fetch-data');
    const apiOutput = document.getElementById('api-output');
    
    console.log('API elements found:', { fetchButton, apiOutput });
    
    if (!fetchButton || !apiOutput) {
        console.log('API Demo: Some elements not found, skipping initialization');
        return;
    }

    const sampleData = [
        {
            id: 1,
            name: "John Doe",
            email: "john@example.com",
            role: "Developer"
        },
        {
            id: 2,
            name: "Jane Smith",
            email: "jane@example.com",
            role: "Designer"
        },
        {
            id: 3,
            name: "Bob Johnson",
            email: "bob@example.com",
            role: "Manager"
        }
    ];

    fetchButton.addEventListener('click', () => {
        apiOutput.textContent = 'Loading...';
        
        // Simulate API call delay
        setTimeout(() => {
            const response = {
                status: 'success',
                data: sampleData,
                timestamp: new Date().toISOString(),
                count: sampleData.length
            };
            
            apiOutput.textContent = JSON.stringify(response, null, 2);
            showNotification('Data fetched successfully!', 'success');
        }, 1000);
    });
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: bold;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    const colors = {
        success: '#10B981',
        error: '#EF4444',
        info: '#3B82F6'
    };
    
    notification.style.backgroundColor = colors[type] || colors.info;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Progress Bars Animation
function initProgressBars() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const targetWidth = progressBar.dataset.progress || 100;
                progressBar.style.width = '0%';
                
                setTimeout(() => {
                    progressBar.style.width = targetWidth + '%';
                }, 100);
            }
        });
    });

    document.querySelectorAll('.progress-bar').forEach(bar => {
        observer.observe(bar);
    });
}

// Theme Toggle
function initThemeToggle() {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;

    let currentTheme = 'light';
    
    toggle.addEventListener('click', () => {
        currentTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.body.setAttribute('data-theme', currentTheme);
        toggle.innerHTML = currentTheme === 'light' ? '🌙' : '☀️';
    });
}

// Initialize all features when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio JavaScript initialized');
    
    initCalculator();
    initFormValidation();
    initColorPicker();
    initGameDemo();
    initCrudDemo();
    initApiDemo();
    initProgressBars();
    initThemeToggle();
    initJavaScriptDemos();
    initBootstrapDemos();
    
    // Add loading animation
    document.body.classList.add('loaded');
    
    console.log('All portfolio features initialized');
});

// ===== JAVASCRIPT PAGE DEMOS =====

// DOM Manipulation Demo
function addElement() {
    const container = document.getElementById('dom-container');
    if (!container) return;
    
    const newElement = document.createElement('div');
    newElement.className = 'dom-element';
    newElement.textContent = `New Element ${container.children.length + 1}`;
    newElement.onclick = function() {
        this.style.background = 'linear-gradient(135deg, #EC4899, #F97316)';
        setTimeout(() => {
            this.style.background = 'var(--primary-gradient)';
        }, 500);
    };
    
    container.appendChild(newElement);
    showNotification('Element added successfully!', 'success');
}

function changeColor() {
    const elements = document.querySelectorAll('.dom-element');
    elements.forEach((element, index) => {
        setTimeout(() => {
            element.style.background = `hsl(${Math.random() * 360}, 70%, 60%)`;
        }, index * 200);
    });
    showNotification('Colors changed!', 'info');
}

function removeElement() {
    const container = document.getElementById('dom-container');
    if (!container || container.children.length <= 1) {
        showNotification('Cannot remove the last element!', 'error');
        return;
    }
    
    const lastElement = container.lastElementChild;
    lastElement.style.transform = 'scale(0)';
    lastElement.style.opacity = '0';
    
    setTimeout(() => {
        container.removeChild(lastElement);
        showNotification('Element removed!', 'success');
    }, 300);
}

// Timer Demo
let timerInterval;
let timerRunning = false;
let timerSeconds = 0;

function startTimer() {
    if (timerRunning) return;
    
    timerRunning = true;
    timerInterval = setInterval(() => {
        timerSeconds++;
        updateTimerDisplay();
        updateCounters();
    }, 1000);
    
    showNotification('Timer started!', 'success');
}

function pauseTimer() {
    if (!timerRunning) return;
    
    clearInterval(timerInterval);
    timerRunning = false;
    showNotification('Timer paused!', 'warning');
}

function resetTimer() {
    clearInterval(timerInterval);
    timerRunning = false;
    timerSeconds = 0;
    updateTimerDisplay();
    resetCounters();
    showNotification('Timer reset!', 'info');
}

function updateTimerDisplay() {
    const display = document.getElementById('timer-display');
    if (!display) return;
    
    const minutes = Math.floor(timerSeconds / 60);
    const seconds = timerSeconds % 60;
    display.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function updateCounters() {
    const counters = [
        document.getElementById('counter-1'),
        document.getElementById('counter-2'),
        document.getElementById('counter-3')
    ];
    
    counters.forEach((counter, index) => {
        if (counter) {
            const target = Math.floor(timerSeconds / (index + 1));
            animateNumber(counter, target);
        }
    });
}

function resetCounters() {
    const counters = [
        document.getElementById('counter-1'),
        document.getElementById('counter-2'),
        document.getElementById('counter-3')
    ];
    
    counters.forEach(counter => {
        if (counter) {
            counter.textContent = '0';
        }
    });
}

// Local Storage Demo
function saveToStorage() {
    const input = document.getElementById('storage-input');
    const display = document.getElementById('storage-display');
    
    if (!input || !display) return;
    
    const data = input.value.trim();
    if (!data) {
        showNotification('Please enter some data to store', 'error');
        return;
    }
    
    const timestamp = new Date().toLocaleString();
    const storageData = {
        data: data,
        timestamp: timestamp
    };
    
    localStorage.setItem('demoData', JSON.stringify(storageData));
    input.value = '';
    showNotification('Data saved to localStorage!', 'success');
    loadFromStorage();
}

function loadFromStorage() {
    const display = document.getElementById('storage-display');
    if (!display) return;
    
    const stored = localStorage.getItem('demoData');
    if (stored) {
        try {
            const data = JSON.parse(stored);
            display.innerHTML = `
                <strong>Data:</strong> ${data.data}<br>
                <strong>Saved:</strong> ${data.timestamp}
            `;
        } catch (e) {
            display.textContent = 'Error loading data';
        }
    } else {
        display.textContent = 'No data stored';
    }
}

function clearStorage() {
    localStorage.removeItem('demoData');
    const display = document.getElementById('storage-display');
    if (display) {
        display.textContent = 'No data stored';
    }
    showNotification('Storage cleared!', 'info');
}

// Fetch API Demo
function fetchData() {
    const loading = document.getElementById('fetch-loading');
    const result = document.getElementById('fetch-result');
    
    if (!loading || !result) return;
    
    loading.classList.remove('d-none');
    result.innerHTML = '';
    
    setTimeout(() => {
        loading.classList.add('d-none');
        
        const users = [
            {
                name: 'John Doe',
                email: 'john.doe@example.com',
                location: 'New York, USA',
                avatar: 'https://via.placeholder.com/60x60/6B46C1/FFFFFF?text=JD'
            },
            {
                name: 'Jane Smith',
                email: 'jane.smith@example.com',
                location: 'London, UK',
                avatar: 'https://via.placeholder.com/60x60/3B82F6/FFFFFF?text=JS'
            },
            {
                name: 'Bob Johnson',
                email: 'bob.johnson@example.com',
                location: 'Toronto, Canada',
                avatar: 'https://via.placeholder.com/60x60/F59E0B/FFFFFF?text=BJ'
            }
        ];
        
        const randomUser = users[Math.floor(Math.random() * users.length)];
        
        result.innerHTML = `
            <div class="user-card">
                <img src="${randomUser.avatar}" alt="User Avatar" class="user-avatar">
                <div class="user-info">
                    <h6>${randomUser.name}</h6>
                    <p><strong>Email:</strong> ${randomUser.email}</p>
                    <p><strong>Location:</strong> ${randomUser.location}</p>
                </div>
            </div>
        `;
        
        showNotification('User data fetched successfully!', 'success');
    }, 1500);
}

// Initialize JavaScript page demos
function initJavaScriptDemos() {
    // Add global functions for button clicks
    window.addElement = addElement;
    window.changeColor = changeColor;
    window.removeElement = removeElement;
    window.startTimer = startTimer;
    window.pauseTimer = pauseTimer;
    window.resetTimer = resetTimer;
    window.saveToStorage = saveToStorage;
    window.loadFromStorage = loadFromStorage;
    window.clearStorage = clearStorage;
    window.fetchData = fetchData;
    
    // Initialize storage display
    loadFromStorage();
}

// ===== BOOTSTRAP PAGE DEMOS =====

// Grid Demo
function updateGridDemo() {
    const breakpoint = document.getElementById('grid-breakpoint').value;
    const breakpointInfo = {
        xs: 'Extra Small (< 576px)',
        sm: 'Small (≥ 576px)',
        md: 'Medium (≥ 768px)',
        lg: 'Large (≥ 992px)',
        xl: 'Extra Large (≥ 1200px)'
    };
    
    showNotification(`Grid breakpoint: ${breakpointInfo[breakpoint]}`, 'info');
}

// Responsive Demo
function updateResponsiveInfo() {
    const breakpointElement = document.getElementById('current-breakpoint');
    if (!breakpointElement) return;
    
    const width = window.innerWidth;
    let breakpoint = 'xl';
    
    if (width < 576) breakpoint = 'xs';
    else if (width < 768) breakpoint = 'sm';
    else if (width < 992) breakpoint = 'md';
    else if (width < 1200) breakpoint = 'lg';
    
    breakpointElement.textContent = `Current: ${breakpoint}`;
}

// Initialize Bootstrap page demos
function initBootstrapDemos() {
    // Add global functions for button clicks
    window.updateGridDemo = updateGridDemo;
    
    // Update responsive info on load and resize
    updateResponsiveInfo();
    window.addEventListener('resize', updateResponsiveInfo);
}

// Utility functions
window.portfolioUtils = {
    randomColor: () => `hsl(${Math.random() * 360}, 70%, 60%)`,
    
    animateNumber: (element, target, duration = 1000) => {
        let start = 0;
        const increment = target / (duration / 16);
        
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start);
            }
        }, 16);
    }
};

// ===== JAVASCRIPT PAGE DEMOS =====

// DOM Manipulation Demo
function addElement() {
    const container = document.getElementById('dom-container');
    if (!container) return;
    
    const newElement = document.createElement('div');
    newElement.className = 'dom-element';
    newElement.textContent = `New Element ${container.children.length + 1}`;
    newElement.onclick = function() {
        this.style.background = 'linear-gradient(135deg, #EC4899, #F97316)';
        setTimeout(() => {
            this.style.background = 'var(--primary-gradient)';
        }, 500);
    };
    
    container.appendChild(newElement);
    showNotification('Element added successfully!', 'success');
}

function changeColor() {
    const elements = document.querySelectorAll('.dom-element');
    elements.forEach((element, index) => {
        setTimeout(() => {
            element.style.background = `hsl(${Math.random() * 360}, 70%, 60%)`;
        }, index * 200);
    });
    showNotification('Colors changed!', 'info');
}

function removeElement() {
    const container = document.getElementById('dom-container');
    if (!container || container.children.length <= 1) {
        showNotification('Cannot remove the last element!', 'error');
        return;
    }
    
    const lastElement = container.lastElementChild;
    lastElement.style.transform = 'scale(0)';
    lastElement.style.opacity = '0';
    
    setTimeout(() => {
        container.removeChild(lastElement);
        showNotification('Element removed!', 'success');
    }, 300);
}

// Event Handling Demo
function initEventDemo() {
    const eventArea = document.getElementById('event-area');
    const eventInput = document.getElementById('event-input');
    const eventLog = document.getElementById('event-log');
    
    if (!eventArea || !eventInput || !eventLog) return;
    
    const events = [
        { name: 'click', description: 'Mouse click detected' },
        { name: 'mouseenter', description: 'Mouse entered area' },
        { name: 'mouseleave', description: 'Mouse left area' },
        { name: 'keydown', description: 'Key pressed' },
        { name: 'keyup', description: 'Key released' },
        { name: 'focus', description: 'Input focused' },
        { name: 'blur', description: 'Input lost focus' }
    ];
    
    function addLogEntry(eventName, description) {
        const entry = document.createElement('div');
        entry.className = 'log-entry';
        entry.innerHTML = `<strong>${eventName}:</strong> ${description}`;
        eventLog.appendChild(entry);
        eventLog.scrollTop = eventLog.scrollHeight;
        
        // Keep only last 10 entries
        while (eventLog.children.length > 10) {
            eventLog.removeChild(eventLog.firstChild);
        }
    }
    
    // Add event listeners
    eventArea.addEventListener('click', () => addLogEntry('click', 'Mouse click detected'));
    eventArea.addEventListener('mouseenter', () => addLogEntry('mouseenter', 'Mouse entered area'));
    eventArea.addEventListener('mouseleave', () => addLogEntry('mouseleave', 'Mouse left area'));
    
    eventInput.addEventListener('keydown', (e) => addLogEntry('keydown', `Key: ${e.key}`));
    eventInput.addEventListener('keyup', (e) => addLogEntry('keyup', `Key: ${e.key}`));
    eventInput.addEventListener('focus', () => addLogEntry('focus', 'Input focused'));
    eventInput.addEventListener('blur', () => addLogEntry('blur', 'Input lost focus'));
}

// Form Validation Demo
function initFormValidation() {
    const form = document.getElementById('js-form');
    if (!form) return;
    
    const fields = {
        username: {
            element: document.getElementById('username'),
            message: document.getElementById('username-message'),
            validate: (value) => {
                if (value.length < 3) return 'Username must be at least 3 characters';
                if (!/^[a-zA-Z0-9_]+$/.test(value)) return 'Username can only contain letters, numbers, and underscores';
                return null;
            }
        },
        email: {
            element: document.getElementById('email'),
            message: document.getElementById('email-message'),
            validate: (value) => {
                if (!value.includes('@')) return 'Please enter a valid email address';
                if (!value.includes('.')) return 'Please enter a valid email address';
                return null;
            }
        },
        password: {
            element: document.getElementById('password'),
            message: document.getElementById('password-message'),
            validate: (value) => {
                if (value.length < 6) return 'Password must be at least 6 characters';
                if (!/[A-Z]/.test(value)) return 'Password must contain at least one uppercase letter';
                if (!/[0-9]/.test(value)) return 'Password must contain at least one number';
                return null;
            }
        }
    };
    
    // Add real-time validation
    Object.values(fields).forEach(field => {
        if (field.element && field.message) {
            field.element.addEventListener('input', () => {
                const error = field.validate(field.element.value);
                if (error) {
                    field.message.textContent = error;
                    field.message.className = 'validation-message invalid';
                    field.element.style.borderColor = 'var(--secondary-pink)';
                } else {
                    field.message.textContent = '✓ Valid';
                    field.message.className = 'validation-message valid';
                    field.element.style.borderColor = 'var(--secondary-emerald)';
                }
            });
        }
    });
    
    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        Object.values(fields).forEach(field => {
            if (field.element && field.message) {
                const error = field.validate(field.element.value);
                if (error) {
                    field.message.textContent = error;
                    field.message.className = 'validation-message invalid';
                    field.element.style.borderColor = 'var(--secondary-pink)';
                    isValid = false;
                }
            }
        });
        
        if (isValid) {
            showNotification('Form submitted successfully!', 'success');
            form.reset();
            Object.values(fields).forEach(field => {
                if (field.message) {
                    field.message.textContent = '';
                    field.message.className = 'validation-message';
                }
                if (field.element) {
                    field.element.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                }
            });
        } else {
            showNotification('Please fix the errors above', 'error');
        }
    });
}

// Local Storage Demo
function saveToStorage() {
    const input = document.getElementById('storage-input');
    const display = document.getElementById('storage-display');
    
    if (!input || !display) return;
    
    const data = input.value.trim();
    if (!data) {
        showNotification('Please enter some data to store', 'error');
        return;
    }
    
    const timestamp = new Date().toLocaleString();
    const storageData = {
        data: data,
        timestamp: timestamp
    };
    
    localStorage.setItem('demoData', JSON.stringify(storageData));
    input.value = '';
    showNotification('Data saved to localStorage!', 'success');
    loadFromStorage();
}

function loadFromStorage() {
    const display = document.getElementById('storage-display');
    if (!display) return;
    
    const stored = localStorage.getItem('demoData');
    if (stored) {
        try {
            const data = JSON.parse(stored);
            display.innerHTML = `
                <strong>Data:</strong> ${data.data}<br>
                <strong>Saved:</strong> ${data.timestamp}
            `;
        } catch (e) {
            display.textContent = 'Error loading data';
        }
    } else {
        display.textContent = 'No data stored';
    }
}

function clearStorage() {
    localStorage.removeItem('demoData');
    const display = document.getElementById('storage-display');
    if (display) {
        display.textContent = 'No data stored';
    }
    showNotification('Storage cleared!', 'info');
}

// Fetch API Demo
function fetchData() {
    const loading = document.getElementById('fetch-loading');
    const result = document.getElementById('fetch-result');
    
    if (!loading || !result) return;
    
    loading.classList.remove('d-none');
    result.innerHTML = '';
    
    // Simulate API call with random user data
    setTimeout(() => {
        loading.classList.add('d-none');
        
        const users = [
            {
                name: 'John Doe',
                email: 'john.doe@example.com',
                location: 'New York, USA',
                avatar: 'https://via.placeholder.com/60x60/6B46C1/FFFFFF?text=JD'
            },
            {
                name: 'Jane Smith',
                email: 'jane.smith@example.com',
                location: 'London, UK',
                avatar: 'https://via.placeholder.com/60x60/3B82F6/FFFFFF?text=JS'
            },
            {
                name: 'Bob Johnson',
                email: 'bob.johnson@example.com',
                location: 'Toronto, Canada',
                avatar: 'https://via.placeholder.com/60x60/F59E0B/FFFFFF?text=BJ'
            }
        ];
        
        const randomUser = users[Math.floor(Math.random() * users.length)];
        
        result.innerHTML = `
            <div class="user-card">
                <img src="${randomUser.avatar}" alt="User Avatar" class="user-avatar">
                <div class="user-info">
                    <h6>${randomUser.name}</h6>
                    <p><strong>Email:</strong> ${randomUser.email}</p>
                    <p><strong>Location:</strong> ${randomUser.location}</p>
                </div>
            </div>
        `;
        
        showNotification('User data fetched successfully!', 'success');
    }, 1500);
}

// Initialize JavaScript page demos
function initJavaScriptDemos() {
    initEventDemo();
    initFormValidation();
    loadFromStorage();
    
    // Add global functions for button clicks
    window.addElement = addElement;
    window.changeColor = changeColor;
    window.removeElement = removeElement;
    window.startTimer = startTimer;
    window.pauseTimer = pauseTimer;
    window.resetTimer = resetTimer;
    window.saveToStorage = saveToStorage;
    window.loadFromStorage = loadFromStorage;
    window.clearStorage = clearStorage;
    window.fetchData = fetchData;
}

// Enhanced number animation function
function animateNumber(element, target) {
    if (!element) return;
    
    const current = parseInt(element.textContent) || 0;
    const increment = (target - current) / 20;
    let currentValue = current;
    
    const timer = setInterval(() => {
        currentValue += increment;
        if ((increment > 0 && currentValue >= target) || (increment < 0 && currentValue <= target)) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(currentValue);
        }
    }, 50);
}
