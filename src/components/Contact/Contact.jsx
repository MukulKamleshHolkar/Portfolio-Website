/**
 * components/Contact/Contact.jsx
 * Contact section: info column + validated MUI form.
 * Uses MUI TextField, Button, Snackbar, Alert for UX feedback.
 */
import { useState } from 'react';
import {
  Box, Container, Grid, Typography, TextField,
  Button, Paper, Alert, Snackbar, useTheme,
} from '@mui/material';
import EmailOutlinedIcon  from '@mui/icons-material/EmailOutlined';
import PhoneOutlinedIcon  from '@mui/icons-material/PhoneOutlined';
import PlaceOutlinedIcon  from '@mui/icons-material/PlaceOutlined';
import GitHubIcon         from '@mui/icons-material/GitHub';
import LinkedInIcon       from '@mui/icons-material/LinkedIn';
import SendOutlinedIcon   from '@mui/icons-material/SendOutlined';
import useScrollReveal    from '../../hooks/useScrollReveal.js';

const CONTACT_INFO = [
  { icon: <EmailOutlinedIcon sx={{ fontSize: 16 }} />, label: 'Email',    value: 'mukulholkar0103@gmail.com', href: 'mailto:mukulholkar0103@gmail.com' },
  { icon: <PhoneOutlinedIcon sx={{ fontSize: 16 }} />, label: 'Phone',    value: '+91 8770055157',            href: 'tel:+918770055157' },
  { icon: <PlaceOutlinedIcon sx={{ fontSize: 16 }} />, label: 'Location', value: 'Durg, Chhattisgarh, India', href: null },
];

const SOCIALS = [
  { icon: <GitHubIcon    sx={{ fontSize: 17 }} />, href: 'https://github.com/',   label: 'GitHub'   },
  { icon: <LinkedInIcon  sx={{ fontSize: 17 }} />, href: 'https://linkedin.com/', label: 'LinkedIn' },
];

const INITIAL = { fname: '', lname: '', email: '', subject: '', message: '' };
const ERRORS  = { fname: '', email: '', subject: '', message: '' };

