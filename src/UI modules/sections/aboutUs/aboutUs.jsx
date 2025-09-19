import React from 'react';
import cl from './AboutUs.module.scss'
import svgFirst from '../../../icons/detailsOne.svg';
import svgTwo from '../../../icons/detailsTwo.svg';
import svgThree from '../../../icons/detailsThree.svg';
import svgFour from '../../../icons/detailsFour.svg';

function AboutUs(props) {
    return (
        <section className={cl.aboutUs}>
            <div className={cl.aboutUsContainer}>
                <div className={cl.aboutUsContainerItem}>
                    <div className={cl.itemImage}>
                        <img src={svgFirst} alt='speed'/>
                    </div>
                    <div className={cl.itemText}>
                        <h2>Go Fast</h2>
                        <p>
                            Boosted is known for its premium performance boards offering a next-level experience.
                        </p>
                    </div>
                </div>
                <div className={cl.aboutUsContainerItem}>
                    <div className={cl.itemImage}>
                        <img src={svgTwo} alt='long'/>
                    </div>
                    <div className={cl.itemText}>
                        <h2>Go Far</h2>
                        <p>
                            With optional extended battery life, you can get wherever you need to go reliably.
                        </p>
                    </div>
                </div>
                <div className={cl.aboutUsContainerItem}>
                    <div className={cl.itemImage}>
                        <img src={svgThree} alt='Safety'/>
                    </div>
                    <div className={cl.itemText}>
                        <h2>Go Save</h2>
                        <p>
                            Safety is a #1 priority for Boosted, always wear a helmet when riding.                    
                        </p>
                    </div>
                </div>
                <div className={cl.aboutUsContainerItem}>
                    <div className={cl.itemImage}>
                        <img src={svgFour} alt='quality'/>
                    </div>
                    <div className={cl.itemText}>
                        <h2>Build To Last</h2>
                        <p>
                            Boosted products are engineered to last for years and are extremely reliable.                    
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default AboutUs;