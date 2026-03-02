/**
 * components/Hero/Hero.jsx
 * Full-viewport hero section with typing animation, stats, and code card.
 * Uses MUI Grid for responsive layout.
 */
import { useEffect } from 'react';
import {
  Box, Container, Grid, Typography, Button,
  Paper, useTheme,
} from '@mui/material';
import DownloadIcon      from '@mui/icons-material/Download';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import useTyping         from '../../hooks/useTyping.js';
// Download Resume

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/public/MUKUL_HOLKAR_Resume_.pdf";
    link.download = "Mukul_Resume.pdf";
    link.click();
  };

// ── Typing phrases ──
const PHRASES = [
  'Front-End Developer',
  'React.js Engineer',
  'UI Developer',
  'JavaScript Developer',
];

// ── Stats data ──
const STATS = [
  { num: '4+',  label: 'Years Exp.'  },
  { num: '3',   label: 'Companies'   },
  { num: '15+', label: 'Components'  },
  { num: '40%', label: 'Perf. boost' },
];

// ── Code snippet lines ──
const CODE_LINES = [
  { indent: 0, content: <><span style={{color:'#999',fontStyle:'italic'}}>// developer.js</span></> },
  { indent: 0, content: <><span style={{color:'#82aaff'}}>const</span>{' '}<span style={{color:'#e8e8e8'}}>Mukul</span>{' = {'}</> },
  { indent: 1, content: <>role: <span style={{color:'#98c379'}}>'Front-End Dev'</span>,</> },
  { indent: 1, content: <>stack: [</> },
  { indent: 2, content: <><span style={{color:'#98c379'}}>'React.js'</span>,</> },
  { indent: 2, content: <><span style={{color:'#98c379'}}>'JavaScript'</span>,</> },
  { indent: 2, content: <><span style={{color:'#98c379'}}>'Material UI'</span>,</> },
  { indent: 2, content: <><span style={{color:'#98c379'}}>'Redux Toolkit'</span>,</> },
  { indent: 1, content: <>],</> },
  { indent: 1, content: <>experience: <span style={{color:'#4f8ef7'}}>4</span>,</> },
  { indent: 1, content: <>available: <span style={{color:'#4f8ef7'}}>true</span>,</> },
  { indent: 0, content: <>{'};'}</> },
  { indent: 0, content: <>&nbsp;</> },
  { indent: 0, content: <><span style={{color:'#82aaff'}}>export default</span>{' '}<span style={{color:'#e8e8e8'}}>Mukul</span>;</> },
];

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export default function Hero() {
  const theme   = useTheme();
  const isDark  = theme.palette.mode === 'dark';
  const accent  = theme.palette.primary.main;
  const divider = theme.palette.divider;
  const typed   = useTyping(PHRASES);

  return (
    <Box
      id="hero"
      component="section"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        pt: '60px',
        pb: { xs: 6, md: 0 },
        bgcolor: 'background.default',
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
        <Grid container spacing={{ xs: 4, md: 8 }} alignItems="center">

          {/* ── Left: text content ── */}
          <Grid item xs={12} md={7}>

            {/* Available badge */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: accent }} />
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: accent,
                  fontSize: '0.7rem',
                }}
              >
                Open to opportunities
              </Typography>
            </Box>

            {/* Name */}
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2.2rem', sm: '3rem', md: '3.8rem' },
                fontWeight: 700,
                color: 'text.primary',
                mb: 1.5,
              }}
            >
              Mukul Holkar
            </Typography>

            {/* Typing title */}
            <Typography
              variant="h6"
              sx={{
                fontWeight: 400,
                color: 'text.secondary',
                mb: 2.5,
                fontSize: { xs: '0.97rem', md: '1.1rem' },
                minHeight: '1.75em',
              }}
            >
              <Box component="span" sx={{ color: accent, fontWeight: 500 }}>
                {typed}
              </Box>
              <Box
                component="span"
                className="typing-cursor"
                sx={{ color: accent }}
              />
            </Typography>

            {/* Bio */}
            <Typography
              variant="body1"
              sx={{
                color: 'text.secondary',
                mb: 3.5,
                maxWidth: 480,
                lineHeight: 1.8,
                fontSize: '0.93rem',
              }}
            >
              Front-End Developer with 4+ years of experience building scalable,
              responsive web applications using React.js, JavaScript (ES6+), and Material UI.
              Focused on clean code, performance, and great user experiences.
            </Typography>

            {/* CTA buttons */}
            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                startIcon={<DownloadIcon sx={{ fontSize: 16 }} />}
                onClick={handleDownload}
                sx={{
                  bgcolor: accent,
                  color: '#fff',
                  '&:hover': { bgcolor: accent, opacity: 0.85 },
                  fontSize: '0.86rem',
                }}
              >
                Download Resume
              </Button>
              <Button
                variant="outlined"
                startIcon={<EmailOutlinedIcon sx={{ fontSize: 16 }} />}
                onClick={() => scrollTo('contact')}
                sx={{ fontSize: '0.86rem' }}
              >
                Contact Me
              </Button>
            </Box>

            {/* Stats */}
            <Box
              sx={{
                display: 'flex',
                gap: { xs: 2.5, sm: 3.5 },
                mt: 4,
                pt: 3,
                borderTop: `1px solid ${divider}`,
                flexWrap: 'wrap',
              }}
            >
              {STATS.map(({ num, label }) => (
                <Box key={label}>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 700,
                      color: 'text.primary',
                      lineHeight: 1,
                      mb: 0.4,
                      fontSize: { xs: '1.4rem', md: '1.6rem' },
                    }}
                  >
                    {num}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      color: 'text.disabled',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      fontWeight: 500,
                      fontSize: '0.68rem',
                    }}
                  >
                    {label}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Grid>

          {/* ── Right: code card ── */}
          <Grid item xs={12} md={5}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2.5, sm: 3 },
                borderRadius: 2,
                fontFamily: '"Courier New", monospace',
                fontSize: { xs: '0.75rem', sm: '0.8rem' },
                lineHeight: 1.8,
                color: 'text.secondary',
                bgcolor: 'background.paper',
                border: `1px solid ${divider}`,
                overflow: 'hidden',
              }}
            >
              {/* Traffic lights */}
              <Box sx={{ display: 'flex', gap: '6px', mb: 2 }}>
                {['#ff5f57', '#febc2e', '#28c840'].map(c => (
                  <Box key={c} sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: c }} />
                ))}
              </Box>

              {/* Code lines */}
              {CODE_LINES.map((line, i) => (
                <Box key={i} sx={{ ml: line.indent * 2 + 'ch' }}>
                  {line.content}
                </Box>
              ))}
            </Paper>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}
