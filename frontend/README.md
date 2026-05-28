# Portfolio Frontend

React.js frontend for personal portfolio website with modern UI/UX design.

## Features
- Responsive design (mobile, tablet, desktop)
- Dark/Light mode toggle
- Project showcase
- Skills display with proficiency levels
- About section with education and experience
- Contact form
- Social media links
- Modern CSS with CSS variables

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests

## Build for Production

```bash
npm run build
```

This creates a `build` folder with optimized production build.

## Customization

Update the following files with your information:

- `src/pages/Home.js` - Hero section and homepage content
- `src/components/Footer.js` - Footer information and social links
- `src/pages/About.js` - Bio, education, and experience (fetched from API)
- Add your projects and skills via the API

## Environment Variables

Frontend connects to backend API at `http://localhost:5000` by default. 
Modify the `proxy` field in `package.json` for different backend URLs.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
