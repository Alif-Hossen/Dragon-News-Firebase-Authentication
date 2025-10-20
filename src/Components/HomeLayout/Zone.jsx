import React from 'react';
import swmImg from '../../assets/swimming.png';
import classImg from '../../assets/class.png';
import fldImg from '../../assets/playground.png'


const Zone = () => {
    return (
        <div className='space-y-5'>
            <h2 className='font-bold mb-5'>Q Zne</h2>
            <img src={swmImg} alt="" />
            <img src={classImg} alt="" />
            <img src={fldImg} alt="" />
        </div>
    );
};

export default Zone;