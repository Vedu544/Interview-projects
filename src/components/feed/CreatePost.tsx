'use client';

import React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import ImageIcon from '@mui/icons-material/Image';
import VideoCameraBackIcon from '@mui/icons-material/VideoCameraBack';
import EventIcon from '@mui/icons-material/Event';
import ArticleIcon from '@mui/icons-material/Article';

export default function CreatePost() {
  return (
    <Card>
      <CardContent>
        {/* Top section - Avatar and Input */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <Avatar>U</Avatar>
          <Button
            variant="outlined"
            fullWidth
            sx={{
              borderRadius: 8,
              justifyContent: 'flex-start',
              textTransform: 'none',
            }}
          >
            Start a post
          </Button>
        </Box>

        <Divider />

        {/* Bottom section - Action buttons */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            mt: 1,
            flexWrap: 'wrap',
          }}
        >
          <Button startIcon={<ImageIcon color="primary" />} size="small">
            Photo
          </Button>
          <Button startIcon={<VideoCameraBackIcon color="success" />} size="small">
            Video
          </Button>
          <Button startIcon={<EventIcon color="warning" />} size="small">
            Event
          </Button>
          <Button startIcon={<ArticleIcon color="error" />} size="small">
            Article
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}