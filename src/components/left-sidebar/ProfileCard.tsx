'use client';

import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Link from '@mui/material/Link';

export default function ProfileCard() {
  return (
    <Card>
      {/* Profile Header with Background */}
      <Box
        sx={{
          height: 60,
          bgcolor: 'primary.main',
        }}
      />

      {/* Avatar Section */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: -4 }}>
        <Avatar
          sx={{
            width: 72,
            height: 72,
            bgcolor: 'secondary.main',
          }}
        >
          U
        </Avatar>
      </Box>

      <CardContent sx={{ textAlign: 'center' }}>
        {/* User Name */}
        <Typography variant="subtitle1" fontWeight="bold">
          User Name
        </Typography>

        {/* User Headline */}
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Full Stack Developer | React | Node.js
        </Typography>

        <Divider />

        {/* Profile Stats */}
        <Box sx={{ mt: 2 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              mb: 1,
            }}
          >
            <Typography variant="caption" color="text.secondary">
              Profile viewers
            </Typography>
            <Typography variant="caption" color="primary">
              128
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            <Typography variant="caption" color="text.secondary">
              Post impressions
            </Typography>
            <Typography variant="caption" color="primary">
              1,542
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Premium Link */}
        <Link
          href="#"
          underline="hover"
          sx={{ display: 'block', textAlign: 'left' }}
        >
          <Typography variant="body2">
            Access exclusive tools & insights
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Try Premium for free
          </Typography>
        </Link>

        <Divider sx={{ my: 2 }} />

        {/* My Items */}
        <Box sx={{ textAlign: 'left' }}>
          <Link href="#" underline="hover">
            <Typography variant="body2">My items</Typography>
          </Link>
        </Box>
      </CardContent>
    </Card>
  );
}