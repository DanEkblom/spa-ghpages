import 'react-loading-skeleton/dist/skeleton.css';
import Greeting from "../components/Welcome";
import Skillset from "../components/Skillset";
import Quote from "../components/Quote";

export default function Home() {
    return (
        <>
            <Greeting />
            <Skillset />
            <Quote />
        </>
    );
};