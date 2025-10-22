import '../styles/Header.css'
import {Link} from "react-router-dom";

function Header() {
    return (
        <header className="app-header">
            <Link to="/" className="title-link">
                <h1 className="title">SensorTech PWA</h1>
            </Link>
            {/* TODO: Bouton Mode Sombre */}
        </header>
    );
}

export default Header;