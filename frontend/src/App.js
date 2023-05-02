import Header from "./components/Header";
import Footer from "./components/Footer";

import { Container } from "react-bootstrap";
import Slider from "./components/Slider";

const App = () => {
  return (
    <>
      <Header />
      <main>
        <Slider />
        <Container>
          <h1>Welcome to Auto Glow</h1>
        </Container>
      </main>
      <Footer />
    </>
  );
};

export default App;
