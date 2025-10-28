import React from "react";
import './Services.css';
import { illusFrontend, illusBackend } from "../../assets"; // you can replace illusBackend with any icon for hosting
import { useInView } from "react-intersection-observer";

const Skills = () => {

    const { ref: myTitleRef, inView: titleVisible } = useInView();
    const { ref: myCardRef, inView: cardVisible } = useInView();

    return (
        <div className="skills-wrapper">
            <header className="title-container" id="skills">
                <h2 ref={myTitleRef} className={titleVisible ? "component-headings show" : "component-headings"}>
                    <span className="heading-highlight">Services</span> I <span className="heading-highlight">provide</span>.
                </h2>
                <div className="underline"></div>
            </header>

            <div ref={myCardRef} className="cards-container">

                {/* Frontend Development */}
                <div className={cardVisible ? "Card one show" : "Card one"}>
                    <div className="Card-inner">
                        <div className="skills-images">
                            <img src={illusFrontend} alt="frontend" />
                        </div>
                        <h3>Frontend Development</h3>
                        <p>Building responsive and interactive websites using HTML, CSS, and JavaScript for modern user experiences.</p>
                    </div>
                </div>

                {/* Deployment & Hosting */}
                <div className={cardVisible ? "Card two show" : "Card two"}>
                    <div className="Card-inner">
                        <div className="skills-images">
                            <img src={illusBackend} alt="hosting" />
                        </div>
                        <h3>Deployment & Hosting</h3>
                        <p>Deploying fully functional websites and projects using Web Eye Soft and Hostinger for smooth and scalable online performance.</p>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Skills;
