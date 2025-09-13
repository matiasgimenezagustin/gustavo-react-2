import React from "react";
import "./Navbar.css";
import { Link, NavLink } from "react-router";
import Icons from "../../assets/Icons";
import CartWidget from "../WidgetCart/CartWidget";
import { useCartContext } from "../../Context/CartContext";

const Navbar = () => {

    const { getQuantity } = useCartContext()
    return (

        <header className="navbar-header">
            <nav className="navbar-nav">
                <NavLink to="/catalog" className="navbar-logo-link">
                    <Icons.FaStoreAlt className="navbar-logo-icon" />
                    <span className="navbar-logo-text">CompraFácil</span>
                </NavLink>
                <ul>
                    <li>
                        <NavLink to="/catalog">
                            All
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/category/tech">
                            Tech
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/category/fashion">
                            Fashion
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/category/home">
                            Home
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/category/pets">
                            Pets
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/category/stationery">
                            Stationery
                        </NavLink>
                    </li>

                </ul>

                <div className="nav-buttons">
                    <NavLink to="/catalog" className="navbar-nav-item">
                        <Icons.CiHome className="navbar-nav-icon" />
                    </NavLink>
                    <CartWidget quantity={getQuantity()}/>
                </div>
            </nav>
        </header>
    )
}

export default Navbar
