'use client';

import * as React from 'react';
import { Box, Card, CardContent, Typography, CardActionArea } from '@mui/material';

const topicCards = [
  { id: 1, title: 'Variables & types', description: 'Core concepts and hands-on exercises.' },
  { id: 2, title: 'Functions', description: 'Core concepts and hands-on exercises.' },
  { id: 3, title: 'Arrays & loops', description: 'Core concepts and hands-on exercises.' },
  { id: 4, title: 'Objects & data', description: 'Core concepts and hands-on exercises.' },
  { id: 5, title: 'DOM & the browser', description: 'Core concepts and hands-on exercises.' },
  { id: 6, title: 'Async & APIs', description: 'Core concepts and hands-on exercises.' },
  { id: 7, title: 'React basics', description: 'Core concepts and hands-on exercises.' },
  { id: 8, title: 'Next.js', description: 'Core concepts and hands-on exercises.' },
  { id: 9, title: 'Projects', description: 'Core concepts and hands-on exercises.' },
];

export default function SelectActionCard() {
  const [selectedCard, setSelectedCard] = React.useState<number | null>(null);

  return (
    <Box
      sx={{
        width: '100%',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(240px, 100%), 1fr))',
        gap: 2,
      }}
    >
      {topicCards.map((card, index) => (
        <Card key={card.id} variant="outlined" sx={{ borderRadius: 2, borderColor: 'divider' }}>
          <CardActionArea
            onClick={() => setSelectedCard(selectedCard === index ? null : index)}
            data-active={selectedCard === index ? '' : undefined}
            sx={{
              height: '100%',
              '&[data-active]': {
                backgroundColor: 'rgba(0, 0, 0, 0.06)',
                '&:hover': {
                  backgroundColor: 'rgba(0, 0, 0, 0.08)',
                },
              },
            }}
          >
            <CardContent sx={{ height: '100%', py: 2.5, px: 2.5 }}>
              <Typography variant="h6" component="div" fontWeight={600} color="text.primary">
                {card.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {card.description}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                Coming soon
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>
      ))}
    </Box>
  );
}
