import Header from "./components/Header";
import Footer from "./components/Footer";

import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';

import { Container } from "react-bootstrap";
import HomeScreen from "./screens/HomeScreen";
import ServiceScreen from "./screens/ServiceScreen";
import '../src/custom';

const App = () => {
  return (
    <Router>
      <Header />
      <main>
        {/* <Container> */}
          <Routes>
            <Route path="/" Component={HomeScreen} exact />
            <Route path="/services/:id" Component={ServiceScreen} />
          </Routes>
        {/* </Container> */}
      </main>
      <Footer />
    </Router>
  );
};

export default App;
