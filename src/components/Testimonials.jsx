import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";


function Testimonials() {
  const reviews = [
    {
      name: "Anjali",
      title: "A Transformative Experience",
      text: "Working with Design Harmony was truly transformative. They understood my vision and created a space that perfectly reflects my personality and aspirations.",
      img: "/img/steps_1.jpg",
    },
    {
      name: "Rahul",
      title: "Harmonious and Productive",
      text: "The design team created a workspace that is not only beautiful but also incredibly functional and conducive to productivity. The integration of Vastu principles has made a noticeable difference.",
      img: "/img/bath_1.jpg",
    },
    {
      name: "Sneha",
      title: "A Sanctuary of Peace",
      text: "My home is now a sanctuary of peace and tranquility. The numerology-informed design has brought a sense of balance and harmony that I never thought possible.",
      img: "/img/bath_2.jpg",
    }
  ];

  return (
    <section id="testimonials" className="py-5">
      <Container>
        <h2 className="text-center mb-5">Testimonials</h2>
        <Row>
          {reviews.map((r, i) => (
            <Col md={4} key={i} className="mb-4">
              <Card className="testimonial-card shadow-lg">
                <div className="testimonial-img-wrapper">
                  <img src={r.img} alt={r.name} className="testimonial-img" />
                </div>
                <Card.Body>
                  <Card.Title className="testimonial-title">{r.title}</Card.Title>
                  <Card.Text className="testimonial-text">{r.text}</Card.Text>
                  <p className="testimonial-author">- {r.name}</p>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Testimonials;
