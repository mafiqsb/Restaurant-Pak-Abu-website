import Header from './components/Layout/Header';
import Hero from './components/sections/Hero';
import Signature from './components/sections/Signature';
import Menu from './components/sections/Menu';
import Story from './components/sections/Story';
import Visit from './components/sections/Visit';
import Footer from './components/Layout/Footer/Footer';
import FloatingButtons from './components/UI/FloatingButtons';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Signature />
        <Menu />
        <Story />
        <Visit />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}

export default App;
