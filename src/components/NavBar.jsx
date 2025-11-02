import React from "react";
import Logo from "../assets/Logo.svg";
import home from "../assets/home.svg";
import group from "../assets/group_person.svg";
import calendar from "../assets/calendar.svg";
import chat from "../assets/chat_bubble.svg";
import card from "../assets/credit_card.svg";
import doctor from "../assets/senior_woman_doc.png";
import settings from "../assets/settings.svg";
import vertMore from "../assets/more_vertical.svg";
const NavBar = () => {
  return (
    <div className="cards navbar">
      <div id="logo">
        <img src={Logo} style={{ width: "100%" }} alt="Logo" />
      </div>

      <div id="menu">
        <a href="#" className="links">
          <img className="icons" src={home} alt="home" />
          <div className="link-title">Overview</div>
        </a>
        <a href="#" className="links active-link">
          <img className="icons" src={group} alt="group" />
          <div className="link-title">Patients</div>
        </a>
        <a href="#" className="links">
          <img className="icons" src={calendar} alt="calendar" />
          <div className="link-title">Schedule</div>
        </a>
        <a href="#" className="links">
          <img className="icons" src={chat} alt="chat" />
          <div className="link-title">Message</div>
        </a>
        <a href="#" className="links">
          <img className="icons" src={card} alt="card" />
          <div className="link-title">Transactions</div>
        </a>
      </div>

      <div id="doctor">
        <div id="doc-img">
          <img className="mini-img" src={doctor} alt="doctor" />
        </div>
        <div id="doc-info">
          <div className="bold">Dr. Sarah Johnson</div>
          <div className="fade">General Practitioner</div>
        </div>
        <div id="doc-right">
          <img src={settings} className="icons" alt="Settings" />
          <img src={vertMore} className="icons" alt="more" />
        </div>
      </div>
    </div>
  );
};

export default NavBar;
