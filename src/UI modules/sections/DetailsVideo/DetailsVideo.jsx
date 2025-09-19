import React from 'react';
import cl from './Details.module.scss'
import detailsVideoOne from '../../../images/DetailsVideoOne.png'
import detailsVideoTwo from '../../../images/DetailsVideoTwo.png'

function DetailsVideo(props) {
    return (
        <section className={cl.detailsVideo}>
            <div className={cl.container}>
                <div className={cl.detailsVideoContainer}>
                    <img src={detailsVideoOne} alt="details video one"/>
                    <img src={detailsVideoTwo} alt="details video two"/>
                </div>
            </div>
        </section>
    );
}

export default DetailsVideo;