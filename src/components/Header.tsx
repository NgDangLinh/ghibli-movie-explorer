import { Link } from "react-router-dom";

function Header() {
    return (
        <header className="header">
            <div className="header-inner">
                <Link to="/" className="logo">
                     Ghibli Explorer
                </Link>

                <nav className="nav">
                    <Link to="/">Home</Link>
                    <Link to="/favorites">Favorites</Link>
                </nav>
            </div>
        </header>
    );
}

export default Header;