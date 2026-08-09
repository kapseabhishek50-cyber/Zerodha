import React from "react";

function Brokerage() {
  return (
    <div className="container border-top mb-5">
      <div className="row p-5 mt-5 border">
        <div className="col-8 p-4">
            <a href="" style={{textDecoration: "none"}}><h3 className="fs-4 mb-5">Brokerage calculator</h3></a>
            <ul>
                <li className="p-2">Individual account	free</li>
                <li className="p-2">Minor account</li>
                <li className="p-2">NRI account</li>
                <li className="p-2">HUF account</li>
                <li className="p-2">Partnership, LLP, and Corporate accounts</li>
            </ul>
        </div>
        <div className="col-4 p-4">
            <a href="" style={{textDecoration: "none"}}><h3 className="fs-4 mb-5">List of charges</h3></a>
            <ul>
                <li className="p-2">FREE</li>
                <li className="p-2">FREE</li>
                <li className="p-2">₹ 500</li>
                <li className="p-2">(online) / ₹ 500 (offline)</li>
                <li className="p-2">₹ 500</li>
            </ul>
        </div>
      </div>
    </div>
  );
}

export default Brokerage;
