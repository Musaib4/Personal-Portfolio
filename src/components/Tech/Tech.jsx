import { 
    html, css, js, git, github,
    java, python, c, vscode 
} from '../../assets';
import './Tech.css';
import { useInView } from 'react-intersection-observer';

const Tech = () => {

    const { ref: myTitleRef, inView: titleVisible } = useInView();
    const { ref: myDesRef, inView: despVisible } = useInView();

    return (
        <div className="stack-container" id="tech">
            <h2 
                ref={myTitleRef} 
                className={titleVisible ? "component-headings show" : "component-headings"}
            >
                <span className="heading-highlight">Technologies</span> I use.
            </h2>
            <div className="underline"></div>
            <h3>Programming | Web Development | Tools</h3>

            <div className="big-flex-box">
                <div className="left-side">
                    {/* Programming */}
                    <img src={java} alt="Java" />
                    <img src={python} alt="Python" />
                    <img src={c} alt="C" />

                    {/* Web Development */}
                    <img src={html} alt="HTML" />
                    <img src={css} alt="CSS" />
                    <img src={js} alt="JavaScript" />

                    {/* Tools */}
                    <img src={git} alt="Git" />
                    <img src={github} alt="GitHub" />
                    {/* <img src={netlify} alt="Netlify" /> */}
                    <img src={vscode} alt="VS Code" />
                </div>

                <div
                    ref={myDesRef}
                    className={despVisible ? "right-side show" : "right-side"}
                >
                    <p>
                        I work with multiple programming languages including 
                        <strong> Java</strong>, <strong>Python</strong>, and <strong>C</strong>.  
                        For web development, I focus on creating interactive and responsive websites 
                        using <strong>HTML</strong>, <strong>CSS</strong>, and <strong>JavaScript</strong>.  
                        I’m also experienced with tools like 
                        <strong> Git</strong>, <strong>GitHub</strong>, and deployment platforms like 
                        <strong> Netlify</strong> and <strong>Hostinger</strong>.  
                        I primarily code using <strong>Visual Studio Code</strong>.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Tech;
