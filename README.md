# T Manohar Reddy - Portfolio Website

A modern, responsive portfolio website built with React, Vite, and Tailwind CSS. Inspired by professional portfolio designs.

## Features

✨ **Modern Design** - Clean and professional dark theme
📱 **Responsive** - Works seamlessly on all devices
⚡ **Fast Performance** - Built with Vite for optimized builds
🎨 **Beautiful UI** - Tailwind CSS for elegant styling
📧 **Contact Form** - Email integration for inquiries

## Sections

- **Header** - Navigation bar with links to all sections
- **Hero** - Eye-catching introduction with call-to-action buttons
- **About** - Professional background and vision
- **Skills** - Technology skills with progress bars
- **Contact** - Contact form and social links
- **Footer** - Copyright and navigation links

## Setup & Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the portfolio directory:

```bash
cd portfolio
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## Preview Production Build

```bash
npm run preview
```

## Customization

### Update Your Information

Edit the following components to customize your portfolio:

1. **Header** (`src/components/Header.jsx`) - Update name and links
2. **Hero** (`src/components/Hero.jsx`) - Update title, bio, and social links
3. **About** (`src/components/About.jsx`) - Update biography and experience
4. **Skills** (`src/components/Skills.jsx`) - Add/remove skills and technologies
5. **Contact** (`src/components/Contact.jsx`) - Update email address
6. **Footer** (`src/components/Footer.jsx`) - Update copyright year

### Colors & Styling

Modify colors in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      accent: "#0066cc", // Change primary accent color
    },
  },
}
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project" and import your repository
4. Select the `portfolio` folder as root directory
5. Click "Deploy"

### Deploy to Other Platforms

- **Netlify**: Connect GitHub repo, set build command to `npm run build`
- **GitHub Pages**: Use `gh-pages` package
- **Any Static Host**: Use the `dist` folder from `npm run build`

## Project Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── index.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Technologies Used

- **React** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript ES6+** - Modern JavaScript

## Tips for Better Results

1. Add high-quality profile images
2. Update all social media links
3. Customize colors to match your brand
4. Add more projects/case studies if needed
5. Test on mobile devices before deployment
6. Use SEO meta tags for better visibility

## License

This portfolio template is free to use and modify for your personal use.

## Contact

For questions or suggestions about this template, feel free to reach out!

---

**Happy coding! 🚀**
