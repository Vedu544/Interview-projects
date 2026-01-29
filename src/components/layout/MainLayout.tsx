'use client';

import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Navbar from './Navbar';
import LeftSidebar from '../left-sidebar/LeftSidebar';
import Feed from '../feed/Feed';
import RightSidebar from '../right-sidebar/RightSidebar';

export default function MainLayout() {
  return (
    <Box sx={{ bgcolor: 'grey.100', minHeight: '100vh'  }}>
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ py: 3 }}>
        <Grid container spacing={3}>
          {/* Left Sidebar - Hidden on mobile */}
          <Grid
            size={{ xs: 12, md: 3 }}
            sx={{
              display: { xs: 'none', md: 'block' },
            }}
          >
            <Box sx={{ position: 'sticky', top: 80 }}>
              <LeftSidebar />
            </Box>
          </Grid>

          {/* Center Feed */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Feed />
          </Grid>

          {/* Right Sidebar - Hidden on mobile and tablet */}
          <Grid
            size={{ xs: 12, md: 3 }}
            sx={{
              display: { xs: 'none', md: 'block' },
            }}
          >
            <Box sx={{ position: 'sticky', top: 80 }}>
              <RightSidebar />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}