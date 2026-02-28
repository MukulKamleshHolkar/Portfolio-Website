/**
 * components/Projects/Projects.jsx
 * Featured projects in a responsive 2-column card grid.
 * Each card: MUI Paper with project number, title, role, description, stack chips, meta tags.
 */
import {
  Box, Container, Grid, Typography, Paper, Chip, Button, useTheme,
} from '@mui/material';
import BusinessCenterOutlinedIcon from '@mui/icons-material/BusinessCenterOutlined';
import useScrollReveal from '../../hooks/useScrollReveal.js';

// ── Projects data ──
const PROJECTS = [
  {
    num:     '01',
    title:   'API Comparison Tool',
    role:    'Front-End Engineer · Infosys',
    desc:    'Internal enterprise web application to fetch, compare, and visualize data from multiple API sources simultaneously. Features interactive data tables, real-time comparison, and advanced filtering to validate API accuracy and streamline debugging.',
    stack:   ['React.js', 'JavaScript ES6+', 'Redux Toolkit', 'Material UI', 'REST APIs', 'Axios'],
    date:    'Jan 2024 – Jan 2025',
    place:   'Pune, Maharashtra',
    badge:   'Enterprise',
  },
  {
    num:     '02',
    title:   'Insurance Policy Administration System',
    role:    'Front-End Engineer · Mphasis · Client: AIG',
    desc:    'Policy management system for American Insurance Group (AIG) handling data comparison and administration of insurance policies. Responsive data tables, complex form flows, and policy comparison modules. Boosted user engagement 35% and load performance 40%.',
    stack:   ['React.js', 'JavaScript ES6+', 'Redux Toolkit', 'Bootstrap', 'REST APIs'],
    date:    'Jan 2022 – Jan 2024',
    place:   'Bengaluru, Karnataka',
    badge:   'Enterprise · AIG',
  },
];

function ProjectCard({ project, delay }) {
  const theme   = useTheme();
  const accent  = theme.palette.primary.main;
  const divider = theme.palette.divider;
  const isDark  = theme.palette.mode === 'dark';
  const ref     = useScrollReveal();

  return (
    <Box ref={ref} className={`reveal reveal-d${delay}`} sx={{ height: '100%' }}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, sm: 3 },
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 2,
          border: `1px solid ${divider}`,
          bgcolor: 'background.paper',
          transition: 'border-color 0.25s',
          '&:hover': { borderColor: isDark ? '#555' : '#aaa' },
        }}
      >
        {/* Project number */}
        <Typography
          variant="caption"
          sx={{ fontWeight: 700, letterSpacing: '0.1em', color: 'text.disabled', textTransform: 'uppercase', mb: 1.5, fontSize: '0.68rem' }}
        >
          Project {project.num}
        </Typography>

        {/* Title */}
        <Typography variant="h6" fontWeight={600} sx={{ color: 'text.primary', mb: 1, fontSize: { xs: '0.97rem', sm: '1.05rem' }, lineHeight: 1.35 }}>
          {project.title}
        </Typography>

        {/* Role */}
        <Typography variant="caption" sx={{ color: accent, fontWeight: 500, display: 'block', mb: 1.25, fontSize: '0.78rem' }}>
          {project.role}
        </Typography>

        {/* Description */}
        <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.75, mb: 2, flex: 1, fontSize: '0.86rem' }}>
          {project.desc}
        </Typography>

        {/* Tech stack chips */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 2 }}>
          {project.stack.map(s => (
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

        {/* Date + location meta */}
        <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap', mb: 2 }}>
          {[`📅 ${project.date}`, `📍 ${project.place}`].map(tag => (
            <Box
              key={tag}
              sx={{
                fontSize: '0.7rem', color: 'text.disabled',
                px: 1.25, py: 0.5,
                borderRadius: '4px',
                border: `1px solid ${divider}`,
                bgcolor: isDark ? '#1a1a1a' : '#f5f5f5',
              }}
            >
              {tag}
            </Box>
          ))}
        </Box>

        {/* Badge button */}
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            variant="outlined"
            size="small"
            startIcon={<BusinessCenterOutlinedIcon sx={{ fontSize: 14 }} />}
            sx={{
              fontSize: '0.76rem',
              borderColor: divider,
              color: 'text.secondary',
              '&:hover': { borderColor: 'text.disabled', color: 'text.primary', bgcolor: 'action.hover' },
            }}
          >
            {project.badge}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}

export default function Projects() {
  const theme   = useTheme();
  const accent  = theme.palette.primary.main;
  const softBg  = theme.palette.mode === 'dark' ? '#1a1a1a' : '#f5f5f5';
  const ref     = useScrollReveal();

  return (
    <Box
      id="projects"
      component="section"
      sx={{ py: { xs: 7, sm: 8, md: 11 }, bgcolor: softBg }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>

        {/* Header */}
        <Box ref={ref} className="reveal" sx={{ mb: { xs: 4, md: 6 } }}>
          <Typography
            variant="caption"
            sx={{ fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase', color: accent, display: 'block', mb: 1 }}
          >
            Projects
          </Typography>
          <Typography
            variant="h2"
            sx={{ fontSize: { xs: '1.6rem', md: '2.1rem' }, color: 'text.primary', mb: 1 }}
          >
            Featured Work
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 480, fontSize: '0.93rem' }}>
            Enterprise applications built for real clients and companies.
          </Typography>
        </Box>

        {/* Project cards */}
        <Grid container spacing={2}>
          {PROJECTS.map((project, idx) => (
            <Grid item xs={12} md={6} key={project.num}>
              <ProjectCard project={project} delay={idx + 1} />
            </Grid>
          ))}
        </Grid>

      </Container>
    </Box>
  );
}
