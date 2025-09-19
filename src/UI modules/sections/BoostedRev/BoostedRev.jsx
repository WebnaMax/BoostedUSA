import React from 'react';
import cl from './BoostedRev.module.scss'
import boostedRevOne from '../../../images/boostedRevOne.png'
import boostedRevTwo from '../../../images/boostedRevTwo.png'


function BoostedRev(props) {
    return (
        <section className={cl.boostedRev}>
            <div className={cl.boostedRevContainer}>
                <div className={cl.boostedRevImagesContainer}>
                    <div className={cl.boostedRevImage}>
                        <img src={boostedRevOne} alt='boosted rev one'/>
                    </div>
                    <div className={cl.boostedRevImage}>
                        <img src={boostedRevTwo} alt='boosted rev two'/>
                    </div>
                </div>
                <div className={cl.boostedRevInfo}>
                    <h3>Boosted Rev</h3>
                    <p>
                        There's never been an electric scooter quite like this. Speed past traffic at 24 mph. Go up to 22 miles on a single charge. You'll get there in no time at all. Stop and go with the roll of your thumb. Its intuitive design means there’s almost no learning curve.
                    </p>
                    <button className={cl.boostedRevInfoButton}>Shop Now</button>
                </div>
            </div>
        </section>
    );
}

export default BoostedRev;