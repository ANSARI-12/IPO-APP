import React from "react";
import { Link } from "react-router-dom";
import "./IPOListPage.css";
import { mockIPOs } from "../constants";
import oyoLogo from "./oyo.jpeg";
import goairLogo from "./GoFirst.jpeg";
import bajajLogo from "./Bajaj.jpeg";

const IPOListPage = () => {
  const getLogo = (companyName) => {
    switch (companyName.toLowerCase()) {
      case "oyo":
        return oyoLogo;
      case "go air":
        return goairLogo;
      case "bajaj energy":
        return bajajLogo;
      default:
        return null;
    }
  };
  return (
    <div className="container">
      <h1>IPO List Page</h1>
      <div className="ipo-table-container">
        <table className="ipo-table">
          <thead>
            <tr>
              <th>Company / Issue date</th>
              <th>Issue size</th>
              <th>Price range</th>
              <th>Min invest/qty</th>
            </tr>
          </thead>
          <tbody>
            {mockIPOs.map((ipo) => (
              <tr key={ipo.id}>
                <td>
                  <Link to={`/details/${ipo.id}`} className="company-link">
                    <div className="company-name">
                      <img
                        src={getLogo(ipo.name)}
                        alt={ipo.name}
                        width={"40px"}
                      />
                      {ipo.name}
                    </div>
                    <div className="issue-date">{ipo.issueDates}</div>{" "}
                  </Link>
                </td>
                <td>{ipo.issueSize}</td>
                <td>{ipo.priceRange}</td>
                <td>
                  <div className="min-invest">{ipo.minInvest}</div>
                  <div className="lot-size">{ipo.lots}</div>{" "}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default IPOListPage;
