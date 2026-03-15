import { indigo } from '@mui/material/colors';
import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: {
      main: indigo[600],
      light: indigo[400],
      dark: indigo[800],
    },
    secondary: {
      main: indigo[200],
    },
  },
});
