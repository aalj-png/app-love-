# 💖 App Love

[![Vercel](https://img.shields.io/badge/Deployed-Vercel-000000?style=for-the-badge&logo=vercel)](https://app-love.vercel.app)

Une application web interactive et mignonne pour demander **"Wach Katbghini?"** à ta personne préférée! 😏💕

## ✨ Features

- 🎨 **Interface moderne et responsive** - Parfait sur mobile et desktop
- ❤️ **Animations fluides** - Expérience utilisateur fluide et naturelle
- 🎯 **Bouton "NO" qui s'échappe** - Le bouton qui fuit quand tu veux le cliquer!
- 💕 **Message surprise** - Un message mignon qui apparaît après
- 📱 **Phone mockup design** - Imite un téléphone réaliste
- ⚡ **Performance optimisée** - Chargement rapide

## 📁 Structure du Projet

```
app-love/
├── index.html          # Point d'entrée principal
├── package.json        # Configuration npm
├── vercel.json        # Configuration Vercel
├── README.md          # Documentation
├── .gitignore         # Git ignore
└── src/
    ├── styles.css     # Styles CSS (CSS Variables, responsive)
    ├── app.js         # Logique JavaScript modulaire
    └── config.js      # Configuration (optionnel)
```

## 🚀 Installation & Utilisation

### Locale (sans Node.js)
1. Clone le repo
2. Ouvre `index.html` dans ton navigateur
3. C'est tout! 🎉

### Avec npm
```bash
npm install
npm start
```

## 🛠️ Technologies

- **HTML5** - Structure sémantique
- **CSS3** - Styles modernes avec variables CSS
- **Vanilla JavaScript** - Pas de dépendances externes
- **Vercel** - Hébergement gratuit

## 📱 Responsive Design

L'app est optimisée pour:
- 📱 Téléphones (320px+)
- 💻 Tablettes (768px+)
- 🖥️ Desktops (1024px+)

## 🎨 Customisation

Modifier les couleurs dans `src/styles.css`:

```css
:root {
  --primary-color: #e91e63;      /* Couleur principale */
  --primary-light: #ff9a9e;      /* Couleur claire */
  --primary-dark: #c2185b;       /* Couleur foncée */
  /* ... */
}
```

Modifier les messages dans `src/app.js`:

```javascript
const CONFIG = {
  messages: {
    success: 'Ton message ici',
    subtitle: 'Sous-titre ici',
    button: 'Texte du bouton'
  }
};
```

## 📊 Debug Mode

Dans la console du navigateur:
```javascript
AppLove.logState()  // Voir l'état de l'app
AppLove.config      // Configuration
AppLove.methods     // Fonctions disponibles
```

## 📦 Déploiement

### Sur Vercel (recommandé)
1. Connecte ton repo GitHub à Vercel
2. Vercel détecte automatiquement que c'est un site statique
3. Deploy! ✨

### Hébergement statique
Fonctionne sur n'importe quel hébergement:
- Netlify
- GitHub Pages
- Firebase Hosting
- etc.

## 📄 License

MIT - Libre d'utilisation

## 👨‍💻 Author

**aalj-png**

---

**Made with ❤️ and a lot of love vibes** 💕

*Si tu aimes ce projet, laisse une ⭐ sur GitHub!*
