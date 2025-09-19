import React from 'react';
import classes from './MyButton.module.scss'

function MyButton({children}) {
    return (
        <div>
            <button className={classes.myBtn}>
                {children}
            </button>
        </div>
    );
}

export default MyButton;