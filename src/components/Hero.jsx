import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import './Hero.css';
import heroImg from '../assets/hero.png';

const Hero = () => {
    const { t } = useLanguage();

    return (
        <section id="hero" className="hero" style={{ backgroundImage: `url(${heroImg})` }}>
            <div className="hero-overlay"></div>
            <div className="container hero-content text-center">
                <h2 className="animate-fade-in">{t.hero.subtitle}</h2>
                <h1 className="animate-fade-in" style={{ animationDelay: '0.2s' }}>{t.hero.title}</h1>
                <p className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
                    {t.hero.text}
                </p>
                <div className="hero-btns animate-fade-in" style={{ animationDelay: '0.6s' }}>
                    <a href="#menu" className="btn">{t.hero.btn_menu}</a>
                    <a href="#about" className="btn btn-secondary" style={{ marginLeft: '1rem' }}>{t.hero.btn_find}</a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
