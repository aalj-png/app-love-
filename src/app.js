/**
 * App Love - Interactive Love Application
 * Version: 1.0.0
 * Author: aalj-png
 */

// Configuration
const CONFIG = {
  messages: {
    success: 'Ana tanbghik 😍❤️',
    subtitle: 'nta/nti hayat dyali 💕',
    button: 'Wach Katbghini? 😏'
  },
  animation: {
    duration: 300,
    duration_ms: 300
  },
  button: {
    escape_distance: 75
  }
};

// DOM Elements
const elements = {
  btnYes: document.querySelector('.btn-yes'),
  btnNo: document.querySelector('.btn-no'),
  popup: document.querySelector('.popup'),
  popupCloseBtn: document.querySelector('.popup-btn')
};

// Application State
let state = {
  isPopupOpen: false,
  isButtonEscaping: false,
  clickCount: 0
};

/**
 * Initialize the application
 */
function init() {
  setupEventListeners();
  console.log('❤️ App Love initialized successfully');
}

/**
 * Setup all event listeners
 */
function setupEventListeners() {
  elements.btnYes.addEventListener('click', handleYesClick);
  elements.btnNo.addEventListener('mouseenter', handleNoHover);
  elements.btnNo.addEventListener('click', handleNoClick);
  elements.popupCloseBtn.addEventListener('click', closePopup);
}

/**
 * Handle YES button click
 */
function handleYesClick() {
  state.clickCount++;
  console.log(`Yes clicked! Count: ${state.clickCount}`);
  
  // Add animation effect
  elements.btnYes.style.transform = 'scale(0.95)';
  setTimeout(() => {
    elements.btnYes.style.transform = 'scale(1)';
  }, 100);
  
  showPopup();
}

/**
 * Handle NO button hover (escape behavior)
 */
function handleNoHover(e) {
  if (state.isButtonEscaping) return;
  
  state.isButtonEscaping = true;
  
  const randomX = (Math.random() * 2 - 1) * CONFIG.button.escape_distance;
  const randomY = (Math.random() * 2 - 1) * CONFIG.button.escape_distance;
  
  elements.btnNo.style.transform = `translate(${randomX}px, ${randomY}px)`;
  elements.btnNo.classList.add('escaped');
  
  setTimeout(() => {
    state.isButtonEscaping = false;
  }, CONFIG.animation.duration_ms);
}

/**
 * Handle NO button click
 */
function handleNoClick() {
  console.log('No clicked!');
  // Can add custom behavior here
}

/**
 * Show popup notification
 */
function showPopup() {
  state.isPopupOpen = true;
  elements.popup.classList.add('show');
  console.log('Popup shown');
}

/**
 * Close popup notification
 */
function closePopup() {
  state.isPopupOpen = false;
  elements.popup.classList.remove('show');
  
  // Reset button position
  elements.btnNo.style.transform = 'translate(0, 0)';
  elements.btnNo.classList.remove('escaped');
  
  console.log('Popup closed');
}

/**
 * Utility: Log analytics (can be extended)
 */
function logAnalytics(event, data = {}) {
  const timestamp = new Date().toISOString();
  console.log(`📊 [${timestamp}] ${event}`, data);
  // Can integrate with analytics service here
}

/**
 * Error handling
 */
window.addEventListener('error', (error) => {
  console.error('❌ Application error:', error);
  logAnalytics('error', { message: error.message });
});

/**
 * Initialize when DOM is ready
 */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Expose API for debugging (optional)
window.AppLove = {
  state,
  config: CONFIG,
  methods: {
    showPopup,
    closePopup,
    logState: () => console.log(state)
  }
};
