import { Outlet } from "react-router-dom";
import "../sass/base.scss"; // imports base styles
import Header from "../components/Header";
import Credits from "../components/Credits";
import Footer from "../components/Footer";

export default function Layout() {
    return (
        <>
          <Header />
          <Outlet />
          <Credits />
          <Footer />
        </>
    )
};

//import { Outlet, Link } from "react-router-dom";
//<nav>
//    <ul>
//        <li>
//            <Link to="/"><i className="las la-home la-lg" title="Home"></i></Link>
//        </li>
//        <li>
//            <Link to="/blogs">Blogs</Link>
//        </li>
//        <li>
//            <Link to="/contact">Contact</Link>
//        </li>
//    </ul>
//</nav>