import Header from './components/Layout/Header';
import Story from './components/sections/Story';
import Marquee from './components/sections/Marquee';
import Signature from './components/sections/Signature';
import Menu from './components/sections/Menu';
import Gallery from './components/sections/Gallery';
import Visit from './components/sections/Visit';
import Footer from './components/Layout/Footer/Footer';
import FloatingButtons from './components/UI/FloatingButtons';

function App() {
  return (
    <>
      <Header />
      <main>
        <Story />
        <Marquee />
        <Signature />
        <Menu />
        <Gallery />
        <Visit />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}

export default App;
