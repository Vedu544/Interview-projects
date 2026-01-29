'use client';

import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';

const footerLinks = [
  ['About', 'Accessibility', 'Help Center'],
  ['Privacy & Terms', 'Ad Choices', 'Advertising'],
  ['Business Services', 'Get the LinkedIn app'],
  ['More'],
];

export default function FooterLinks() {
  return (
    <Box sx={{ p: 2 }}>
      {/* Footer Links */}
      {footerLinks.map((row, rowIndex) => (
        <Box
          key={rowIndex}
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 1,
            mb: 1,
          }}
        >
          {row.map((link) => (
            <Link
              key={link}
              href="#"
              underline="hover"
              color="text.secondary"
            >
              <Typography variant="caption">{link}</Typography>
            </Link>
          ))}
        </Box>
      ))}

      {/* Copyright */}
      <Box sx={{ textAlign: 'center', mt: 2 }}>
        <Typography variant="caption" color="text.secondary">
          LinkedIn Corporation © 2024
        </Typography>
      </Box>
    </Box>
  );
}