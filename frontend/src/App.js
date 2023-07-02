import Header from "./components/Header";
import Footer from "./components/Footer";

import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';

import HomeScreen from "./screens/HomeScreen";
import ServiceScreen from "./screens/ServiceScreen";
import '../src/custom';
import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import ProfileScreen from "./screens/ProfileScreen";
import CheckoutScreen from "./screens/CheckoutScreen";
import ScrollToTop from "./components/ScrollToTop";
import BookingScreen from "./screens/BookingScreen";
import UsersListScreen from "./screens/UsersListScreen";
import UserEditScreen from "./screens/UserEditScreen";

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <Header />
      <main>
        {/* <Container> */}
          <Routes>
            <Route path="/" Component={HomeScreen} exact />
            <Route path="/services/:id" Component={ServiceScreen} />
            <Route path="/login" Component={LoginScreen} />
            <Route path="/register" Component={RegisterScreen} />
            <Route path="/profile" Component={ProfileScreen} />
            <Route path="/checkout" Component={CheckoutScreen} />
            <Route path="/bookings/:id" Component={BookingScreen} />
            <Route path="/admin/users" Component={UsersListScreen} />
            <Route path="/admin/users/:id/edit" Component={UserEditScreen} />
          </Routes>
        {/* </Container> */}
      </main>
      <Footer />
    </Router>
  );
};

export default App;
