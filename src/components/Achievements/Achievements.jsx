import React from "react";
import { useInView } from "react-intersection-observer";
import './Achievements.css';

const Achievements=()=>{
    const {ref: myTitleRef , inView : titleVisible} = useInView();
    const {ref: myDesRef, inView: despVisible} = useInView();
    return(
        <section className="achievements-wrapper" id="achievements">
             <h2 ref={myTitleRef} className={ titleVisible ? "component-headings show" : "component-headings"}>
                My <span className="heading-highlight">achievements </span>so far. 
             </h2>
                    <div className="underline"></div>
                    <div ref={myDesRef}
                     className={despVisible ? "list-wrapper show" : "list-wrapper"}>
                    <ul>
                        <li><p>Developed and deployed responsive websites using HTML, CSS, and JavaScript.</p></li>
                        <li><p>Built and hosted a personal portfolio website using React and animations.</p></li>
                        <li><p>Deployed live projects using Web Eye Soft and Hostinger platforms.</p></li>
                        <li><p>Created “EchoMind” — a Python-based command-line AI assistant project.</p></li>
                        <li><p>Currently advancing full-stack (MERN) development skills.</p></li>
                    </ul>

                    </div>
        </section>
    );
}
export default Achievements;