import React from 'react';
import './styles/App.css';
import './fonts/roboto.css'
import Header from './UI modules/parts/header/header';
import HeroSection from './UI modules/sections/HeroSection/HeroSection';
import BoardsDetails from './UI modules/sections/BoardsDetails/BoardsDetails';
import Skateboards from './UI modules/sections/Skateboards/Skateboards';
import BoostedRev from './UI modules/sections/BoostedRev/BoostedRev';
import ShopDetails from './UI modules/sections/ShopDetails/ShopDetails';
import DetailsVideo from './UI modules/sections/DetailsVideo/DetailsVideo';
import Catalog from './UI modules/sections/Catalog/Catalog';
import AboutUs from './UI modules/sections/aboutUs/aboutUs';
import Footer from './UI modules/parts/footer/footer';

function App() {
  return (
    <div>
      <Header/>
    <main className='main'>
      <HeroSection/>
      <BoardsDetails/>
      <Skateboards/>
      <BoostedRev/>
      <ShopDetails/>
      <DetailsVideo/>
      <Catalog/>
      <AboutUs/>
      <Footer/>
    </main>
    </div>
  );
}

export default App;
