import React from 'react';
import classes from './BoardsDetails.module.scss';
import boardPicture from '../../../images/boardPicture.png'
import revsPicture from '../../../images/revPicture.png'
import ligthning from '../../../icons/ligthning.svg'

function BoardsDetails(props) {
    return (
        <div className={classes.boardsDetails}> 
            <div className={classes.boardsDetailsContainer}>
                <div className={classes.boardsInfoContainer}>
                    <div className={classes.boardsDetailsInfo}>
                        <h2>Looking for Boosted Boards, or Boosted Revs?</h2>
                        <p>
                            Boosted USA acquired all of the remaining inventory directly from Boosted.  This means we have the electric skateboards and scooter you all love and have been looking for.  Get your hands on these highly sought after products while supplies last.
                        </p>
                        <div className={classes.lineContainer}>
                            <div className={classes.textLine}></div>
                        </div>
                    </div>
                </div>
                <div className={classes.boardsPicturesContainer}>
                    <div className={classes.boardsPicture}>
                        <img src={boardPicture} alt='Board-picture'/>  
                        <div className={classes.pictureDetails}>
                            <div className={classes.ligthningPicture}>
                                <img src={ligthning} alt='ligthning' style={{width: 50, height: 50}}/>
                            </div>
                            <h3>Shop Boosted Boards</h3>
                            <p>In Stock</p>    
                        </div> 
                    </div>
                    <div className={classes.boardsPicture}>
                        <img src={revsPicture} alt='Revs-picture'/>  
                        <div className={classes.pictureDetails}>
                            <div className={classes.ligthningPicture}>
                                <img src={ligthning} alt='ligthning' style={{width: 50, height: 50}}/>
                            </div>
                            <h3>Shop Boosted Revs</h3>
                            <p>In Stock</p>    
                        </div>  
                    </div>
                </div>
            </div>
        </div>
    );
}

export default BoardsDetails;