/**
 * components/Skills/Skills.jsx
 * Skills section: 4 category cards, each with MUI Chip tags.
 * No progress bars — clean tag-based display.
 */
import {
  Box, Container, Grid, Typography, Paper, Chip, useTheme,
} from '@mui/material';
import useScrollReveal from '../../hooks/useScrollReveal.js';

// ── Skill categories ──
const CATEGORIES = [
  {
    icon: '⚛',
    title: 'Front-End',
    skills: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'SPA'],
  },
  {
    icon: '🎨',
    title: 'UI Libraries & Styling',
    skills: ['Material UI (MUI v5)', 'Bootstrap', 'Responsive Design'],
  },
  {
    icon: '🔄',
    title: 'State & Data',
    skills: ['Redux Toolkit', 'React Hooks', 'REST APIs', 'Axios', 'JSON', 'Postman'],
  },
  {
    icon: '🛠',
    title: 'Tools & Practices',
    skills: ['Git', 'GitHub', 'Performance Optimization', 'Component Reusability', 'Cross-Browser Testing', 'Agile'],
  },
];

// Individual card with scroll reveal
function SkillCard({ icon, title, skills, delay }) {
  const theme   = useTheme();
  const accent  = theme.palette.primary.main;
  const divider = theme.palette.divider;
  const isDark  = theme.palette.mode === 'dark';
  const ref     = useScrollReveal();

  return (
    <Box ref={ref} className={`reveal reveal-d${delay}`}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, sm: 3 },
          height: '100%',
          borderRadius: 2,
          bgcolor: 'background.paper',
          border: `1px solid ${divider}`,
          transition: 'border-color 0.25s',
          '&:hover': { borderColor: isDark ? '#555' : '#aaa' },
        }}
      >
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 2 }}>
          <Box sx={{ fontSize: '1.2rem', lineHeight: 1 }}>{icon}</Box>
          <Typography variant="body2" fontWeight={600} sx={{ color: 'text.primary', fontSize: '0.88rem' }}>
            {title}
          </Typography>
        </Box>

        {/* Skill chips */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
          {skills.map(skill => (
            <Chip
              key={skill}
              label={skill}
              size="small"
              variant="outlined"
              sx={{
                fontSize: '0.72rem',
                height: 26,
                borderColor: divider,
                color: 'text.secondary',
                borderRadius: '5px',
                '&:hover': {
                  borderColor: accent,
                  color: accent,
                  bgcolor: `${accent}14`,
                },
              }}
            />
          ))}
        </Box>
      </Paper>
    </Box>
  );
}

export default function Skills() {
  const theme   = useTheme();
  const accent  = theme.palette.primary.main;
  const softBg  = theme.palette.mode === 'dark' ? '#1a1a1a' : '#f5f5f5';
  const ref     = useScrollReveal();

  return (
    <Box
      id="skills"
      component="section"
      sx={{ py: { xs: 7, sm: 8, md: 11 }, bgcolor: softBg }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>

        {/* Header */}
        <Box ref={ref} className="reveal" sx={{ mb: { xs: 4, md: 6 } }}>
          <Typography
            variant="caption"
            sx={{
              fontWeight: 700, letterSpacing: '0.13em',
              textTransform: 'uppercase', color: accent, display: 'block', mb: 1,
            }}
          >
            Skills
          </Typography>
          <Typography
            variant="h2"
            sx={{ fontSize: { xs: '1.6rem', md: '2.1rem' }, color: 'text.primary', mb: 1 }}
          >
            Technical Skills
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 480, fontSize: '0.93rem' }}>
            Technologies and tools I work with regularly.
          </Typography>
        </Box>

        {/* 2×2 grid of skill cards */}
        <Grid container spacing={2}>
          {CATEGORIES.map((cat, idx) => (
            <Grid item xs={12} sm={6} key={cat.title}>
              <SkillCard {...cat} delay={idx + 1} />
            </Grid>
          ))}
        </Grid>

      </Container>
    </Box>
  );
}
