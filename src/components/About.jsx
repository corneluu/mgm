import React from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './About.css';

const About = () => {
    const { t } = useLanguage();

    return (
        <section id="about" className="section-padding about-section">
            <div className="container">
                <h2 className="text-center section-title">{t.about.title}</h2>

                <div className="about-grid grid">
                    <div className="about-text">
                        <h3>{t.about.story_title}</h3>
                        <p>{t.about.story_p1}</p>
                        <p>{t.about.story_p2}</p>
                    </div>

                    <div className="info-cards grid">
                        <div className="info-card">
                            <MapPin className="icon" size={32} />
                            <h4>{t.about.address_title}</h4>
                            <p>Strada Martin Luther, Nr 4</p>
                            <p>300082 Timișoara</p>
                            <a href="https://maps.google.com/?q=45.75661909999999,21.2325981" target="_blank" rel="noopener noreferrer" className="link-highlight">{t.about.map_link}</a>
                        </div>

                        <div className="info-card">
                            <Phone className="icon" size={32} />
                            <h4>{t.about.contact_title}</h4>
                            <p><a href="tel:+40757744631">+40 757 744 631</a></p>
                        </div>

                        <div className="info-card">
                            <Clock className="icon" size={32} />
                            <h4>{t.about.hours_title}</h4>
                            <p>{t.about.hours_val}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
