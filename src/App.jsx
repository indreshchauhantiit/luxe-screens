import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./app/pages/Home/Navbar";
import Footer from "./app/pages/Home/Footer";
import Home from "./app/pages/Home/Home";
import Gallery from "./app/pages/Home/Gallery";
import BookingWizard from "./app/pages/Home/BookingWizard";



function App() {

  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/gallery"
          element={<Gallery />}
        />

        <Route
          path="/booking"
          element={<BookingWizard />}
        />
       

      </Routes>

      <Footer />

    </BrowserRouter>

  );
}

export default App;