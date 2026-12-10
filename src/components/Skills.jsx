import React from "react";
import "./Skills.css";
import { DiHtml5, DiCss3, DiJavascript, DiJava, DiPython } from "react-icons/di";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiExpress } from "react-icons/si";
import { DiMysql, DiFirebase, DiAndroid, DiMongodb, DiVisualstudio, DiIntellij, DiEclipse } from "react-icons/di";
import { SiRenpy, SiPycharm, SiFigma } from "react-icons/si";
import { SiKrita, SiBlender } from "react-icons/si";
import { BsBootstrap } from "react-icons/bs";

const Skills = () => {
    return (
        <div className="skills">
            <h3>Programming Language</h3>
            <div className="programming-languages">
                <div className="html">
                    <span><DiHtml5 /></span>
                    <h4>HTML</h4>
                </div>
                <div className="css">
                    <span><DiCss3 /></span>
                    <h4>CSS</h4>
                </div>
                <div className="javascript">
                    <span><DiJavascript /></span>
                    <h4>JavaScript</h4>
                </div>
                <div className="java">
                    <span><DiJava /></span>
                    <h4>Java</h4>
                </div>
                <div className="python">
                    <span><DiPython /></span>
                    <h4>Python</h4>
                </div>
            </div>

            <h3>Frameworks</h3>
            <div className="framework">
                <div className="react">
                    <span><FaReact /></span>
                    <h4>React</h4>
                </div>
                <div className="node-js">
                    <span><FaNodeJs /></span>
                    <h4>Node Js</h4>
                </div>
                <div className="express">
                    <span><SiExpress /></span>
                    <h4>Express Js</h4>
                </div>
            </div>

            <h3>Tools</h3>
            <div className="tools">
                <div className="mysql">
                    <span><DiMysql /></span>
                    <h4>Mysql</h4>
                </div>
                <div className="firebase">
                    <span><DiFirebase /></span>
                    <h4>Firebase</h4>
                </div>
                <div className="mongodb">
                    <span><DiMongodb /></span>
                    <h4>Mongodb</h4>
                </div>
                <div className="android">
                    <span><DiAndroid /></span>
                    <h4>Android Studio</h4>
                </div>
                <div className="vs-code">
                    <span><DiVisualstudio /></span>
                    <h4>Visual Studio Code</h4>
                </div>
                <div className="intellij">
                    <span><DiIntellij /></span>
                    <h4>Intellij Idea</h4>
                </div>
                <div className="pycharm">
                    <span><SiPycharm /></span>
                    <h4>Pycharm</h4>
                </div>
                <div className="figma">
                    <span><SiFigma /></span>
                    <h4>Figma</h4>
                </div>
            </div>

            <h3>Other Skills</h3>
            <div className="other-skills">
                <div className="renpy">
                    <span><SiRenpy /></span>
                    <h4>Ren'Py</h4>
                </div>
                <div className="bootstrap">
                    <span><BsBootstrap /></span>
                    <h4>BootStrap</h4>
                </div>
                <div className="krita">
                    <span><SiKrita /></span>
                    <h4>Krita</h4>
                </div>
                <div className="blender">
                    <span><SiBlender /></span>
                    <h4>Blender</h4>
                </div>
            </div>
        </div>
    )
}

export default Skills;