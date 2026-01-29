'use client';

import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

const newsItems = [
  {
    id: 1,
    title: 'Tech layoffs continue in 2024',
    time: '2h ago',
    readers: '12,847',
  },
  {
    id: 2,
    title: 'AI reshaping job market trends',
    time: '4h ago',
    readers: '8,234',
  },
  {
    id: 3,
    title: 'Remote work policies evolving',
    time: '6h ago',
    readers: '5,621',
  },
  {
    id: 4,
    title: 'New JavaScript framework released',
    time: '8h ago',
    readers: '3,456',
  },
  {
    id: 5,
    title: 'Cloud computing market grows',
    time: '12h ago',
    readers: '2,789',
  },
];

export default function NewsCard() {
  return (
    <Card>
      <CardContent>
        {/* Header */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 1,
          }}
        >
          <Typography variant="subtitle1" fontWeight="bold">
            LinkedIn News
          </Typography>
          <InfoOutlinedIcon fontSize="small" color="action" />
        </Box>

        {/* News List */}
        <List dense disablePadding>
          {newsItems.map((item) => (
            <ListItem key={item.id} disablePadding>
              <ListItemButton sx={{ py: 0.5 }}>
                <ListItemIcon sx={{ minWidth: 24 }}>
                  <FiberManualRecordIcon sx={{ fontSize: 8 }} />
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Typography variant="body2" fontWeight="medium">
                      {item.title}
                    </Typography>
                  }
                  secondary={
                    <Typography variant="caption" color="text.secondary">
                      {item.time} • {item.readers} readers
                    </Typography>
                  }
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        {/* Show More Link */}
        <Box sx={{ mt: 1 }}>
          <Link href="#" underline="hover">
            <Typography variant="body2">Show more</Typography>
          </Link>
        </Box>
      </CardContent>
    </Card>
  );
}