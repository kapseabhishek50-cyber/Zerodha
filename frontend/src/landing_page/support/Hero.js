import React from 'react';


function Hero() {
    return ( 
        <section className='container' id='supportHero'>
                <div className='p-5 border-bottom' id='supportWrapper'>
                    <h2>Support Portal</h2>
                    <button type="button" class="btn btn-primary btn-sm" style={{width:"8rem", height:"2.5rem", fontSize:"1rem"}}>My Tickets</button>
                </div>
            <div className='row' id='supportLink'>
                <div className='col-6 p-5 mb-5'>
                    <h2 className='fs-4'>Search for an answer or browse help topics ti create a ticket</h2><br/>
                    <div class="navbar-nav ms-auto mb-5">
                        <input class="form-control me-2 search-inp" type="search" placeholder="🔍︎ Eg: How do i open my account, How do i activate F&O"/>
                    </div>
                    <a href='' className=''>Track account opening</a>
                    <a href='' className='p-3'>Track segment activation</a>
                    <a href='' className='p-3'>Intraday margins</a>
                    <a href='' className='p-3'>Kite user manual</a>
                </div>
                <div className='col-6 p-5 mb-5'>
                    <h2 className='fs-3'>Featured</h2>
                    <ol>
                        <li><a href='' className='p-3'>Current Takeovers and Delisting - January 2024</a></li>
                        <li><a href='' className='p-3'>Latest Intraday leverages - MIS & CO</a></li>
                    </ol>
                    
                </div>
            </div>
            
        </section>
    )
}

export default Hero;