'use client';

import React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import AddIcon from '@mui/icons-material/Add';
import NewsCard from './NewsCard';
import FooterLinks from './FooterLinks';

const suggestions = [
  {
    id: 1,
    name: 'Emily Chen',
    headline: 'Senior Developer at Netflix',
  },
  {
    id: 2,
    name: 'Michael Brown',
    headline: 'Tech Lead at Spotify',
  },
  {
    id: 3,
    name: 'Lisa Anderson',
    headline: 'Engineering Manager at Apple',
  },
];

export default function RightSidebar() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {/* LinkedIn News */}
      <NewsCard />

      {/* People You May Know */}
      <Card>
        <CardContent>
          <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 1 }}>
            Add to your feed
          </Typography>

          <List disablePadding>
            {suggestions.map((person) => (
              <ListItem
                key={person.id}
                disablePadding
                sx={{ mb: 2 }}
              >
                <ListItemAvatar>
                  <Avatar>{person.name.charAt(0)}</Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Typography variant="body2" fontWeight="medium">
                      {person.name}
                    </Typography>
                  }
                  secondary={
                    <Typography variant="caption" color="text.secondary">
                      {person.headline}
                    </Typography>
                  }
                />
              </ListItem>
            ))}
          </List>

          {suggestions.map((person) => (
            <Button
              key={person.id}
              variant="outlined"
              size="small"
              startIcon={<AddIcon />}
              sx={{ mr: 1, mb: 1 }}
            >
              Follow
            </Button>
          ))}

          {/* View Recommendations */}
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2" color="primary">
              View all recommendations →
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Footer Links */}
      <FooterLinks />
    </Box>
  );
}