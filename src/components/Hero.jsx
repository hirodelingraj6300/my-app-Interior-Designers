import React from "react";
import { Container, Button } from "react-bootstrap";

function Hero() {
  return (
    <section id="home" className="hero d-flex align-items-center text-center text-light">
      <Container>
        <h1 className="display-3 fw-bold">Transforming Spaces, Building Dreams</h1>
        <p className="lead mt-3">Interior & Construction Design for Modern Living</p>
        <Button variant="light" size="lg" className="mt-4">
          Get Started
        </Button>
      </Container>
    </section>
  );
}

export default Hero;
