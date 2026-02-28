/**
 * components/Navbar/Navbar.jsx
 * Fixed top navigation bar using MUI AppBar + Toolbar.
 * Features: smooth scroll, active link tracking, hamburger for mobile,
 * dark/light toggle via DarkModeIcon / LightModeIcon.
 */
import { useState, useEffect } from 'react';
import {
  AppBar, Toolbar, Box, Button, IconButton,
  Drawer, List, ListItemButton, ListItemText,
  useTheme, useMediaQuery, Typography,
} from '@mui/material';
import MenuIcon       from '@mui/icons-material/Menu';
import CloseIcon      from '@mui/icons-material/Close';
import DarkModeIcon   from '@mui/icons-material/DarkMode';
import LightModeIcon  from '@mui/icons-material/LightMode';

const NAV_LINKS = [
  { label: 'Home',       id: 'hero'       },
  { label: 'About',      id: 'about'      },
  { label: 'Skills',     id: 'skills'     },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects',   id: 'projects'   },
  { label: 'Contact',    id: 'contact'    },
];

function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export default function Navbar({ mode, toggleMode }) {
  const theme                  = useTheme();
  const isMobile               = useMediaQuery(theme.breakpoints.down('md'));
  const [scrolled, setScrolled] = useState(false);
  const [active,   setActive]   = useState('hero');
  const [drawerOpen, setDrawer] = useState(false);

  // Navbar background on scroll
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      let cur = 'hero';
      NAV_LINKS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) cur = id;
      });
      setActive(cur);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close drawer when resizing back to desktop
  useEffect(() => {
    if (!isMobile) setDrawer(false);
  }, [isMobile]);

  const isDark  = mode === 'dark';
  const accent  = theme.palette.primary.main;
  const divider = theme.palette.divider;

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: scrolled ? 'background.default' : 'transparent',
          borderBottom: scrolled ? `1px solid ${divider}` : 'none',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          transition: 'all 0.25s ease',
          height: 60,
          justifyContent: 'center',
        }}
      >
        <Toolbar
          sx={{
            maxWidth: 1040,
            width: '100%',
            mx: 'auto',
            px: { xs: 2, sm: 3 },
            minHeight: '60px !important',
          }}
        >
          {/* Logo */}
          <Typography
            variant="body1"
            fontWeight={700}
            sx={{
              cursor: 'pointer',
              letterSpacing: '-0.02em',
              color: 'text.primary',
              flexGrow: 0,
              mr: 'auto',
              fontSize: '0.97rem',
            }}
            onClick={() => scrollTo('hero')}
          >
            Mukul{' '}
            <Box component="span" sx={{ color: accent }}>
              Holkar
            </Box>
          </Typography>

          {/* Desktop nav links */}
          {!isMobile && (
            <Box sx={{ display: 'flex', gap: 0.5, mx: 2 }}>
              {NAV_LINKS.map(({ label, id }) => (
                <Button
                  key={id}
                  onClick={() => scrollTo(id)}
                  size="small"
                  sx={{
                    fontSize: '0.84rem',
                    fontWeight: 500,
                    color: active === id ? 'text.primary' : 'text.secondary',
                    bgcolor: active === id ? 'action.hover' : 'transparent',
                    px: 1.5,
                    py: 0.75,
                    minWidth: 0,
                    '&:hover': { bgcolor: 'action.hover', color: 'text.primary' },
                  }}
                >
                  {label}
                </Button>
              ))}
            </Box>
          )}

          {/* Theme toggle */}
          <IconButton
            onClick={toggleMode}
            size="small"
            aria-label="Toggle theme"
            sx={{
              border: `1px solid ${divider}`,
              borderRadius: '50%',
              width: 34,
              height: 34,
              color: 'text.secondary',
              '&:hover': { color: 'text.primary', borderColor: 'text.disabled' },
            }}
          >
            {isDark ? <LightModeIcon sx={{ fontSize: 16 }} /> : <DarkModeIcon sx={{ fontSize: 16 }} />}
          </IconButton>

          {/* Hamburger (mobile only) */}
          {isMobile && (
            <IconButton
              onClick={() => setDrawer(true)}
              size="small"
              sx={{ ml: 1, color: 'text.primary' }}
              aria-label="Open menu"
            >
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawer(false)}
        PaperProps={{
          sx: {
            width: '100%',
            maxWidth: 320,
            bgcolor: 'background.default',
            border: 'none',
            p: 2,
          },
        }}
      >
        {/* Drawer header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography fontWeight={700} fontSize="0.97rem">
            Mukul <Box component="span" sx={{ color: accent }}>Holkar</Box>
          </Typography>
          <IconButton onClick={() => setDrawer(false)} size="small" sx={{ color: 'text.secondary' }}>
            <CloseIcon />
          </IconButton>
        </Box>

        {/* Drawer nav links */}
        <List disablePadding>
          {NAV_LINKS.map(({ label, id }) => (
            <ListItemButton
              key={id}
              onClick={() => { scrollTo(id); setDrawer(false); }}
              selected={active === id}
              sx={{
                borderRadius: 1,
                mb: 0.5,
                '&.Mui-selected': {
                  bgcolor: 'action.selected',
                  color: accent,
                },
                '& .MuiListItemText-primary': {
                  fontSize: '1rem',
                  fontWeight: 500,
                },
              }}
            >
              <ListItemText primary={label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </>
  );
}
