import React from 'react';
import classes from './HeroSection.module.scss'
import MyButton from '../../button/MyButton';
import heroBackground from '../../../images/hero-background.png'
import heroDetailsOne from '../../../icons/Hero-logo1.svg'
import heroDetailsTwo from '../../../icons/Hero-logo2.svg'
import heroDetailsThree from '../../../icons/Hero-logo3.svg'
import heroDetailsFour from '../../../icons/Hero-logo4.svg'


function HeroSection(props) {
    return (
        <div className={classes.hero}>
            <div className={classes.heroBackground}>
                <img src={heroBackground} alt='hero-background'/>
                <div className={classes.heroText}>
                    <h1>Welcome to Boosted USA</h1>
                    <p>
                        The Holy Grail of Electric Skateboards and One REVolutionary Scooter
                    </p>
                    <div className={classes.heroButtons}>
                        <MyButton>BOOSTED REVS</MyButton>
                        <MyButton>BOOSTED BOARDS</MyButton>
                    </div>
                </div>
            </div>
            <div className={classes.heroDetails}>
                <div className={classes.heroContainer}>
                    <div className={classes.heroDetailsImg}>
                        <img src={heroDetailsOne} alt='hero-details1' style={{height: 31}}/>
                    </div>
                    <div className={classes.heroDetailsImg}>
                        <img src={heroDetailsTwo} alt='hero-details2'/>
                    </div>
                    <div className={classes.heroDetailsImg}>
                        <img src={heroDetailsThree} alt='hero-details3' style={{height: 48}}/>
                    </div>
                    <div className={classes.heroDetailsImg}>
                        <img src={heroDetailsFour} alt='hero-details4' style={{height: 33}}/>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default HeroSection;