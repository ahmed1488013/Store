import { Container, Nav, Navbar } from "react-bootstrap";
import logo from "../assets/logo.png";
import my from "../assets/my.jpg";
import "./navbar.css";
import { Link } from "react-router-dom";
import { Zoom } from "react-awesome-reveal";

// eslint-disable-next-line react/prop-types
const NavBar = ({ count }) => {
  return (
    <Navbar expand="lg" className="bg-body-tertiary navbar">
      <Container>
        <Navbar.Brand>
          <Link to={"/"}>
            <img src={logo} alt="" className="logo" />
          </Link>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Zoom>
            <Nav className="me-auto my-2 my-lg-0 links" navbarScroll>
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#about">about</Nav.Link>
              <Nav.Link href="#product">products</Nav.Link>
              <Nav.Link href="#contact">contact us</Nav.Link>
              <div className="my-car">
                <Link to={"/shop"}>
                  <i className="fa-solid fa-cart-shopping"></i>
                  <span>{count}</span>
                </Link>
              </div>
            </Nav>
          </Zoom>
          <a href="https://boisterous-tarsier-fb02f0.netlify.app/">
            <img src={my} alt="" className="my-img" />
          </a>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;
