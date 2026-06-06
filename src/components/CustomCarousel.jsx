import { Image } from "react-bootstrap";
import Carousel from "react-bootstrap/Carousel";
import "../styles/CustomCarousel.css";

export default function CustomCarousel({ imgs, labels }) {
  return (
    <Carousel interval={null}>
      {imgs.map((img, i) => {
        return (
          <Carousel.Item key={i} className="carousel-item-custom">
            <Image src={img} rounded className="carousel-img" />
            <Carousel.Caption>
              {labels && <h3>{labels[i]}</h3>}
            </Carousel.Caption>
          </Carousel.Item>
        );
      })}
    </Carousel>
  );
}
