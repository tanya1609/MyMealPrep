import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import MealDetails from "./pages/MealDetails";
import ChefMode from "./pages/ChefMode";
import Nutrition from "./pages/Nutrition";
import MealPlanner from "./pages/MealPlanner";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import Saved from "./pages/Saved";
import Premium from "./pages/Premium";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Streak from "./pages/Streak";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";
import GoldChatbot from "./components/GoldChatbot";

function Layout() {
  const location = useLocation();
  const isWelcome = location.pathname === "/";
  const isAuth = ["/login", "/signup"].includes(location.pathname);
  const hideChrome = isWelcome || isAuth;

  return (
    <>
      {!hideChrome && <Navbar />}

      <Routes>
        {/* Welcome Screen (Non-scrolling 100vh Hero) */}
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* BMI & Nutrition Calculator (Directly Accessible) */}
        <Route path="/personalization" element={<Nutrition />} />
        <Route path="/bmi-calculator" element={<Nutrition />} />
        <Route path="/nutrition" element={<Nutrition />} />

        {/* Catalog & Customization */}
        <Route path="/home" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/meals/:id" element={<MealDetails />} />
        <Route path="/chef-mode" element={<ChefMode />} />

        {/* Cart & Favourites */}
        <Route path="/cart" element={<Cart />} />
        <Route path="/saved" element={<Saved />} />

        {/* Protected User Account Operations */}
        <Route
          path="/meal-planner"
          element={
            <ProtectedRoute>
              <MealPlanner />
            </ProtectedRoute>
          }
        />
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* Company & Support */}
        <Route path="/premium" element={<Premium />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/streak" element={<Streak />} />

        {/* Catch-all 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      {!hideChrome && <GoldChatbot />}
      {!hideChrome && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </AppProvider>
  );
}
