'use client';

import React from 'react';
import Box from '@mui/material/Box';
import CreatePost from './CreatePost';
import PostCard from './PostCard';

// Sample posts data
const posts = [
  {
    id: 1,
    name: 'John Doe',
    headline: 'Software Engineer at Google',
    time: '2h ago',
    content:
      'Excited to share that I just completed my first open-source contribution! The experience of collaborating with developers worldwide has been incredible. #OpenSource #Coding',
  },
  {
    id: 2,
    name: 'Jane Smith',
    headline: 'Product Manager at Microsoft',
    time: '5h ago',
    content:
      'Just finished reading "The Lean Startup" - highly recommend it to anyone looking to build products that customers actually want. What are your favorite product management books?',
  },
  {
    id: 3,
    name: 'Alex Johnson',
    headline: 'UX Designer at Meta',
    time: '1d ago',
    content:
      'Design tip of the day: Always prioritize user research before jumping into solutions. Understanding the problem is half the battle won! #UXDesign #DesignThinking',
  },
  {
    id: 4,
    name: 'Sarah Williams',
    headline: 'Data Scientist at Amazon',
    time: '2d ago',
    content:
      'Machine learning is not just about algorithms - it is about understanding your data deeply. Spent the last week cleaning datasets and the model accuracy improved by 15%!',
  },
];

export default function Feed() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {/* Create Post Section */}
      <CreatePost />

      {/* Posts List */}
      {posts.map((post) => (
        <PostCard
          key={post.id}
          name={post.name}
          headline={post.headline}
          time={post.time}
          content={post.content}
        />
      ))}
    </Box>
  );
}