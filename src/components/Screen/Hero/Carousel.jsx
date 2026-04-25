import React from "react";
import { Carousel, Button } from "react-bootstrap";
import "./CarouselStyle.css"; // কাস্টম সিএসএস ফাইল

// ডেটা আলাদা রাখলে কোড অর্গানাইজড থাকে
const carouselData = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2070",
    title: "Explore the Wilderness",
    description:
      "Experience the beauty of nature like never before with our guided tours.",
    buttonText: "Get Started",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=2074",
    title: "Mountain Adventures",
    description:
      "Discover hidden trails and breathtaking views high in the mountains.",
    buttonText: "Learn More",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2071",
    title: "Deep Forest Retreat",
    description:
      "Find peace and tranquility in the heart of the ancient forest.",
    buttonText: "Book Now",
  },
];

function CarouselComponents() {
  return (
    <Carousel
      fade
      interval={5000}
      indicators={true}
      className="custom-carousel">
      {carouselData.map((item) => (
        <Carousel.Item key={item.id}>
          <div className="carousel-image-wrapper">
            <img
              className="d-block w-100 carousel-img"
              src={item.image}
              alt={item.title}
            />
            <div className="overlay"></div>{" "}
            {/* ইমেজ এর উপর হালকা অন্ধকার শেড */}
          </div>

          <Carousel.Caption className="custom-caption">
            <h1 className="display-4 fw-bold animate__animated animate__fadeInDown">
              {item.title}
            </h1>
            <p className="lead animate__animated animate__fadeInUp">
              {item.description}
            </p>
            <Button
              variant="primary"
              size="lg"
              className="mt-3 shadow-lg rounded-pill px-4">
              {item.buttonText}
            </Button>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default CarouselComponents;
