import { Box, Container, Typography, Stack, TextField, Button, Divider, IconButton, } from "@mui/material";
import { Facebook, Instagram, Twitter, YouTube, } from "@mui/icons-material";
import  AttachEmailIcon  from '@mui/icons-material/AttachEmail';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneForwardedIcon from '@mui/icons-material/PhoneForwarded';

const Footer = () => {
  return (
    <Box bgcolor="background.paper" pt={8} pb={3}>
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={6}
          justifyContent="space-between"
        >
          <Box maxWidth={360}>
            <Typography
              sx={{
                fontFamily: `"Kaushan Script", cursive`,
                color: "primary.main",
                fontSize: 32,
                mb: 2,
              }}
            >
              Vidyasu
            </Typography>

            <Typography variant="body1" mb={2}>
              We provide industry-recognized online and offline courses to
              help learners gain practical skills and advance their careers.
            </Typography>

            <Stack spacing={1}>
              <Typography variant="body1">
                <AttachEmailIcon fontSize="small" /> 
                Vidyasu@gmail.com
              </Typography>
              <Typography variant="body1">
                <LocationOnIcon fontSize="small" /> Eco Intelligent Park, Unit No-7E, 7th Floor,
                      Salt Lake Sector-V, Kolkata 700091, India
              </Typography>
              <Typography variant="body1">
                <PhoneForwardedIcon fontSize="small"/> 1800-419-9108
              </Typography>
            </Stack>
          </Box>

          {/* About */}
          <Box minWidth={160}>
            <Typography variant="h6" mb={2}>
              About
            </Typography>
            <Stack spacing={1}>
              {[
                "About Us",
                "Courses",
                "News & Blog",
                "Become A Teacher",
                "Events",
                "Contact Us",
              ].map((item) => (
                <Typography key={item} variant="body1">
                  {item}
                </Typography>
              ))}
            </Stack>
          </Box>

          {/* Quick Links */}
          <Box minWidth={160}>
            <Typography variant="h6" mb={2}>
              Quick Links
            </Typography>
            <Stack spacing={1}>
              {[
                "Students",
                "Admission",
                "Faculty & Staffs",
                "Media Relations",
                "Alumni",
                "Visit",
              ].map((item) => (
                <Typography key={item} variant="body1">
                  {item}
                </Typography>
              ))}
            </Stack>
          </Box>

          {/* Newsletter */}
          <Box maxWidth={320}>
            <Typography variant="h6" mb={2}>
              Our Newsletter
            </Typography>

            <Typography variant="body1" mb={2}>
              Enter your email and we will send you more information
            </Typography>

            <Stack direction="row" spacing={1}>
              <TextField
                size="small"
                placeholder="Your email"
                fullWidth
                
              />
              <Button variant="contained" color="primary">
                Subscribe
              </Button>
            </Stack>

            <Stack direction="row" spacing={1.5} mt={3}>
              {[Facebook, Instagram, Twitter, YouTube].map(
                (Icon, i) => (
                  <IconButton
                    key={i}
                    sx={{
                      border: "1px solid #ccc",
                      width: 36,
                      height: 36,
                    }}
                  >
                    <Icon fontSize="small" />
                  </IconButton>
                )
              )}
            </Stack>
          </Box>
        </Stack>

        <Divider sx={{ my: 4, bgcolor:"#000" }}  />

        {/* Bottom Bar */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          alignItems="center"
          spacing={2}
        >
          <Typography variant="body1">
            Copyright © 2025 vidyasu. All rights reserved.
          </Typography>

          <Typography variant="body1">
            Privacy Policy
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;
