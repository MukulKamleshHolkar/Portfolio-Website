/**
 * components/Footer/Footer.jsx
 * Simple footer: name, copyright, social icons, back-to-top.
 */
import {
  Box, Container, Typography, useTheme,
} from '@mui/material';
import GitHubIcon   from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

const SOCIALS = [
  { icon: <GitHubIcon   sx={{ fontSize: 15 }} />, href: 'https://github.com/',   label: 'GitHub'   },
  { icon: <LinkedInIcon sx={{ fontSize: 15 }} />, href: 'https://linkedin.com/', label: 'LinkedIn' },
];

function scrollTop() {
  document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
}

export default function Footer() {
  const theme   = useTheme();
  const accent  = theme.palette.primary.main;
  const divider = theme.palette.divider;
  const isDark  = theme.palette.mode === 'dark';
  const softBg  = isDark ? '#1a1a1a' : '#f5f5f5';

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: softBg,
        borderTop: `1px solid ${divider}`,
        py: 3.5,
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: { sm: 'center' },
            justifyContent: 'space-between',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2,
          }}
        >
          {/* Left: name + copyright */}
          <Box>
            <Typography fontWeight={700} sx={{ fontSize: '0.88rem', color: 'text.primary', mb: 0.4 }}>
              Mukul Holkar
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.disabled', fontSize: '0.75rem' }}>
              © 2025 · Front-End Developer
            </Typography>
          </Box>

          {/* Right: socials + back to top */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
            {SOCIALS.map(({ icon, href, label }) => (
              <Box
                key={label}
                component="a"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                sx={{
                  width: 32, height: 32,
                  borderRadius: '7px',
                  border: `1px solid ${divider}`,
                  bgcolor: 'background.paper',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'text.secondary',
                  transition: 'all 0.25s',
                  '&:hover': { borderColor: accent, color: accent, bgcolor: `${accent}14` },
                }}
              >
                {icon}
              </Box>
            ))}

            {/* Back to top */}
            <Box
              onClick={scrollTop}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                fontSize: '0.75rem',
                fontWeight: 500,
                color: 'text.disabled',
                border: `1px solid ${divider}`,
                borderRadius: '20px',
                px: 1.5, py: 0.75,
                cursor: 'pointer',
                transition: 'all 0.25s',
                '&:hover': { color: 'text.primary', borderColor: 'text.disabled' },
              }}
            >
              <KeyboardArrowUpIcon sx={{ fontSize: 14 }} />
              Top
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
