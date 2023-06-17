import Header from "./components/Header";
import Footer from "./components/Footer";

import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';

import HomeScreen from "./screens/HomeScreen";
import ServiceScreen from "./screens/ServiceScreen";
import '../src/custom';
import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import ProfileScreen from "./screens/ProfileScreen";

const App = () => {
  return (
    <Router>
      <Header />
      <main>
        {/* <Container> */}
          <Routes>
            <Route path="/" Component={HomeScreen} exact />
            <Route path="/services/:id" Component={ServiceScreen} />
            <Route path="/login" Component={LoginScreen} />
            <Route path="/register" Component={RegisterScreen} />
            <Route path="/profile" Component={ProfileScreen} />
          </Routes>
        {/* </Container> */}
      </main>
      <Footer />
    </Router>
  );
};

export default App;
