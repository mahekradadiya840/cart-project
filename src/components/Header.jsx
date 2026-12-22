
import { SlBasketLoaded } from "react-icons/sl";
import { useSelector, useDispatch } from "react-redux";
import { setCategory } from "../cart/cartSlice";
import { Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const Header = () => {

    const cartData = useSelector((state) => state.cart.cartData);
    const dispatch = useDispatch();

    return (

        <div className="container">

            <nav className="navbar navbar-expand-lg navbar-light">

                <div className="container-fluid">

                    <Link className="navbar-brand d-flex align-items-center gap-3" to="/">
                        <img
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiQ05HAF1SnS2dO3PbQmVWgKXtixnYN6cKa9o55qgWpw&s=10"
                            alt=""
                            style={{ height: "55px", width: "auto" }}
                        />
                        <h2 className="m-0">ZENVORA</h2>
                    </Link>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"
                        aria-controls="navbarNav"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse justify-content-end" id="navbarNav">

                        <ul className="navbar-nav align-items-lg-center">

                            <li className="nav-item">
                                <Link
                                    className="nav-link active effect"
                                    aria-current="page"
                                    to="/"
                                    onClick={() => dispatch(setCategory(""))}
                                >
                                    Home
                                </Link>
                            </li>

                            <li className="nav-item">

                                <Link
                                    to="/cart"
                                    className="nav-link d-inline-flex effect align-items-center gap-2 text-dark bg-transparent"
                                >
                                    Cart

                                    <div className="position-relative cart-icon">
                                        <SlBasketLoaded size={20} color="black" />

                                        {cartData?.length > 0 && (
                                            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                                {cartData.reduce((total, item) => total + item.qty, 0)}
                                            </span>
                                        )}
                                    </div>
                                </Link>

                            </li>

                        </ul>
                    </div>
                </div>
            </nav>
        </div>
    );
}

export default Header;
