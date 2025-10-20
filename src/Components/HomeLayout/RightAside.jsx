import React from 'react';
import SocialLogin from './SocialLogin';
import FindUs from './FindUs';
import Zone from './Zone';

const RightAside = () => {
    return (
        <div className='space-y-8'>
            <SocialLogin></SocialLogin>
            <FindUs></FindUs>
            <Zone></Zone>
            
        </div>
    );
};

export default RightAside;