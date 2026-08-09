import React from 'react';


function CreateTicket() {
    return ( 
        <div className='container mt-5 mb-5'>
            <div className='row'>
                <div className='col-4 p-5 border'>
                    <h3 className='p-2'><i class="fa  fa-sm fa-plus-circle" aria-hidden="true"></i> Account Opening</h3>
                    <ul>
                        <li><a href=''style={{textDecoration: "none"}}>Resident individual</a></li>
                        <li><a href=''style={{textDecoration: "none"}}>Minor</a></li>
                        <li><a href='' style={{textDecoration: "none"}}>Non Resident Indian (NRI)</a></li>
                        <li><a href='' style={{textDecoration: "none"}}>Company, Partnership, HUF and LLP</a></li>
                        <li><a href='' style={{textDecoration: "none"}}>Glossary</a></li>
                    </ul>
                </div>
                <div className='col-4 p-5 border'>
                    <h3 className='p-2'><i class="fa fa-user-circle" aria-hidden="true"></i> Your Zerodha Account</h3>
                    <ul>
                        <li><a href='' style={{textDecoration: "none"}}>Your Profile</a></li>
                        <li><a href='' style={{textDecoration: "none"}}>Account modification</a></li>
                        <li><a href='' style={{textDecoration: "none"}}>Client Master Report (CMR) and Depository Participant (DP)</a></li>
                        <li><a href='' style={{textDecoration: "none"}}>Nomination</a></li>
                        <li><a href='' style={{textDecoration: "none"}}>Transfer and conversion of securities</a></li>
                    </ul>
                </div>
                <div className='col-4 p-5 border'>
                    <h3 className='p-2'><i class="fa fa-location-arrow" aria-hidden="true"></i> Kite</h3>
                    <ul>
                        <li><a href='' style={{textDecoration: "none"}}>IPO</a></li>
                        <li><a href='' style={{textDecoration: "none"}}>Trading FAQs</a></li>
                        <li><a href='' style={{textDecoration: "none"}}>Margin Trading Facility (MTF) and Margins</a></li>
                        <li><a href='' style={{textDecoration: "none"}}>Alerts and Nudges</a></li>
                        <li><a href='' style={{textDecoration: "none"}}>General</a></li>
                    </ul>
                </div>
            </div>
            <div className='row'>
                <div className='col-4 p-5 border'>
                    <h3 className='p-2'><i class="fa fa-inr" aria-hidden="true"></i> Funds</h3>
                    <ul>
                        <li><a href='' style={{textDecoration: "none"}}>Add money</a></li>
                        <li><a href='' style={{textDecoration: "none"}}>Withdraw money</a></li>
                        <li><a href='' style={{textDecoration: "none"}}>Add bank accounts</a></li>
                        <li><a href='' style={{textDecoration: "none"}}>eMandates</a></li>
                    </ul>
                </div>
                <div className='col-4 p-5 border'>
                    <h3 className='p-2'><i class="fa fa-pie-chart" aria-hidden="true"></i> Console</h3>
                    <ul>
                        <li><a href='' style={{textDecoration: "none"}}>Portfolio</a></li>
                        <li><a href='' style={{textDecoration: "none"}}>Corporate actions</a></li>
                        <li><a href='' style={{textDecoration: "none"}}>Funds statement</a></li>
                        <li><a href='' style={{textDecoration: "none"}}>Reports</a></li>
                        <li><a href='' style={{textDecoration: "none"}}>Profile</a></li>
                        <li><a href='' style={{textDecoration: "none"}}>Segments</a></li>
                    </ul>
                </div>
                <div className='col-4 p-5 border'>
                    <h3 className='p-2'><i class="fa fa-gg-circle" aria-hidden="true"></i> Coin</h3>
                    <ul>
                        <li><a href='' style={{textDecoration: "none"}}>Mutual funds</a></li>
                        <li><a href='' style={{textDecoration: "none"}}>National Pension Scheme (NPS)</a></li>
                        <li><a href='' style={{textDecoration: "none"}}>Fixed Deposit (FD)</a></li>
                        <li><a href='' style={{textDecoration: "none"}}>Features on Coin</a></li>
                        <li><a href='' style={{textDecoration: "none"}}>Payments and Orders</a></li>
                        <li><a href='' style={{textDecoration: "none"}}>General</a></li>
                    </ul>
                </div>
            </div>
        </div>
     );
}

export default CreateTicket;