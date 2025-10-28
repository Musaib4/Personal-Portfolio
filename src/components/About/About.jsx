import { useInView } from "react-intersection-observer";
import './About.css';

const About = () => {

    const { ref: myTitleRef, inView: titleVisible } = useInView();
    const { ref: myDesRef, inView: despVisible } = useInView();

    return (
        <>
            <main className="about-wrapper" id="about">
                <div className="about-title">
                    <h2 ref={myTitleRef} className={titleVisible ? "component-headings show" : "component-headings"}>A brief <span className="heading-highlight">info about</span> me.</h2>
                    <div className="underline"></div>
                </div>
                <div ref={myDesRef} className={despVisible ? "about-description show" : "about-description"}>
                    <p>Hey! I am Musaib Misger, a self-taught Website Developer from Kashmir. I am currently in my final year of Information Technology.</p>
                    <p>I got a knack for building and breaking cool applications ✨</p>
                    <p>I am currently exploring React </p>
                    {/* <p>Me and my team build projects revolving around SaaS, SAPs, Cross platform mobile apps, Cloud ☁️</p> */}
                    <p>I am open to remote Intern opportunities as a Website developer, Python developer</p>
                    <p>My hobbies include a lot of things, like watching movies & animes, playing outdoor games.</p>
                </div>
            </main>
        </>
    );
}

export default About;