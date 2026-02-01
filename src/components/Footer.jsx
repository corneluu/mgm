import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
    const { t } = useLanguage();

    return (
        <footer style={{
            backgroundColor: '#1E5631', /* Forest Green */
            padding: '2rem 0',
            textAlign: 'center',
            color: '#E8DCC0', /* Parchment light */
            fontSize: '0.9rem',
            borderTop: '4px double #E8DCC0'
        }}>
            <div className="container">
                <p>&copy; {new Date().getFullYear()} MGM Bastion Timișoara. {t.footer.rights}</p>
                <div style={{ marginTop: '1rem' }}>
                    <a href="https://wolt.com/ro/rou/timisoara/restaurant/mgm-bastion-68ff5306c75ff7a25128ac8e" target="_blank" rel="noopener noreferrer" style={{ margin: '0 10px', color: '#E8DCC0', textDecoration: 'underline' }}>Wolt</a>
                    <a href="https://glovoapp.com/en/ro/timisoara/stores/mgm-bastion-tim" target="_blank" rel="noopener noreferrer" style={{ margin: '0 10px', color: '#E8DCC0', textDecoration: 'underline' }}>Glovo</a>
                    <a href="https://www.facebook.com/BASTIONMGM" target="_blank" rel="noopener noreferrer" style={{ margin: '0 10px', color: '#E8DCC0', textDecoration: 'underline' }}>Facebook</a>
                    <a href="https://www.instagram.com/mgm_bastion/" target="_blank" rel="noopener noreferrer" style={{ margin: '0 10px', color: '#E8DCC0', textDecoration: 'underline' }}>Instagram</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
