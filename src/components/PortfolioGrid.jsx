import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

function PortfolioGrid() {
  const projects = [
    { title: "Modern Kitchen", img: "/img/kitchen_1.jpg" },
    { title: "Corporate Office", img: "/img/inter_2.jpg" },
    { title: "Minimal Living Room", img: "/img/kitchen_3.jpg" },
    { title: "Classic Bedroom", img: "/img/kitchen_5.jpg" },
  ];

  return (
    <section id="portfolio" className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-5">Portfolio</h2>
        <Row>
          {projects.map((p, i) => (
            <Col md={3} key={i} className="mb-4">
              <Card className="custom-card portfolio-card shadow-lg">
                <Card.Img variant="top" src={p.img} />
                <Card.Body>
                  <Card.Title>{p.title}</Card.Title>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default PortfolioGrid;
