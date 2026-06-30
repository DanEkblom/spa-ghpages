import { langMap } from "../data/greetingsList";

export default function Greeting() {

    const lang = navigator.language;          // en-US
    const shortLocale = lang.substring(0,2);  // en

    function getLocalGreeting() {
        let welcomeMsg;
        const langExistsInMap = langMap.has(shortLocale);
        
        if (langExistsInMap) {
            welcomeMsg = langMap.get(shortLocale);
            console.log("'" + shortLocale + "' post exists in language list. Setting welcome message to '" + langMap.get(shortLocale) + "'.");
            console.log(lang);
        } else {
            welcomeMsg = langMap.get("en");
            console.log("Please add new language to list: " + shortLocale);
        }

        return welcomeMsg;
    }

    return (
        <>
            <div className="app-header">
                <div id="spl-welcome" className="spl-welcome">
                    <p className="code-header-sm">import GithubPage;</p>
                    <code className="code-header-lg">&gt; { getLocalGreeting() }</code>
                    <p>Welcome to the little corner of Github that I call home!</p>
                </div>
            </div>
        </>
    );
}