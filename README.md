
# Global Help — Professional Diagram Platform

A professional, curriculum-aligned educational diagram platform built with modern web technologies. Global Help provides high-quality diagrams organized by subject and country curriculum, designed to serve teachers and educational institutions worldwide.

## 🌟 Features

- **9 Subject Areas**: Mathematics, Science, Geography, Art, History, Languages, Computer Science, Music, and Physical Education
- **15+ Countries**: Curriculum-specific diagrams for US, UK, Brazil, Canada, Australia, Germany, France, Japan, India, China, and more
- **Multiple Formats**: All diagrams available in SVG, PNG, and PDF formats
- **Professional Design**: Modern, Stripe-inspired UI with clean gradients and animations
- **Responsive**: Mobile-first design that works on all screen sizes
- **Fast Performance**: Built with Vite for lightning-fast development and builds

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite 5
- **Routing**: React Router v7
- **Styling**: Tailwind CSS v3
- **Language**: JavaScript (ES Modules)

## 📁 Project Structure

```
global-help-site/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── CountryCard.jsx
│   │   ├── DiagramCard.jsx
│   │   ├── Layout.jsx
│   │   └── SubjectCard.jsx
│   ├── data/            # Configuration and data
│   │   └── config.js
│   ├── pages/           # Route pages
│   │   ├── Home.jsx
│   │   ├── Browse.jsx
│   │   ├── SubjectHub.jsx
│   │   └── CountryCurriculum.jsx
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── styles.css       # Global styles
├── index.html           # HTML template
├── package.json         # Dependencies
├── tailwind.config.js   # Tailwind configuration
└── vite.config.js       # Vite configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or fork on Replit
2. Install dependencies:
```bash
npm install
```

### Development

Run the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5000`

### Building for Production

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## 🌐 Deployment

This project is optimized for deployment:

1. **Automatic Deployment**: Click the Run button to start the development server
2. **Production Deployment**: Use Replit's Deployments feature to publish your app
3. **Custom Domains**: Configure custom domains in the Deployment settings
4. **Subdomain Mapping**: For subject-specific subdomains (e.g., `math.globalhelp.com`), configure DNS CNAME records pointing to your Replit deployment

## 📚 Routes

- `/` - Homepage with subject overview
- `/browse` - Browse all diagrams across subjects
- `/subject/:subjectId` - Subject hub page (e.g., `/subject/math`)
- `/subject/:subjectId/:countryCode` - Country-specific curriculum page (e.g., `/subject/math/us`)

## 🎨 Design System

The platform features a professional design with:

- **Color Scheme**: Blue and white gradients with subject-specific accent colors
- **Typography**: Clean, readable fonts with proper hierarchy
- **Components**: Reusable cards, buttons, and navigation elements
- **Animations**: Subtle hover effects, transitions, and fade-in animations
- **Accessibility**: High-contrast, print-ready diagrams

## 📊 Adding Diagrams

To add actual diagrams to the platform:

1. Create the directory structure: `/assets/subject/{subject}/country/{country}/`
2. Add your SVG, PNG, or PDF files to the appropriate folders
3. Update the diagram metadata in `src/data/config.js`

Example structure:
```
/assets/
  /math/
    /us/
      pythagorean-theorem.svg
      quadratic-formula.png
    /uk/
      ...
  /science/
    ...
```

## 🔧 Configuration

Main configuration is located in `src/data/config.js`:

- **subjects**: Array of subject definitions with icons, colors, and IDs
- **countries**: List of supported countries with codes and flags
- **sampleDiagrams**: Sample diagram data organized by subject

## 📝 License

This project is licensed under the terms specified in the LICENSE file.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

## 📞 Support

For questions or support, please open an issue on the repository or contact the development team.

---

**Built with ❤️ for educators worldwide**
