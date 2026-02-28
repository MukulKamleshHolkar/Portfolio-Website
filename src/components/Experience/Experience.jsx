/**
 * components/Experience/Experience.jsx
 * Work history in a responsive two-column timeline layout.
 * Each entry is a MUI Paper card with role, company, stack chips, and bullet points.
 */
import {
  Box, Container, Grid, Typography, Paper, Chip, useTheme,
} from '@mui/material';
import useScrollReveal from '../../hooks/useScrollReveal.js';

// ── Experience data ──
const EXPERIENCE = [
  {
    role:     'Front-End Engineer',
    company:  'Freelance',
    location: 'Remote',
    from:     'Mar 2025',
    to:       'Present',
    current:  true,
    stack:    ['React.js', 'JavaScript', 'Redux Toolkit', 'Material UI', 'Bootstrap', 'HTML5 / CSS3'],
    points: [
      'Refactored and optimized 15+ reusable components to ensure consistency, modularity, and maintainability across client applications.',
      'Managed domain hosting, SSL setup, and DNS configuration for 5+ client websites using Hostinger and GoDaddy.',
      'Conducted cross-browser testing and responsive design improvements for desktop and mobile.',
    ],
  },
  {
    role:     'Front-End Engineer',
    company:  'Infosys',
    location: 'Pune, Maharashtra',
    from:     'May 2024',
    to:       'Feb 2025',
    current:  false,
    stack:    ['React.js', 'JavaScript ES6+', 'Redux Toolkit', 'Material UI', 'REST APIs'],
    points: [
      'Developed and maintained a responsive web interface for an internal API Data Comparison Tool ensuring cross-platform consistency.',
      'Designed and integrated secure RESTful APIs to fetch, compare, and visualize data from multiple sources.',
      'Optimized React.js components to enhance rendering speed and support large dataset handling.',
    ],
  },
  {
    role:     'Front-End Engineer',
    company:  'Mphasis',
    location: 'Bengaluru, Karnataka',
    from:     'Feb 2022',
    to:       'Mar 2024',
    current:  false,
    stack:    ['React.js', 'JavaScript ES6+', 'Redux Toolkit', 'Bootstrap'],
    points: [
      'Collaborated with the design team to revamp the homepage and content layout, boosting user engagement by 35%.',
      'Optimized user flows with backend engineers, improving page load time by 40%.',
      'Built modular, reusable components in React.js maintaining a clean, scalable codebase.',
    ],
  },
];

// Single experience card
function ExpCard({ item, delay }) {
  const theme   = useTheme();
  const accent  = theme.palette.primary.main;
  const divider = theme.palette.divider;
  const isDark  = theme.palette.mode === 'dark';
  const ref     = useScrollReveal();

  return (
    <Box
      ref={ref}
      className={`reveal reveal-d${delay}`}
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: '130px 1fr' },
        gap: { xs: 1, sm: 3 },
        py: { xs: 3, sm: 4 },
        borderBottom: `1px solid ${divider}`,
        '&:first-of-type': { borderTop: `1px solid ${divider}` },
      }}
    >
      {/* Meta: dates + badge */}
      <Box sx={{ display: 'flex', flexDirection: { xs: 'row', sm: 'column' }, gap: { xs: 1.5, sm: 0.75 }, alignItems: { xs: 'center', sm: 'flex-start' }, pt: { sm: 0.25 } }}>
        <Typography variant="caption" sx={{ color: 'text.disabled', fontSize: '0.75rem', fontWeight: 500, lineHeight: 1.55, whiteSpace: { sm: 'pre-line' } }}>
          {item.from}{'\n'}{item.to}
        </Typography>
        {item.current && (
          <Chip
            label="Current"
            size="small"
            sx={{
              height: 22,
              fontSize: '0.66rem',
              fontWeight: 700,
              bgcolor: `${accent}18`,
              color: accent,
              border: `1px solid ${accent}40`,
              borderRadius: '4px',
            }}
          />
        )}
      </Box>

      {/* Content */}
      <Box>
        <Typography variant="body1" fontWeight={600} sx={{ color: 'text.primary', mb: 0.4, fontSize: '0.97rem' }}>
          {item.role}
        </Typography>
        <Typography variant="body2" sx={{ color: accent, fontWeight: 500, mb: 0.4, fontSize: '0.85rem' }}>
          {item.company}
        </Typography>
        <Typography variant="caption" sx={{ color: 'text.disabled', display: 'block', mb: 1.5, fontSize: '0.75rem' }}>
          📍 {item.location}
        </Typography>

        {/* Tech stack chips */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 1.75 }}>
          {item.stack.map(s => (
            <Chip
              key={s}
              label={s}
              size="small"
              variant="outlined"
              sx={{
                height: 22,
                fontSize: '0.68rem',
                fontWeight: 500,
                borderColor: divider,
                color: 'text.disabled',
                borderRadius: '4px',
              }}
            />
          ))}
        </Box>

        {/* Bullet points */}
        <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 0.75 }}>
          {item.points.map((pt, i) => (
            <Box
              key={i}
              component="li"
              sx={{ display: 'flex', gap: 1.25, alignItems: 'flex-start' }}
            >
              <Box component="span" sx={{ color: 'text.disabled', flexShrink: 0, mt: '2px', fontSize: '0.75rem' }}>—</Box>
              <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.86rem', lineHeight: 1.65 }}>
                {pt}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default function Experience() {
  const theme  = useTheme();
  const accent = theme.palette.primary.main;
  const ref    = useScrollReveal();

  return (
    <Box
      id="experience"
      component="section"
      sx={{ py: { xs: 7, sm: 8, md: 11 }, bgcolor: 'background.default' }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>

        {/* Header */}
        <Box ref={ref} className="reveal" sx={{ mb: { xs: 4, md: 6 } }}>
          <Typography
            variant="caption"
            sx={{ fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase', color: accent, display: 'block', mb: 1 }}
          >
            Experience
          </Typography>
          <Typography
            variant="h2"
            sx={{ fontSize: { xs: '1.6rem', md: '2.1rem' }, color: 'text.primary', mb: 1 }}
          >
            Work History
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 480, fontSize: '0.93rem' }}>
            4+ years across IT services, product companies, and freelance work.
          </Typography>
        </Box>

        {/* Experience list */}
        <Box>
          {EXPERIENCE.map((item, idx) => (
            <ExpCard key={item.company} item={item} delay={Math.min(idx + 1, 4)} />
          ))}
        </Box>

      </Container>
    </Box>
  );
}
