import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import "../App.css"; // make sure App.css is imported

function VastuSection() {
  const cards = [
    {
      title: "Numerology Guidance",
      text: "Discover the hidden power of numbers and their impact on your personal and professional life.",
      img: "/img/img_sun.jpg",
    },
    {
      title: "Vastu Shastra",
      text: "Bring balance, peace, and prosperity to your spaces with ancient Vastu principles.",
      img: "/img/img_wheel.jpg",
    },
    {
      title: "Spiritual Harmony",
      text: "Align your surroundings with universal energies for better health, wealth, and happiness.",
      img: "/img/img_life.jpg",
    },
  ];

  return (
    <section className="py-5 vastu-section text-center">
      <Container>
        <h2 className="mb-3 section-title">Numerology & Vastu</h2>
        <p className="lead mb-5">
          Bringing harmony to your spaces with traditional Vastu Shastra and Numerology principles.
        </p>
        <Row>
          {cards.map((card, index) => (
            <Col md={4} className="mb-4" key={index}>
              <Card className="vastu-card h-100 shadow-lg">
                <div className="card-img-wrapper">
                  <Card.Img variant="top" src={card.img} />
                </div>
                <Card.Body>
                  <Card.Title>{card.title}</Card.Title>
                  <Card.Text>{card.text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default VastuSection;