export default function Contact() {
  const theme   = useTheme();
  const accent  = theme.palette.primary.main;
  const divider = theme.palette.divider;
  const isDark  = theme.palette.mode === 'dark';
  const softBg  = isDark ? '#1a1a1a' : '#f5f5f5';

  const [form,    setForm]    = useState(INITIAL);
  const [errors,  setErrors]  = useState(ERRORS);
  const [loading, setLoading] = useState(false);
  const [snack,   setSnack]   = useState({ open: false, msg: '', sev: 'success' });

  const leftRef  = useScrollReveal();
  const rightRef = useScrollReveal();

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  // Validate
  const validate = () => {
    const e = { ...ERRORS };
    let ok = true;
    if (!form.fname.trim())                             { e.fname   = 'First name is required.'; ok = false; }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Enter a valid email address.'; ok = false;
    }
    if (!form.subject.trim())                           { e.subject = 'Subject is required.';    ok = false; }
    if (!form.message.trim())                           { e.message = 'Message is required.';    ok = false; }
    setErrors(e);
    return ok;
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setForm(INITIAL);
      setSnack({ open: true, msg: "Message sent! I'll respond within 24 hours.", sev: 'success' });
    }, 1500);
  };

  return (
    <Box
      id="contact"
      component="section"
      sx={{ py: { xs: 7, sm: 8, md: 11 }, bgcolor: 'background.default' }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>

        {/* Header */}
        <Box ref={leftRef} className="reveal" sx={{ mb: { xs: 4, md: 6 } }}>
          <Typography
            variant="caption"
            sx={{ fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase', color: accent, display: 'block', mb: 1 }}
          >
            Contact
          </Typography>
          <Typography
            variant="h2"
            sx={{ fontSize: { xs: '1.6rem', md: '2.1rem' }, color: 'text.primary', mb: 1 }}
          >
            Get in Touch
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 480, fontSize: '0.93rem' }}>
            Open to full-time roles, freelance projects, and collaborations.
          </Typography>
        </Box>

        <Grid container spacing={{ xs: 5, md: 8 }}>

          {/* ── Left: contact info ── */}
          <Grid item xs={12} md={5}>
            <Box ref={leftRef} className="reveal">

              <Typography variant="body1" fontWeight={600} sx={{ mb: 1, color: 'text.primary', fontSize: '1rem' }}>
                Reach out directly
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.8, fontSize: '0.88rem' }}>
                I respond within 24 hours. Whether you have a role, a project, or just want to connect.
              </Typography>

              {/* Contact items */}
              {CONTACT_INFO.map(({ icon, label, value, href }) => (
                <Box key={label} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.75 }}>
                  <Box
                    sx={{
                      width: 36, height: 36, flexShrink: 0,
                      border: `1px solid ${divider}`,
                      bgcolor: softBg,
                      borderRadius: '7px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'text.secondary',
                    }}
                  >
                    {icon}
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: 'text.disabled', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', fontSize: '0.68rem', mb: 0.25 }}>
                      {label}
                    </Typography>
                    {href ? (
                      <Typography
                        component="a" href={href}
                        variant="body2"
                        sx={{ color: 'text.primary', fontWeight: 500, fontSize: '0.86rem', transition: 'color 0.2s', '&:hover': { color: accent } }}
                      >
                        {value}
                      </Typography>
                    ) : (
                      <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500, fontSize: '0.86rem' }}>
                        {value}
                      </Typography>
                    )}
                  </Box>
                </Box>
              ))}

              {/* Social links */}
              <Box sx={{ display: 'flex', gap: 1, mt: 3 }}>
                {SOCIALS.map(({ icon, href, label }) => (
                  <Box
                    key={label}
                    component="a"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    sx={{
                      width: 36, height: 36,
                      borderRadius: '7px',
                      border: `1px solid ${divider}`,
                      bgcolor: 'background.paper',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'text.secondary',
                      transition: 'all 0.25s',
                      '&:hover': {
                        borderColor: accent,
                        color: accent,
                        bgcolor: `${accent}14`,
                      },
                    }}
                  >
                    {icon}
                  </Box>
                ))}
              </Box>
            </Box>
          </Grid>

          {/* ── Right: form ── */}
          <Grid item xs={12} md={7}>
            <Box ref={rightRef} className="reveal reveal-d2">
              <Box
                component="form"
                onSubmit={handleSubmit}
                noValidate
                sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
              >
                {/* Name row */}
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="First Name"
                      name="fname"
                      value={form.fname}
                      onChange={handleChange}
                      error={!!errors.fname}
                      helperText={errors.fname}
                      placeholder="John"
                      autoComplete="given-name"
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Last Name"
                      name="lname"
                      value={form.lname}
                      onChange={handleChange}
                      placeholder="Doe"
                      autoComplete="family-name"
                    />
                  </Grid>
                </Grid>

                <TextField
                  fullWidth size="small"
                  label="Email"
                  name="email" type="email"
                  value={form.email}
                  onChange={handleChange}
                  error={!!errors.email}
                  helperText={errors.email}
                  placeholder="john@example.com"
                  autoComplete="email"
                />

                <TextField
                  fullWidth size="small"
                  label="Subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  error={!!errors.subject}
                  helperText={errors.subject}
                  placeholder="Let's collaborate..."
                />

                <TextField
                  fullWidth size="small"
                  label="Message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  error={!!errors.message}
                  helperText={errors.message}
                  placeholder="Tell me about your project or opportunity..."
                  multiline
                  rows={4}
                />

                <Box>
                  <Button
                    type="submit"
                    variant="contained"
                    disabled={loading}
                    endIcon={<SendOutlinedIcon sx={{ fontSize: 15 }} />}
                    sx={{
                      bgcolor: accent, color: '#fff',
                      fontSize: '0.86rem',
                      px: 3, py: 1.25,
                      '&:hover': { bgcolor: accent, opacity: 0.85 },
                      '&.Mui-disabled': { bgcolor: `${accent}60`, color: 'rgba(255,255,255,0.6)' },
                    }}
                  >
                    {loading ? 'Sending...' : 'Send Message'}
                  </Button>
                </Box>
              </Box>
            </Box>
          </Grid>

        </Grid>
      </Container>

      {/* Success snackbar */}
      <Snackbar
        open={snack.open}
        autoHideDuration={4000}
        onClose={() => setSnack(s => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={() => setSnack(s => ({ ...s, open: false }))}
          severity={snack.sev}
          variant="filled"
          sx={{ fontSize: '0.83rem' }}
        >
          {snack.msg}
        </Alert>
      </Snackbar>
    </Box>
  );
}
