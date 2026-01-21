import logo from './logo.svg';
import './App.css';

import { AboutUs, Designer, FindUs, Footer, Gallery, Hero, Intro } from './container'
import { Navbar } from './components'
import { images } from './constants';

const casualImages = [images.casual01, images.casual02, images.casual03, images.casual04, images.casual05]
const formalImages = [images.formal01, images.formal02, images.formal03, images.formal04, images.formal05]
const sunImages = [images.sun01, images.sun02, images.sun03, images.sun04, images.sun05]
const darkImages = [images.dark01, images.dark02, images.dark03, images.dark04, images.dark05]

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <AboutUs />
      <Designer />
      <Intro />
      <Gallery 
          subtitle="Casual Wear For Casual Days"
          title="Casual"
          description="Comfort and Style"
          displayImages={casualImages}
      />
      <Gallery 
          subtitle="Formal wear for Formal Nights"
          title="Formal"
          description="Grace and Elegance"
          displayImages={formalImages}
      />
      <Gallery 
          subtitle="Hot Girl Summer"
          title="Fun in the Sun"
          description="Bold and Brave"
          displayImages={sunImages}
      />
      <Gallery 
          subtitle="Naughty Nights"
          title="Fun in the Dark"
          description="Alluring and Sensual"
          displayImages={darkImages}
      />
      <FindUs />
      <Footer />
    </div>
  );
}

export default App;
