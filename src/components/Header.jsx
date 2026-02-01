import React, { useState, useEffect } from 'react';
import { Menu as MenuIcon, X, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './Header.css';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { toggleLanguage, language, t } = useLanguage();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container header-content">
                <div className="logo">
                    <h1>MGM <span className="highlight">Bastion</span></h1>
                </div>

                <nav className={`desktop-nav`}>
                    <a href="#hero">{t.nav.home}</a>
                    <a href="#menu">{t.nav.menu}</a>
                    <a href="#about">{t.nav.about}</a>

                    <button className="lang-btn" onClick={toggleLanguage}>
                        {language === 'ro' ? 'EN' : 'RO'}
                    </button>

                    <a href="tel:+40757744631" className="btn-small">
                        <Phone size={16} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                        {t.nav.call}
                    </a>
                </nav>

                <button className="mobile-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                    {isMobileMenuOpen ? <X /> : <MenuIcon />}
                </button>

                {isMobileMenuOpen && (
                    <div className="mobile-nav">
                        <a href="#hero" onClick={() => setIsMobileMenuOpen(false)}>{t.nav.home}</a>
                        <a href="#menu" onClick={() => setIsMobileMenuOpen(false)}>{t.nav.menu}</a>
                        <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>{t.nav.about}</a>
                        <button className="lang-btn-mobile" onClick={() => { toggleLanguage(); setIsMobileMenuOpen(false); }}>
                            {language === 'ro' ? 'Switch to English' : 'Comută în Română'}
                        </button>
                        <a href="tel:+40757744631" className="btn-small" onClick={() => setIsMobileMenuOpen(false)}>
                            {t.nav.call}
                        </a>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;
