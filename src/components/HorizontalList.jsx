import { Col, Image, Row } from "react-bootstrap";
import "../styles/HorizontalList.css";
import { useState } from "react";

const HorizontalList = ({ items, onAddActivity }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerPage = 3; // Number of items to show at once

  const handleNext = () => {
    if (currentIndex + itemsPerPage < items.length) {
      setCurrentIndex(currentIndex + itemsPerPage);
    }
  };

  const handlePrev = () => {
    if (currentIndex - itemsPerPage >= 0) {
      setCurrentIndex(currentIndex - itemsPerPage);
    }
  };

  const handleAddActivity = async (index) => {
    onAddActivity(items[index]);
  };

  return (
    <div className="horizontal-list-container">
      {currentIndex !== 0 && (
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="arrow"
          aria-label="Previous"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="currentColor"
            className="bi bi-caret-left"
            viewBox="0 0 16 16"
          >
            <path d="M10 12.796V3.204L4.519 8zm-.659.753-5.48-4.796a1 1 0 0 1 0-1.506l5.48-4.796A1 1 0 0 1 11 3.204v9.592a1 1 0 0 1-1.659.753" />
          </svg>
        </button>
      )}
      <div className="list-wrapper">
        <div
          className="items-container"
          style={{
            transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)`,
          }}
        >
          {items.map((item, index) => (
            <Row
              key={index}
              className="list-item border rounded ms-1 me-2 gx-2"
            >
              <Col sm={4} className="px-0">
                <Image
                  src={item.img}
                  alt={item.name}
                  className="list-item-img"
                  rounded
                />
              </Col>
              <Col sm={6} className="text-start align-self-center">
                <p className="fs-6 ms-2">{item.name}</p>
              </Col>
              <Col sm={2} className="text-center align-self-center">
                <button
                  className="addActivity"
                  onClick={() => handleAddActivity(index)}
                  aria-label="Add Activity"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    className="bi bi-plus-circle"
                    viewBox="0 0 16 16"
                  >
                    <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
                    <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4" />
                  </svg>
                </button>
              </Col>
            </Row>
          ))}
        </div>
      </div>
      {currentIndex + itemsPerPage <= items.length && (
        <button onClick={handleNext} className="arrow" aria-label="Next">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="currentColor"
            className="bi bi-caret-right"
            viewBox="0 0 16 16"
          >
            <path d="M6 12.796V3.204L11.481 8zm.659.753 5.48-4.796a1 1 0 0 0 0-1.506L6.66 2.451C6.011 1.885 5 2.345 5 3.204v9.592a1 1 0 0 0 1.659.753" />
          </svg>
        </button>
      )}
    </div>
  );
};

export default HorizontalList;
