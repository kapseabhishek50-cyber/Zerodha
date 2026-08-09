import React from 'react';
 
function Hero() {
    return ( 
        <div className='container border-bottom p-5 mb-5'>
            <div className='row text-center mb-5'>
                
                <h2 className='mt-5 fs-2'>Zerodha Products</h2>
                <h4 className=' p-2 text-muted mt-3'>Sleek, modern, and intuitive trading platforms</h4>
                <p className='text-center'>Check out our <a href='' style={{textDecoration: "none"}}>investment offerings <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a></p>
            </div>
        </div>
     );
}

export default Hero;