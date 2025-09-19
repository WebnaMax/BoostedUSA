import React, { useRef, useEffect } from 'react';
import Flickity from 'flickity';
import 'flickity/css/flickity.css';
import './ProductSlider.css';
import imagesLoaded from 'flickity-imagesloaded';

const ProductSlider = ({ products }) => {
    const carouselRef = useRef(null);
    const flickityInstance = useRef(null);

    useEffect(() => {
        // Регистрация imagesLoaded для Flickity (один раз)
        imagesLoaded(Flickity);

        if (carouselRef.current && products.length > 0) {
            // Инициализация Flickity с опцией imagesLoaded
            flickityInstance.current = new Flickity(carouselRef.current, {
                cellAlign: 'left',
                contain: true,
                wrapAround: true,
                pageDots: false,
                imagesLoaded: true, // Ждём загрузки изображений
                lazyLoad: 1,       // Ленивая загрузка (опционально, если изображения большие)
            });

            // Обработчик для ресайза (если нужно дополнительно)
            const handleResize = () => {
                flickityInstance.current?.resize();
            };
            window.addEventListener('resize', handleResize);

            // Очистка при размонтировании
            return () => {
                window.removeEventListener('resize', handleResize);
                if (flickityInstance.current) {
                    flickityInstance.current.destroy();
                }
            };
        }
    }, [products]); // Пересоздаём только при изменении products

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