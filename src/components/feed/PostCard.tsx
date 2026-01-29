'use client';

import React from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import ThumbUpOffAltIcon from '@mui/icons-material/ThumbUpOffAlt';
import CommentIcon from '@mui/icons-material/Comment';
import RepeatIcon from '@mui/icons-material/Repeat';
import SendIcon from '@mui/icons-material/Send';

interface PostCardProps {
  name: string;
  headline: string;
  time: string;
  content: string;
}

export default function PostCard({ name, headline, time, content }: PostCardProps) {
  return (
    <Card>
      {/* Post Header */}
      <CardHeader
        avatar={<Avatar>{name.charAt(0)}</Avatar>}
        action={
          <IconButton>
            <MoreVertIcon />
          </IconButton>
        }
        title={name}
        subheader={
          <Box>
            <Typography variant="caption" display="block">
              {headline}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {time}
            </Typography>
          </Box>
        }
      />

      {/* Post Content */}
      <CardContent>
        <Typography variant="body2">{content}</Typography>
      </CardContent>

      {/* Post Actions */}
      <CardActions sx={{ justifyContent: 'space-between' }}>
        <Button startIcon={<ThumbUpOffAltIcon />} size="small">
          Like
        </Button>
        <Button startIcon={<CommentIcon />} size="small">
          Comment
        </Button>
        <Button startIcon={<RepeatIcon />} size="small">
          Repost
        </Button>
        <Button startIcon={<SendIcon />} size="small">
          Send
        </Button>
      </CardActions>
    </Card>
  );
}