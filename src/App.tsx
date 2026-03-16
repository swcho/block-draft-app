import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { Route, Routes } from 'react-router-dom';

import { GameRoom } from '@/components/GameRoom';
import { Lobby } from '@/components/Lobby';
import { usePageTracking } from '@/hooks/usePageTracking';
import { theme } from '@/theme/theme';

export function App() {
  usePageTracking();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes>
        <Route path="/" element={<Lobby />} />
        <Route path="/rooms/:matchID" element={<GameRoom />} />
      </Routes>
    </ThemeProvider>
  );
}
