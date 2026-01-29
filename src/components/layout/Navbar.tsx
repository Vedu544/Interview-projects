'use client';

import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import InputBase from '@mui/material/InputBase';
import Badge from '@mui/material/Badge';
import Avatar from '@mui/material/Avatar';
import HomeIcon from '@mui/icons-material/Home';
import PeopleIcon from '@mui/icons-material/People';
import WorkIcon from '@mui/icons-material/Work';
import MessageIcon from '@mui/icons-material/Message';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SearchIcon from '@mui/icons-material/Search';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

const navItems = [
  { icon: <HomeIcon />, label: 'Home' },
  { icon: <PeopleIcon />, label: 'Network' },
  { icon: <WorkIcon />, label: 'Jobs' },
  { icon: <MessageIcon />, label: 'Messaging' },
  { icon: <NotificationsIcon />, label: 'Notifications' },
];

export default function Navbar() {
  return (
    <AppBar position="sticky" color="default" elevation={2}>
      <Toolbar sx={{ justifyContent: 'center', marginTop: 1}}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            width: '100%',
            maxWidth: 1128,
            gap: 2,
          }}
        >
          {/* Logo */}
          <LinkedInIcon color="primary" sx={{ fontSize: 60 }} />

          {/* Search Bar */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              bgcolor: 'action.hover',
              borderRadius: 10,
              border: '2px solid rgba(0, 0, 0, 0.12)',
              px: 2,
              py: 0.5,
              flexGrow: { xs: 1, md: 0 },
              minWidth: { md: 280 },
            }}
          >
            <SearchIcon color="action" />
            <InputBase
              placeholder="Search"
              sx={{ ml: 1, flex: 1 }}
            />
          </Box>

          {/* Spacer */}
          <Box sx={{ flexGrow: 1 }} />

          {/* Navigation Items - Hidden on mobile */}
          <Box
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              gap: 1,
            }}
          >
            {navItems.map((item) => (
              <Box
                key={item.label}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  px: 1,
                }}
              >
                <IconButton size="small">
                  {item.label === 'Messaging' ? (
                    <Badge badgeContent={3} color="error">
                      {item.icon}
                    </Badge>
                  ) : item.label === 'Notifications' ? (
                    <Badge badgeContent={5} color="error">
                      {item.icon}
                    </Badge>
                  ) : (
                    item.icon
                  )}
                </IconButton>
                <Typography variant="caption">{item.label}</Typography>
              </Box>
            ))}

            {/* Profile Avatar */}
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                px: 1,
              }}
            >
              <IconButton size="small">
                <Avatar sx={{ width: 24, height: 24 }}>U</Avatar>
              </IconButton>
              <Typography variant="caption">Me</Typography>
            </Box>
          </Box>

          {/* Mobile Navigation */}
          <Box
            sx={{
              display: { xs: 'flex', md: 'none' },
              alignItems: 'center',
              gap: 1,
            }}
          >
            <IconButton>
              <HomeIcon />
            </IconButton>
            <IconButton>
              <Badge badgeContent={3} color="error">
                <MessageIcon />
              </Badge>
            </IconButton>
            <IconButton size="small">
              <Avatar sx={{ width: 28, height: 28 }}>U</Avatar>
            </IconButton>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
}