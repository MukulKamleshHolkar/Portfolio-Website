/**
 * App.jsx
 * Root component. Manages dark/light mode state and renders all sections.
 * Wraps everything in MUI's ThemeProvider + CssBaseline.
 */
import { useState, useMemo } from 'react';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import { darkTheme, lightTheme } from './theme/index.js';

import Navbar     from './components/Navbar/Navbar.jsx';
import Hero       from './components/Hero/Hero.jsx';
import About      from './components/About/About.jsx';
import Skills     from './components/Skills/Skills.jsx';
import Experience from './components/Experience/Experience.jsx';
import Projects   from './components/Projects/Projects.jsx';
import Contact    from './components/Contact/Contact.jsx';
import Footer     from './components/Footer/Footer.jsx';

// Global reveal styles injected once
const revealStyles = `
  .reveal {
    opacity: 0;
    transform: translateY(18px);
    transition: opacity 0.55s ease, transform 0.55s ease;
  }
  .reveal.reveal-visible {
    opacity: 1;
    transform: translateY(0);
  }
  .reveal-d1 { transition-delay: 0.08s !important; }
  .reveal-d2 { transition-delay: 0.16s !important; }
  .reveal-d3 { transition-delay: 0.24s !important; }
  .reveal-d4 { transition-delay: 0.32s !important; }

  @keyframes blink {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0; }
  }
  .typing-cursor {
    display: inline-block;
    width: 2px;
    height: 1em;
    background: currentColor;
    vertical-align: middle;
    margin-left: 2px;
    animation: blink 1s step-end infinite;
  }
  html { scroll-padding-top: 60px; }
`;

function App() {
  const [mode, setMode] = useState('dark');
  const theme = useMemo(() => (mode === 'dark' ? darkTheme : lightTheme), [mode]);
  const toggleMode = () => setMode(prev => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {/* Inject global reveal animation styles */}
      <style>{revealStyles}</style>

      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        <Navbar mode={mode} toggleMode={toggleMode} />

        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
        </main>

        <Footer />
      </Box>
    </ThemeProvider>
  );
}

export default App;
