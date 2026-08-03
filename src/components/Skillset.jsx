import liquibase_icon from "../img/liquibase_logo_icon_sm.png";
import { skills } from "../data/skillsList";
import { lazy } from "react";
import { Suspense } from "react";
import Loading from "./Loading";

// "lazy loading" Skill component.
const Skill = lazy(() => import("./Skill"));

export default function Skillset() {

    return (
        <div id="skillset">
            <div className="skillset-content-space">
                <section className="skillset-section">
                    <div className="skillset-article-intro">
                        <code className="code-header">Set&lt;Skill&gt;</code>
                        <p>
                            <em>&ldquo;So, anything useful in your toolbox?&rdquo;</em>
                        </p>
                        <p>
                            Thanks for asking.
                        </p>
                        <p>
                            Here's a selection of tools and platforms I've used so far.
                        </p>
                    </div>
                    <Suspense fallback={ <Loading /> }>
                        { skills.map((skill) =>
                                <Skill key={ skill.id } skill={ skill }/>
                            )
                        }
                        <div className="skillbox">
                            <span className="skillcategory">
                                <i className="las la-database"></i>
                            </span>
                            <img src={ liquibase_icon } alt="liquibase" height="48px"/>
                            <br />
                            Liquibase
                        </div>
                    </Suspense>
                </section>
            </div>
        </div>
    );
}


// unused code for backup
/*
<article>
    <div id="skillset" className="spl-skillset-right align-r">
        <code className="code-header">Set&lt;Skill&gt;</code>
        <p><em>&ldquo;So, what's in your toolbox?&rdquo;</em>, you say? Oogle this.</p>
    </div>

    <a href="https://www.freepik.com/free-photo/white-paper-texture_1033849.htm#query=paper%20texture&position=20&from_view=keyword&track=ais&uuid=bc96ffb9-c635-45c7-9514-882474206ba5">Image by kues1</a> on Freepik

    <aside className="skillset-aside-l">
        <code className="code-header">Set&lt;Skill&gt;</code>
        <p>
            <em>&ldquo;So, what's in your toolbox?&rdquo;</em>, you ask?
        </p>
        <p>
            If I may direct your attention to the adjacent section, please. I have listed the tools I've used the most and am most comfortable with.
        </p>
    </aside>
    
    <i class="las la-code"></i>
    <i class="las la-cog"></i>
    <i class="las la-paint-brush"></i>
    <i class="las la-palette"></i>
    <i class="las la-hdd"></i>
    <i class="las la-laptop"></i>
    <i class="las la-wrench"></i>
    <i class="las la-file"></i>
    <i class="las la-database"></i>

    <i class="lab la-react"></i>
    <i class="lab la-java"></i>
    <i class="lab la-html5"></i>
    <i class="lab la-css3-alt"></i>
    <i class="lab la-ubuntu"></i>
    <i class="lab la-apple"></i>
    <i class="lab la-windows"></i>
    <i class="las la-plus"></i>
    <i class="lab la-docker"></i>
    <i class="lab la-git"></i>
    <i class="lab la-github"></i>
    <i class="lab la-gitlab"></i>
    <i class="lab la-jenkins"></i>
    <i class="lab la-sass"></i>
    <i class="lab la-adobe"></i>
    <i class="lab la-confluence"></i>
    <i class="lab la-jira"></i>

    <article className="skillset-article-intro">
        <code className="code-header">Set&lt;Skill&gt;</code>
        <p>
            <em>&ldquo;So, what's in your toolbox?&rdquo;</em>, you ask?
        </p>
    </article>

    <aside className="skillset-aside-inline-r">
        <p>
            &lcub;<br/>
                &nbsp;&nbsp;category,<br/>
                &nbsp;&nbsp;tech,<br/>
                &nbsp;&nbsp;name<br/>
            &rcub;
        </p>
    </aside>

    <div className="itembox">
        <i className="las la-plus la-4x"></i>
            <br />
            and more!
    </div>
</article>
*/

