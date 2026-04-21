/**
 * Configuration centralisée pour App Love
 * Permet une customisation facile sans modifier app.js
 */

export const APP_CONFIG = {
  // Application Info
  app: {
    name: 'App Love',
    version: '1.0.0',
    author: 'aalj-png',
    url: 'https://app-love.vercel.app'
  },

  // Messages
  messages: {
    header: '💖 Love App',
    question: 'Wach Katbghini? 😏',
    btn_yes: 'AH ❤️',
    btn_no: 'LA 😅',
    popup_title: 'Ana tanbghik 😍❤️',
    popup_subtitle: 'nta/nti hayat dyali 💕',
    popup_button: 'OK 💋'
  },

  // Couleurs (CSS Variables)
  colors: {
    primary: '#e91e63',
    primary_light: '#ff9a9e',
    primary_dark: '#c2185b',
    white: '#ffffff',
    gray: '#666666'
  },

  // Animation timings (en ms)
  timings: {
    popup_transition: 300,
    button_escape: 300,
    float_animation: 3000
  },

  // Comportement des boutons
  buttons: {
    escape_distance: 75,           // Distance d'échappement en pixels
    enable_escape_on_click: false, // S'échappe au clic aussi
    vibrate_on_yes: true          // Vibration au clic YES
  },

  // Images
  images: {
    heart_icon: 'https://cdn-icons-png.flaticon.com/512/616/616408.png'
  },

  // Debug & Analytics
  debug: {
    enabled: false,
    log_clicks: true,
    log_state: true
  },

  // Analytics (intégration optionnelle)
  analytics: {
    enabled: false,
    provider: 'google', // ou 'custom'
    tracking_id: ''
  }
};

// Export pour usage global
window.APP_CONFIG = APP_CONFIG;
