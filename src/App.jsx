import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import './App.css';
import Header from './components/Header/Header';

import React from 'react';
import Features from './components/Features/Features';
import FreeRecipes from './components/Recipes/FreeRecipes';
import HealthyRecipes from './components/Healthy/HealthyRecipes';
import Post from './components/Posts/Post';
import Review from './components/Reviews/Review';
import ContactUs from "./components/Contact/ContactUs";
import Footer from "./components/Footer/Footer";

import HeroSection from "./components/Food/HeroSection";

function App() {
  return (
    <>
      <Header />
      <HeroSection/>
      <Features />
      <FreeRecipes />
      <HealthyRecipes />
      <Post/>
      <Review/>
      <ContactUs/> 
      <Footer/>
    
    </>
  );
}

export default App;
