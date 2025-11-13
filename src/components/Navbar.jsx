import { useSelector } from "react-redux";
import { Link } from "react-router";
import { useLanguage } from "../context/LanguageContext";

const Navbar = () => {
    const itemsCount = useSelector((state) =>
    state.cart.items.reduce((acc, item) => acc + item.quantity, 0)
  );

  const { lang, toggleLang } = useLanguage();

  return (
    <>
    <nav className="navbar navbar-expand-lg bg-body-tertiary position-sticky top-0" style={{zIndex: 1000}}>
        <div className="container-fluid">
            <Link className="navbar-brand pe-3" to="/">
            Allora store
            </Link>
            <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
            >
            <span className="navbar-toggler-icon" />
            </button>
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/">
                    Home
                </Link>
                </li>
                <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/contact">
                    Contact US
                </Link>
                </li>
                <li className="nav-item me-1 position-relative">
                    <Link to="/cart" className="nav-link active">
                        Cart <i class="bi bi-cart2"></i>
                        {itemsCount > 0 && (
                        <span className="position-absolute translate-middle badge rounded-pill bg-danger">
                            {itemsCount}
                        </span>
                        )}
                    </Link>
                </li>
                <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/register">
                    Register
                </Link>
                </li>
                <li>
                <div className="ms-auto">
                    <select
                        className="form-select"
                        style={{ width: "120px" }}
                        value={lang}
                        onChange={(e) => toggleLang(e.target.value)}
                    >
                        <option value="en">English</option>
                        <option value="ar">العربية</option>
                    </select>
                </div>
                </li>
            </ul>
            <form className="d-flex" role="search">
                <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
                />
                <button className="btn btn-outline-success" type="submit">
                Search
                </button>
            </form>
            </div>
        </div>
    </nav>
    </>
  );
};

export default Navbar;
