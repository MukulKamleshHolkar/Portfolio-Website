/**
 * components/About/About.jsx
 * About section: bio text, contact info chips, and education timeline.
 * Uses MUI Grid, Typography, Paper, and custom reveal animations.
 */
import { useRef, useEffect } from 'react';
import {
  Box, Container, Grid, Typography, Paper, useTheme,
} from '@mui/material';
import PlaceOutlinedIcon  from '@mui/icons-material/PlaceOutlined';
import WorkOutlineIcon    from '@mui/icons-material/WorkOutline';
import EmailOutlinedIcon  from '@mui/icons-material/EmailOutlined';
import PhoneOutlinedIcon  from '@mui/icons-material/PhoneOutlined';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import useScrollReveal    from '../../hooks/useScrollReveal.js';

// ── Contact / info items ──
const INFO = [
  { icon: <PlaceOutlinedIcon sx={{ fontSize: 16 }} />,  label: 'Durg, Chhattisgarh, India' },
  { icon: <WorkOutlineIcon  sx={{ fontSize: 16 }} />,   label: '4+ years professional experience' },
  { icon: <EmailOutlinedIcon sx={{ fontSize: 16 }} />,  label: 'mukulholkar0103@gmail.com', href: 'mailto:mukulholkar0103@gmail.com' },
  { icon: <PhoneOutlinedIcon sx={{ fontSize: 16 }} />,  label: '+91 8770055157', href: 'tel:+918770055157' },
];

// ── Education timeline data ──
const EDUCATION = [
  {
    degree: 'B.Tech — Computer Science & Engineering',
    school: 'Chhatrapati Shivaji Institute of Technology',
    date:   'Aug 2017 – Jun 2021 · Durg, Chhattisgarh',
    accent: true,
  },
  {
    degree: 'Professional Career',
    school: 'Mphasis → Infosys → Freelance',
    date:   'Feb 2022 – Present',
    accent: false,
  },
];

export default function About() {
  const theme   = useTheme();
  const accent  = theme.palette.primary.main;
  const divider = theme.palette.divider;
  const softBg  = theme.palette.mode === 'dark' ? '#1a1a1a' : '#f5f5f5';

  const leftRef  = useScrollReveal();
  const rightRef = useScrollReveal();

  return (
    <Box
      id="about"
      component="section"
      sx={{ py: { xs: 7, sm: 8, md: 11 }, bgcolor: 'background.default' }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
        <Grid container spacing={{ xs: 5, md: 8 }} alignItems="flex-start">

          {/* ── Left: bio ── */}
          <Grid item xs={12} md={6}>
            <Box ref={leftRef} className="reveal">

              {/* Section eyebrow */}
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 700, letterSpacing: '0.13em',
                  textTransform: 'uppercase', color: accent,
                  display: 'block', mb: 1,
                }}
              >
                About Me
              </Typography>

              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: '1.6rem', md: '2.1rem' },
                  mb: 2.5, color: 'text.primary',
                }}
              >
                Building Interfaces<br />that Work Well
              </Typography>

              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2, lineHeight: 1.85, fontSize: '0.93rem' }}>
                I'm a Front-End Developer based in Durg, Chhattisgarh. Over the past 4+ years
                I've worked at Mphasis and Infosys, and currently work as a freelance developer
                collaborating with various clients.
              </Typography>

              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.85, fontSize: '0.93rem' }}>
                My focus is on React.js applications — component architecture, state management
                with Redux Toolkit, REST API integration, and building accessible interfaces
                with Material UI and Bootstrap.
              </Typography>

              {/* Info items */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                {INFO.map(({ icon, label, href }) => (
                  <Box key={label} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box
                      sx={{
                        width: 30, height: 30, flexShrink: 0,
                        borderRadius: 1,
                        border: `1px solid ${divider}`,
                        bgcolor: softBg,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'text.secondary',
                      }}
                    >
                      {icon}
                    </Box>
                    {href ? (
                      <Typography
                        component="a"
                        href={href}
                        variant="body2"
                        sx={{
                          color: 'text.secondary', fontSize: '0.86rem',
                          transition: 'color 0.2s',
                          '&:hover': { color: accent },
                        }}
                      >
                        {label}
                      </Typography>
                    ) : (
                      <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.86rem' }}>
                        {label}
                      </Typography>
                    )}
                  </Box>
                ))}
              </Box>
            </Box>
          </Grid>

          {/* ── Right: education timeline ── */}
          <Grid item xs={12} md={6}>
            <Box ref={rightRef} className="reveal reveal-d2">

              <Typography
                variant="body1"
                fontWeight={600}
                sx={{ mb: 2.5, color: 'text.primary', fontSize: '0.95rem' }}
              >
                <SchoolOutlinedIcon sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle', color: accent }} />
                Education
              </Typography>

              {/* Timeline */}
              <Box sx={{ position: 'relative', pl: 0 }}>
                {EDUCATION.map((item, idx) => (
                  <Box key={idx} sx={{ display: 'flex', gap: 2, pb: idx < EDUCATION.length - 1 ? 3 : 0 }}>

                    {/* Timeline indicator */}
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                      <Box
                        sx={{
                          width: 10, height: 10, borderRadius: '50%',
                          bgcolor: item.accent ? accent : 'text.disabled',
                          mt: '4px', flexShrink: 0,
                        }}
                      />
                      {idx < EDUCATION.length - 1 && (
                        <Box sx={{ width: 1, flex: 1, bgcolor: divider, minHeight: 20, mt: '5px' }} />
                      )}
                    </Box>

                    {/* Content */}
                    <Box sx={{ pb: 0.5 }}>
                      <Typography variant="body2" fontWeight={600} sx={{ color: 'text.primary', mb: 0.4, fontSize: '0.88rem' }}>
                        {item.degree}
                      </Typography>
                      <Typography variant="body2" sx={{ color: accent, mb: 0.4, fontSize: '0.82rem', fontWeight: 500 }}>
                        {item.school}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.disabled', fontSize: '0.75rem' }}>
                        {item.date}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>

              {/* Quick contact card */}
              <Paper
                elevation={0}
                sx={{
                  mt: 4, p: 2.5, borderRadius: 2,
                  border: `1px solid ${divider}`,
                  bgcolor: 'background.paper',
                }}
              >
                <Typography variant="body2" fontWeight={600} sx={{ mb: 1.5, color: 'text.primary', fontSize: '0.88rem' }}>
                  Quick Contact
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {[
                    { label: 'mukulholkar0103@gmail.com', href: 'mailto:mukulholkar0103@gmail.com' },
                    { label: '+91 8770055157',            href: 'tel:+918770055157'               },
                  ].map(({ label, href }) => (
                    <Typography
                      key={label}
                      component="a"
                      href={href}
                      variant="caption"
                      sx={{
                        color: 'text.secondary', fontSize: '0.83rem',
                        transition: 'color 0.2s',
                        '&:hover': { color: accent },
                      }}
                    >
                      {label}
                    </Typography>
                  ))}
                </Box>
              </Paper>
            </Box>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}
