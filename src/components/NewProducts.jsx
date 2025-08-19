import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

function NewProducts() {
  const products = [
    {
      title: "Luxury Interior",
      img: "/img/living_1.jpg",
    },
    {
      title: "Modern Living Room",
      img: "/img/living_2.jpg",
    },
    {
      title: "Luxury Exterior Design",
      img: "/img/steps_2.jpg",
    },
  ];

  return (
    <section className="py-5">
      <Container>
        <h2 className="text-center mb-5">Our Latest Projects</h2>
        <Row>
          {products.map((p, i) => (
            <Col md={4} key={i} className="mb-4">
              <Card className="custom-card small-card shadow-lg">
                <Card.Img variant="top" src={p.img} />
                <Card.Body>
                  <Card.Title>{p.title}</Card.Title>
                  <Card.Text>Designed with excellence and precision.</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default NewProducts;
