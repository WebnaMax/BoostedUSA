import React from 'react';
import cl from './ShopDetails.module.scss';
import shopDetailsImageOne from '../../../images/shopDetailsOne.png'
import shopDetailsImageTwo from '../../../images/shopDetailsTwo.png'
import shopDetailsImageThree from '../../../images/shopDetailsThree.png'

function ShopDetails(props) {
    return (
        <section className={cl.shopDetails}>
            <div className={cl.shopDetailsContainer}>
                <div className={cl.shopDetailsContainerBlock}>
                    <div className={cl.shopDetailsImage}>
                        <img src={shopDetailsImageOne} alt='shop image one'/>
                    </div>
                    <div className={cl.shopDetailsImageText}>
                        <h3>Shop Boosted Stealth</h3>
                        <p>IN STOCK</p>
                    </div>
                </div>
                <div className={cl.shopDetailsContainerBlock}>
                    <div className={cl.shopDetailsImage}>
                        <img src={shopDetailsImageTwo} alt='shop image two'/>
                    </div>
                    <div className={cl.shopDetailsImageText}>
                        <h3>Shop Boosted Plus</h3>
                        <p>IN STOCK</p>
                    </div>
                </div>
                <div className={cl.shopDetailsContainerBlock}>
                    <div className={cl.shopDetailsImage}>
                        <img src={shopDetailsImageThree} alt='shop image three'/>
                    </div>
                    <div className={cl.shopDetailsImageText}>
                        <h3>Shop Boosted Mini</h3>
                        <p>IN STOCK</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ShopDetails;