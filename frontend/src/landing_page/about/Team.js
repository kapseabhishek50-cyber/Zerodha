import React from 'react';


function Team() {
    return ( 
    <div className="container mb-5">
        <div className="row p-3 mt-5 border-top">
            <h1 className=" text-center">People</h1>
        </div>
        <div className="row p-3 fs-6">
            <div className="col-6 text-center">
                <img src='media\images\my_Image.png' style={{borderRadius: "100%", width: "50%", height: "auto"}}/>
                <h3 className='mt-5'>Abhishek Kapse</h3>
                <p>Founder, CEO</p>
            </div>
            <div className="col-6 p-3 lh-lg text-muted">
            <p>Abhishek bootstrapped and founded Zerodha in 2026 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>
            <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>
            <p>Playing basketball is his zen.</p><p>Connect on <a href="" style={{textDecoration: "none"}}>Homepage</a> / <a href="" style={{textDecoration: "none"}}>TradingQnA</a> / <a href="" style={{textDecoration: "none"}}>Twitter</a></p>
            </div>
        </div>
    </div>
     );
}

export default Team;
