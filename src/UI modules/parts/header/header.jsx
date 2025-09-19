import React from 'react';
import headerLogo from '../../../icons/Header-logo.svg';
import accountIcon from '../../../icons/Account-logo.svg';
import cartIcon from '../../../icons/Cart.svg';
import classes from './header.module.scss'
import '../../../styles/App.css';

function Header(props) {
    return (
        <header className={classes.header}>
            <div className={classes.lineBlack}>
                <div className={classes.lineText}>
                    Financing option available at checkout.
                </div>
            </div>
            <div className={classes.headerContainer}>
                <div className={classes.headerIcon}>
                    <img src={headerLogo} alt='header-logo'/>
                </div>
                <div className={classes.headerNavigation}>
                    <nav>
                        <ul>
                            <li><a href='#'>Electric Skateboards</a></li>
                            <li><a href='#'>Electric Scooters</a></li>
                            <li><a href='#'>Accessories</a></li>
                            <li><a href='#'>Gift Card</a></li>
                            <li><a href='#'>More Info</a></li>
                        </ul>
                    </nav>
                </div>
                <div className={classes.headerIcons}>
                    <div className={classes.cartIcon}>
                        <img src={accountIcon} alt='account-icon'/>
                    </div>
                    <div className={classes.cartIcon}>
                        <img src={cartIcon} alt='cart-icon'/>
                    </div>
                    <div className="menu">
                        <input type="checkbox" id="burger-checkbox" className="burger-checkbox"/>
                        <label htmlFor="burger-checkbox" className="burger"></label>
                        <ul className="menu-list">
                            <li><a href="#" className="menu-item">Electric Skateboards</a></li>
                            <li><a href="#" className="menu-item">Electric Scooters</a></li>
                            <li><a href="#" className="menu-item">Accessories</a></li>
                            <li><a href="#" className="menu-item">Gift Card</a></li>
                            <li><a href="#" className="menu-item">More Info</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </header>
);
}

export default Header;