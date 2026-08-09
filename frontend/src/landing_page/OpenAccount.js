import React from 'react';

function OpenAccount() {
    return ( 
        <div className='container p-5 mb-5'>
            <div className='row text-center'>
                <form action="/signup">
                    <h1 className='mt-5 fs-2'>Open a Zerodha account</h1>
                    <p className='text-muted p-3'>Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.</p>
                    <button className='p-2 btn btn-primary mb-5 fs-5' style={{width:"20%", margin: "0 auto"}}>Signup for free</button>
                </form>
            </div>
        </div>
     );
}

export default OpenAccount;