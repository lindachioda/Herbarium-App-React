import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "styled-components";
//tema e GlobalStyle:
import theme from "./styles/theme";
import GlobalStyle from "./styles/GlobalStyle";

import Home from "./pages/Home";
import Herbarium from "./pages/Herbarium";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AddPlant from "./pages/AddPlant";
import Profile from "./pages/Profile";
import { AuthProvider } from "./context/AuthProvider";
import Navbar from "./pages/Navbar";
import Footer from "./pages/Footer";


function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />

      <BrowserRouter basename="/Herbarium-App-React">
        <AuthProvider>

          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/herbarium" element={<Herbarium />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/add-plant" element={<AddPlant />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>

           <Footer />

        </AuthProvider>
      </BrowserRouter>

    </ThemeProvider>
  )
}

export default App;