import { RouterProvider } from "react-router-dom";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "./theme/theme";
import router from "./Routing/Routes";
import { Toaster } from 'sonner'
import ReduxProvider from "./Hooks/utils/ReduxProvide";


const App = () => {
  return (
    <ReduxProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Toaster position='top-right' richColors closeButton />
        <RouterProvider router={router} />
      </ThemeProvider>
    </ReduxProvider>
  );
};

export default App;
