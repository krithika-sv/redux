import React from 'react'
import { Container, Row, Col } from "react-bootstrap";
import {
  FaTwitter,
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaGithub,
  FaPhone,
} from "react-icons/fa";
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className='bg-success' style={{ color: "white", padding: "40px 0" }}>
      <Container>
        <Row>
          {/* DailyMart Section */}
          <Col md={3}>
            <h5>🚚 DailyMart</h5>
            <p>
              Designed and built with all the love in the world by the Luminar team with the help of our contributors.
              <br />
              Code licensed Luminar, docs CC BY 3.0
              <br />
              Currently v5.3.2.
            </p>
          </Col>

          {/* Quick Links */}
          <Col md={3}>
            <h5>Quick Links</h5>
            <ul style={{ listStyle: "none", paddingLeft: 0 }}>
              <li><Link to={"/"} style={{ textDecoration: "none", color: "white" }}>Home Page</Link></li>
              <li><Link to={"/wishList"} style={{ textDecoration: "none", color: "white" }}>Wishlist Page</Link></li>
              <li><Link to={"/cart"} style={{ textDecoration: "none", color: "white" }}>Cart Page</Link></li>


            </ul>
          </Col>

          {/* Guides */}
          <Col md={3}>
            <h5>Guides</h5>
            <ul style={{ listStyle: "none", paddingLeft: 0 }}>
              <li>React</li>
              <li>React Bootstrap</li>
              <li>React Router</li>
            </ul>
          </Col>

          {/* Contact Us */}
          <Col md={3}>
            <h5>Contact Us</h5>
            <p>Email: Enter your email here →</p>
            <div style={{ display: "flex", gap: "10px", fontSize: "1.2rem" }}>
              <FaTwitter />
              <FaInstagram />
              <FaFacebook />
              <FaLinkedin />
              <FaGithub />
              <FaPhone />
            </div>
          </Col>
        </Row>

        <hr style={{ borderColor: "rgba(255,255,255,0.3)" }} />

        <Row>
          <Col className="text-center">
            <p>
              Daily Mart. © 2025. All rights reserved.{" "}
              <span style={{ color: "#ddd" }}>
                Privacy Policy | Terms & Conditions | Support
              </span>
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer