import React, { useState } from "react";
import logo from "../../assets/images/logo.png";

import { Link } from "react-router-dom";
import { Badge, Box, IconButton } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useSelector } from "react-redux";
import CartModal from "../cartTable/CartModal.jsx";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [open, setOpen] = useState(false);
  const cartItems = useSelector((state) => state.cart?.cartItems || []);
  console.log(cartItems);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <>
      <header className="main">
        <div className="mainhead">
          <div className="image">
            <Link to="/">
              <img src={logo} alt="Logo" onClick={() => setMenuOpen(false)} />
            </Link>
          </div>

          <div>
            <nav className={`navbar header-menu ${menuOpen ? "active" : ""}`}>
              <ul id="sections">
                <li>
                  <Link to="/" onClick={() => setMenuOpen(false)}>
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/courses" onClick={() => setMenuOpen(false)}>
                    All Course
                  </Link>
                </li>
                <li>
                  <Link to="/contactUs" onClick={() => setMenuOpen(false)}>
                    Contact us
                  </Link>
                </li>
                <li>
                  <Link to="/posts" onClick={() => setMenuOpen(false)}>
                    Posts
                  </Link>
                </li>
              </ul>

              <div className="navbarsearch">
                {/* <div className="icon">
                  <img src={icon} alt="User" />
                </div> */}

                <IconButton
                  onClick={() => setOpen(true)}
                  sx={{
                    padding: "6px",
                    "& .MuiBadge-badge": {
                      fontSize: 20,
                      minWidth: 16,
                      height: 16,
                    },
                  }}
                >
                  <Badge
                    badgeContent={cartItems.length}
                    sx={{
                      "& .MuiBadge-badge": {
                        backgroundColor: "#f99106", // your custom color
                        color: "white", // text color inside badge
                      },
                    }}
                  >
                    <ShoppingCartIcon sx={{ fontSize: 30, color: "black" }} />
                  </Badge>
                </IconButton>
                <div>
                  <Link to="/signIn" style={{ textDecoration: "none" }}>
                    <p
                      className="signinhere"
                      onClick={() => setMenuOpen(false)}
                    >
                      Sign In
                    </p>
                  </Link>
                </div>
                <div id="headerbtn">
                  <Link to="/signUp">
                    <button onClick={() => setMenuOpen(false)}>Sign Up</button>
                  </Link>
                </div>
              </div>
            </nav>
          </div>

          <div className="sign">
            {/* <div className="icon">
              <img src={icon} alt="User" />
            </div> */}

            <IconButton
              onClick={() => setOpen(true)}
              sx={{
                padding: "6px",
                "& .MuiBadge-badge": {
                  fontSize: 20,
                  minWidth: 16,
                  height: 16,
                },
              }}
            >
              <Badge badgeContent={cartItems.length}  
                    sx={{
                      "& .MuiBadge-badge": {
                        padding: "10px 5px",
                        backgroundColor: "#f99106", // your custom color
                        color: "white", // text color inside badge
                      },
                    }}>
                <ShoppingCartIcon sx={{ fontSize: 30, color: "black" }} />
              </Badge>
            </IconButton>
            <div>
              <p className="signinhere">Sign In</p>
            </div>
            <div id="headerbtn">
              <button>Sign Up</button>
            </div>
          </div>

          {/* Hamburger icon */}
          <div
            className="hamburger"
            onClick={toggleMenu}
            aria-label="Toggle menu"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && toggleMenu()}
          >
            <span className={`bar ${menuOpen ? "bar1" : ""}`}></span>
            <span className={`bar ${menuOpen ? "bar2" : ""}`}></span>
            <span className={`bar ${menuOpen ? "bar3" : ""}`}></span>
          </div>
        </div>
      </header>

      <Box>
        <CartModal open={open} setOpen={setOpen} />
      </Box>
    </>
  );
};

export default Header;

{
  /* <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    backgroundColor: "#6a1b9a",
                    borderRadius: "12px",
                    padding: { xs: "8px 12px", sm: "12px 20px" },
                    mb: 4,
                    boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
                  }}
                >
                  <IconButton onClick={() => setOpen(true)}>
                    <Badge badgeContent={cartItems.length} color="secondary">
                      <ShoppingCartIcon
                        fontSize="large"
                        sx={{ color: "white" }}
                      />
                    </Badge>
                  </IconButton>
                </Box> */
}
