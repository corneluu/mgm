import React from 'react';
import { menuData } from '../data/menuData';
import { useLanguage } from '../context/LanguageContext';
import './Menu.css';

const Menu = () => {
    const { language, t } = useLanguage();

    return (
        <section id="menu" className="section-padding menu-section">
            <div className="container">
                <h2 className="text-center section-title">{t.menu.title}</h2>

                <div className="menu-newspaper-layout animate-fade-in">
                    {menuData.map((categoryData, index) => (
                        <div className="menu-category-block" key={index}>
                            <h3 className="category-header">{categoryData.category.toUpperCase()}</h3>
                            <div className="category-items">
                                {categoryData.items.map((item, itemIndex) => (
                                    <div className="menu-item-row" key={itemIndex}>
                                        <div className="item-main-line">
                                            <span className="item-name">{item.name} {item.weight && <span className="item-weight">{item.weight}</span>}</span>
                                            <span className="item-dots"></span>
                                            <span className="item-price">{item.price.toFixed(2)} RON</span>
                                        </div>
                                        {(language === 'ro' ? (item.descriptionRO || item.description) : item.description) && (
                                            <p className="item-desc">
                                                * {language === 'ro' ? (item.descriptionRO || item.description) : item.description}
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Menu;
