import Accordion from "react-bootstrap/Accordion";
import "../styles/CustomAccordion.css";
import { useAccordionButton } from "react-bootstrap";
import { useState } from "react";

function CustomToggle({ children, eventKey }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const handleOnClick = useAccordionButton(eventKey, () => {
    setIsCollapsed(!isCollapsed);
  });
  // d-inline-flex align-items-center
  return (
    <div
      type="button"
      onClick={handleOnClick}
      className="accordion-header mb-3 d-flex align-items-center w-100"
    >
      <span
        className={`collapse-arrow ${isCollapsed ? "collapsed" : ""} pe-2 pb-1`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          fill="currentColor"
          className="bi bi-caret-down"
          viewBox="0 0 16 16"
        >
          <path d="M3.204 5h9.592L8 10.481zm-.753.659 4.796 5.48a1 1 0 0 0 1.506 0l4.796-5.48c.566-.647.106-1.659-.753-1.659H3.204a1 1 0 0 0-.753 1.659" />
        </svg>
      </span>
      <span className="fs-2 fw-bold" style={{ width: "100%" }}>
        {children}
      </span>
    </div>
  );
}

export default function CustomAccordion({ items }) {
  return (
    <Accordion defaultActiveKey={["0", "1", "2", "3", "4"]} alwaysOpen>
      {items.map((item, index) => (
        <Accordion.Item
          eventKey={index.toString()}
          key={index}
          className="my-5"
        >
          <CustomToggle eventKey={index.toString()}>{item.title}</CustomToggle>
          <Accordion.Body>{item.content}</Accordion.Body>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}
