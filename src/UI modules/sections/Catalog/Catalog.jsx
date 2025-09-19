import React from 'react';
import cl from './Catalog.module.scss'
import firstItem from '../../../images/firstItem.png'
import secondItem from '../../../images/secondItem.png'
import thirdItem from '../../../images/thirdItem.png'
import fourthItem from '../../../images/fourthItem.png'
import fifthItem from '../../../images/fifthItem.png'
import sixthItem from '../../../images/sixthItem.png'
import seventhItem from '../../../images/seventhItem.png'
import ProductSlider from '../ProductSlider/ProductSlider';

const items = {
    id: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], 
    images: [firstItem, secondItem, thirdItem, fourthItem, fifthItem, sixthItem, seventhItem, firstItem, secondItem, thirdItem, fourthItem, fifthItem, sixthItem, seventhItem],
    title: [
        'Rev Tube', 
        'Boosted Rev Stem Catch', 
        'Stomp Brake Fender', 
        'Boosted Belt Kit', 
        'Bearing Service Kit', 
        'Boosted Pulley / Belt Upgrade Kit',
        'Boosted Skid Plates',
        'Rev Tube', 
        'Boosted Rev Stem Catch', 
        'Stomp Brake Fender', 
        'Boosted Belt Kit', 
        'Bearing Service Kit', 
        'Boosted Pulley / Belt Upgrade Kit',
        'Boosted Skid Plates',
    ],
    priceNew: [
        '$16.00', 
        '$19.00', 
        '', 
        '$25.00', 
        '$50.00', 
        '$75.00', 
        '$20.00',
        '$16.00', 
        '$19.00', 
        '', 
        '$25.00', 
        '$50.00', 
        '$75.00', 
        '$20.00',
    ], 
    priceOld : [
        '$ 19.00', 
        '$29.00', 
        '', 
        '', 
        '', 
        '', 
        '', 
        '$ 19.00', 
        '$29.00', 
        '', 
        '', 
        '', 
        '', 
        '', 
    ]
}

const products = items.id.map((_, index) => ({
    id: items.id[index],
    image: items.images[index],
    title: items.title[index],
    priceNew: items.priceNew[index],
    priceOld: items.priceOld[index],
  }));

const Catalog = () => {
    return (
        <section className={cl.catalogContainer}>
            <div className={cl.catalogTitle}>
                <h2>Looking for Accessories?</h2>
                <div className={cl.lineTitle}/>
            </div>
            <ProductSlider products={products} />
            <div className={cl.underLineSlider}></div>
        </section>
    );
}

export default Catalog;