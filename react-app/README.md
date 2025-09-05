# FE Assignment - A1: Layout Implementation

React TypeScript project với TailwindCSS và Redux Toolkit, được tạo để implement Figma design pixel-perfect.

## 🚀 Tech Stack

- **React 18** với TypeScript
- **TailwindCSS** cho styling
- **Redux Toolkit** cho state management
- **PostCSS** & **Autoprefixer**

## 📁 Project Structure

```
src/
├── components/          # Reusable React components
│   ├── common/         # Shared components (buttons, inputs)
│   ├── layout/         # Layout components (header, footer)
│   └── sections/       # Page sections
├── pages/              # Page components
├── store/              # Redux store configuration
├── hooks/              # Custom hooks (including Redux hooks)
├── assets/             # Static assets (images, icons, fonts)
├── styles/             # Additional CSS files
├── utils/              # Utility functions
└── types/              # TypeScript type definitions
```

## 🛠️ Setup & Installation

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start development server:**

   ```bash
   npm start
   ```

   Mở [http://localhost:3000](http://localhost:3000) để xem trong browser.

3. **Build for production:**
   ```bash
   npm run build
   ```

## 📋 A1 Implementation Checklist

- [ ] **Figma Analysis**

  - [ ] Import Figma design file
  - [ ] Analyze components and layout structure
  - [ ] Extract colors, fonts, spacing values
  - [ ] Identify interactive elements

- [ ] **Font Setup**

  - [ ] Extract exact fonts from Figma
  - [ ] Configure font loading (Google Fonts/local)
  - [ ] Update TailwindCSS font configuration

- [ ] **Color & Spacing**

  - [ ] Extract color palette from Figma
  - [ ] Configure TailwindCSS custom colors
  - [ ] Set up spacing scale to match design

- [ ] **Component Implementation**

  - [ ] Create base components (buttons, inputs, etc.)
  - [ ] Implement layout components
  - [ ] Build page sections
  - [ ] Ensure pixel-perfect accuracy

- [ ] **Interactive States**

  - [ ] Implement hover effects
  - [ ] Add carousel functionality (if needed)
  - [ ] Handle click states and animations
  - [ ] Test responsive behavior

- [ ] **Quality Assurance**
  - [ ] Cross-browser testing
  - [ ] Mobile responsiveness
  - [ ] Performance optimization
  - [ ] Code review and cleanup

## 🎨 Design Implementation Guidelines

1. **Pixel Perfect**: Use browser dev tools to measure and match exact dimensions
2. **Responsive**: Ensure design works on mobile, tablet, and desktop
3. **Performance**: Optimize images and minimize bundle size
4. **Accessibility**: Follow WCAG guidelines for accessible UI
5. **Code Quality**: Clean, maintainable, and well-documented code

## 📚 Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (use with caution)

## 🔧 Development Tools

- **TailwindCSS IntelliSense** - VS Code extension for better development experience
- **Redux DevTools** - Browser extension for debugging Redux state
- **React Developer Tools** - Browser extension for React debugging

## 📝 Next Steps

1. Share your Figma design link
2. Analyze the design components and structure
3. Start implementing components from the design
4. Test and refine for pixel-perfect accuracy

---

**Assignment**: Junior Front-end Engineer - Aug 2025  
**Company**: River Flow Solutions, JSC  
**Focus**: A1 - Layout Implementation (Figma to Code)
