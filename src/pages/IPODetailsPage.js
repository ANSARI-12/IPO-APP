import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import "./IPODetailsPage.css";
import { ipoDetails } from "../constants";
import oyoLogo from "./oyo.jpeg";
import goairLogo from "./GoFirst.jpeg";
import bajajLogo from "./Bajaj.jpeg";

const IPODetailsPage = () => {
  const { id } = useParams();
  const [isMobile, setIsMobile] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const currentIPO = ipoDetails[id] || ipoDetails.oyo;
  const handleDownload = () => {
    try {
      alert(`Downloading prospectus for ${currentIPO.name}`);
    } catch (error) {
      console.error("Error downloading prospectus:", error);
      alert(
        "An error occurred while downloading the prospectus. Please try again."
      );
    }
  };
  const handleApply = () => {
    alert("Apply SuccessFully...");
  };
  const getLogo = (companyName) => {
    switch (companyName.toLowerCase()) {
      case "oyo private limited":
        return oyoLogo;
      case "go air private limited":
        return goairLogo;
      case "bajaj energy private limited":
        return bajajLogo;
      default:
        return null;
    }
  };

  return (
    <div className="container details-container">
      <nav className="breadcrumb">
        <Link to="/">Home</Link> &gt; Market watch &gt; {currentIPO.nick}
      </nav>

      <header className="details-header">
        <div className="company-info">
          <img
            src={getLogo(currentIPO.name)}
            alt={currentIPO.name}
            width={"40px"}
          />
          <h2>{currentIPO.name}</h2>
        </div>
        <div className="header-actions">
          <button onClick={handleDownload} className="download-btn">
            Download
          </button>
          <button className="apply-btn" onClick={handleApply}>
            Apply now
          </button>
        </div>
      </header>

      <section className="ipo-details-card">
        <h3>IPO details</h3>
        <div className="details-grid">
          <div>
            <strong>Issue size</strong>
            <p>{currentIPO.issueSize}</p>
          </div>
          <div>
            <strong>Price range</strong>
            <p>{currentIPO.priceRange}</p>
          </div>
          <div>
            <strong>Minimum amount</strong>
            <p>{currentIPO.minAmount}</p>
          </div>
          <div>
            <strong>Lot size</strong>
            <p>{currentIPO.lotSize}</p>
          </div>
          <div>
            <strong>Issue dates</strong>
            <p>{currentIPO.issueDates}</p>
          </div>
          <div>
            <strong>Listed on</strong>
            <p>{currentIPO.listedOn}</p>
          </div>
          <div>
            <strong>Listed price</strong>
            <p>{currentIPO.listedPrice}</p>
          </div>
          <div>
            <strong>Listing gains</strong>
            <p>{currentIPO.listingGains}</p>
          </div>
        </div>
      </section>

      <section className="ipo-timeline-section">
        <h3>IPO timeline</h3>
        <div className="timeline-steps">
          {currentIPO.timeline.map((step, index) => {
            const isCompleted = isMobile ? index === 0 : true;
            return (
              <div
                key={index}
                className={`timeline-step ${isCompleted ? "completed" : ""}`}
              >
                <div className="timeline-icon">{isCompleted ? "✓" : "○"}</div>
                <div className="timeline-content">
                  <p className="timeline-status">{step.status}</p>
                  <p className="timeline-date">{step.date}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="about-company">
        <h3>About the company</h3>
        {isMobile ? (
          <>
            <p>
              Lorem ipsum dolor sit amet. Ea reprehenderit quia cum consequuntur
              deleniti rem odio enim sit corporis galisum est quisquam magni ea
              sequi maxime. Aut incidunt adipisci in fuga necessitatibus aut
              inventore enim. Et atque autem sed tempora omnis qui corrupti
              explicabo sit quia reprehenderit nam esse dolorem qui delectus
              odio ea temporibus ratione.{" "}
              {isExpanded
                ? "Et voluptates autem nam totam consequuntur non doloribus omnis non repellendus harum. "
                : "..."}
            </p>
            <button
              className="read-more"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? "Read less" : "Read more"}
            </button>
          </>
        ) : (
          <p>
            Lorem ipsum dolor sit amet. Ea reprehenderit quia cum consequuntur
            deleniti rem odio enim sit corporis galisum est quisquam magni ea
            sequi maxime. Aut incidunt adipisci in fuga necessitatibus aut
            inventore enim. Et atque autem sed tempora omnis qui corrupti
            explicabo sit quia reprehenderit nam esse dolorem qui delectus odio
            ea temporibus ratione. Et voluptates autem nam totam consequuntur
            non doloribus omnis non repellendus harum.
            <br />
            <br />
            Et atque autem sed tempora omnis qui corrupti explicabo sit quia
            reprehenderit nam esse dolorem qui delectus odio ea temporibus
            ratione. Et voluptates autem nam totam consequuntur non doloribus
            omnis non repellendus harum.Et atque autem sed tempora omnis qui
            corrupti explicabo sit quia reprehenderit nam esse dolorem qui
            delectus odio ea temporibus ratione. Et voluptates autem nam totam
            consequuntur non doloribus omnis non repellendus harum.
          </p>
        )}
      </section>
    </div>
  );
};

export default IPODetailsPage;
