'use client';

import * as React from 'react';
import { ThemeProvider, createTheme } from '@mui/material';

const theme = createTheme({
  typography: {
    fontFamily: '"DM Sans", system-ui, sans-serif',
  },
  palette: {
    primary: { main: '#171717' },
    text: { primary: '#1d1d1f', secondary: '#6e6e73' },
  },
  shape: { borderRadius: 12 },
});

export default function ThemeRegistry({ children }: { children: React.ReactNode }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
