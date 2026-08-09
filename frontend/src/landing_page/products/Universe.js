import React from 'react';


function Universe() {
    return (
        <div className='container mt-5'>
            <form action="/signup">
                <div className='row text-center'>

                    <h3>The Zerodha Universe</h3>
                    <p className='mb-5'>Extend your trading and investment experience even further with our partner platforms</p>
                    <div className='col-4 p-3 mt-5'>
                        <img src='media\images\zerodhaFundhouse.png' style={{ height: "auto", width: "60%", marginBottom: "16px" }} />
                        <p className='text-small text-muted'>Our asset management venture
                            that is creating simple and transparent index
                            funds to help you save for your goals.</p>
                    </div>
                    <div className='col-4 p-3 mt-5'>
                        <img src='media\images\sensibullLogo.svg' style={{ height: "auto", width: "60%", marginBottom: "16px" }} />
                        <p className='text-small text-muted'>Systematic trading platform
                            that allows you to create and backtest
                            strategies without coding.
                        </p>
                    </div>
                    <div className='col-4 p-3 mt-5'>
                        <img src='media\images\tijori.svg' style={{ height: "auto", width: "50%", marginBottom: "16px" }} />
                        <p className='text-small text-muted'>Options trading platform that lets you
                            create strategies, analyze positions, and examine
                            data points like open interest, FII/DII, and more.</p>
                    </div>
                    <div className='col-4 p-3 mt-5'>
                        <img src='media\images\streakLogo.png' style={{ height: "auto", width: "60%", marginBottom: "16px" }} />
                        <p className='text-small text-muted'>Thematic investing platform
                            that helps you invest in diversified
                            baskets of stocks on ETFs.</p>
                    </div>
                    <div className='col-4 p-3 mt-5'>
                        <img src='media\images\smallcaseLogo.png' style={{ height: "auto", width: "60%", marginBottom: "16px" }} />
                        <p className='text-small text-muted'>Investment research platform
                            that offers detailed insights on stocks,
                            sectors, supply chains, and more.
                        </p>
                    </div>
                    <div className='col-4 p-3 mt-5'>
                        <img src='media\images\dittoLogo.png' style={{ height: "auto", width: "40%", marginBottom: "16px" }} />
                        <p className='text-muted'>Personalized advice on life
                            and health insurance. No spam
                            and no mis-selling.
                            Sign up for free</p>
                    </div>
                    <button className='p-2 btn btn-primary mb-5 fs-5 mt-5' style={{ width: "20%", margin: "0 auto" }}>Signup Now</button>

                </div>
            </form>
        </div>
    );
}

export default Universe;