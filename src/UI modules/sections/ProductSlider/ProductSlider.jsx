import React, { useRef, useEffect } from 'react';
import Flickity from 'flickity';
import 'flickity/css/flickity.css';
import './ProductSlider.css';

const ProductSlider = ({ products }) => {
    const carouselRef = useRef(null);
    const flickityInstance = useRef(null);

    useEffect(() => {
        if (carouselRef.current && products.length > 0) {
          flickityInstance.current = new Flickity(carouselRef.current, {
            cellAlign: 'left',
            contain: true,
            wrapAround: true,
            pageDots: false
          });
        }
    
    setTimeout(() => {
        flickityInstance.current?.resize();
      }, 100);

      return () => {
        flickityInstance.current?.destroy();
      };
    }, [products]);

  return (
    <div className="carousel-wrapper">
        <div className="carousel" ref={carouselRef}>
        {products.map((item) => (
            <div className="carousel-cell" key={item.id}>
                <img src={item.image} alt={item.title} />
                <div className="title">{item.title}</div>
                <div className="price">
                <div className="priceList">
                    {item.title === 'Stomp Brake Fender' ? (
                            <div className="soldOut">Sold Out</div>
                        ) : (
                        <>
                            <div className="priceNew">{item.priceNew}</div>
                            <div className="priceOld">{item.priceOld}</div>
                        </>
                        )}
                    </div>
                </div>
            </div>
        ))}
        </div>
    </div>
  );
};

export default ProductSlider;