import { Col } from "react-bootstrap";

export default function InputCard({
  item,
  formData,
  handleInputChange,
  formKey,
}) {
  return (
    <Col md={6} onClick={() => handleInputChange(formKey, item[formKey])}>
      <div
        className="rounded p-3 travelOptions-div"
        style={
          formData?.[formKey] === item[formKey]
            ? {
                boxShadow: "5px 7px 5px #aaaaaa",
                border: "1.5px solid black",
              }
            : {}
        }
      >
        <span className="fs-3">{item.icon}</span>
        <h3 className="fs-4 fw-bold">{item.title}</h3>
        <h4 className="fs-6 fw-light lh-base">{item.description}</h4>
      </div>
      <input
        type="radio"
        value={item[formKey]}
        name={formKey}
        hidden={true}
        readOnly={true}
        checked={formData?.[formKey] === item[formKey]}
      />
    </Col>
  );
}
