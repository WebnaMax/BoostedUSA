import React from 'react';
import cl from './footer.module.scss';
import footerImage from '../../../icons/footerLogo.svg';
import cardOne from '../../../icons/amexCard.svg';
import cardTwo from '../../../icons/secondCard.svg';
import cardThree from '../../../icons/gPay.svg';
import cardFour from '../../../icons/klarna.svg';
import cardFive from '../../../icons/masterCard.svg?url';
import cardSix from '../../../icons/payCard.svg';
import cardSeven from '../../../icons/vCard.svg';
import cardEight from '../../../icons/visaCard.svg';

function Footer(props) {
    return (
        <footer className={cl.footer}>
            <div className={cl.footerInfoBlock}>
                <div className={cl.footerContainer}>
                    <div className={cl.footerLogo}>
                        <img src={footerImage}/>
                    </div>
                    <div className={cl.footerInfoContainer}>
                        <div className={cl.footerInfo}>
                            <h3>Explore</h3>
                            <div className={cl.footerLinks}>
                                <ul>
                                    <li>                            
                                        <a href='#'>Electric Skateboards</a>
                                    </li>
                                    <li>
                                        <a href='#'>Electric Scooters</a>
                                    </li>
                                    <li>
                                        <a href='#'>Accessories</a>      
                                    </li>
                                    <li>
                                        <a href='#'>FAQs</a>
                                    </li>
                                    <li>
                                        <a href='#'>Warranty</a>
                                    </li>
                                    <li>
                                        <a href='#'>Quick Start Guide</a>
                                    </li>
                                    <li>
                                        <a href='#'>Contact</a>
                                    </li>
                                    <li>
                                        <a href='#'>Gift Card</a>
                                    </li>
                                    <li>
                                        <a href='#'>Accessibility Statement</a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className={cl.footerInfo}>
                            <h3>About Boosted USA</h3>
                            <p>
                            Boosted empowers people everywhere to commute across their cities, campuses, and communities in ways that were never before possible. Boosted is solving one of the biggest problems people face each day: transportation.
                            </p>
                            <ul>
                                <li>CaliRides LLC - DBA Boosted USA</li>
                                <li>1281 Andersen Drive Ste. K</li>
                                <li>San Rafael, CA 94901</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <div className={cl.footerDetails}>
                <div className={cl.footerAuthors}>
                    © 2021 <span>Boosted USA</span>. All Rights Reserved. <span>Terms of Service</span>. Built by <sup><span>BH</span></sup>
                </div>
                <div className={cl.footerCards}>
                    <div className={cl.cardImage}>
                        <img src={cardOne} alt=''/>
                    </div>
                    <div className={cl.cardImage}>
                        <img src={cardTwo} alt=''/>
                    </div>
                    <div className={cl.cardImage}>
                        <img src={cardThree} alt=''/>
                    </div>
                    <div className={cl.cardImage}>
                        <img src={cardFour} alt=''/>
                    </div>
                    <div className={cl.cardImage}>
                        <img src={cardFive} alt=''/>
                    </div>
                    <div className={cl.cardImage}>
                        <img src={cardSix} alt=''/>
                    </div>
                    <div className={cl.cardImage}>
                        <img src={cardSeven} alt=''/>
                    </div>
                    <div className={cl.cardImage}>
                        <img src={cardEight} alt=''/>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;