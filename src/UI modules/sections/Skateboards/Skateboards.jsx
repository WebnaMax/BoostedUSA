import React from 'react';
import cl from './Skateboards.module.scss';
import backgroundImage from '../../../images/backgroundImageBoards.png'
import MyButton from '../../button/MyButton';

function Skateboards(props) {
    return (
        <section className={cl.skateboardsSection}>
            <div className={cl.skateboardsSectionContainer}>
                <div className={cl.skateboardsSectionBackgroundImage}>
                    <div className={cl.skateboardsBackgroundImage}>
                        <img src={backgroundImage} alt="electric boards"/>
                    </div>
                    <div className={cl.skateboardsSectionInfoContainer}>
                        <div className={cl.skateboardsSectionInfo}>
                                <p style={{marginBottom: 11}}>High-performance</p>
                            <h2 style={{marginBottom: 15}}>Electric Skateboards</h2>
                                <p style={{marginBottom: 20}}>Cruising campus, going to work or getting through that long list of errands has never been easier or more fun.</p>
                            <MyButton>Shop Now</MyButton>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Skateboards;