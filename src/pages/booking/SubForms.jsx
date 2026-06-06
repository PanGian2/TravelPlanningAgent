import { useEffect, useState } from "react";
import { Col, Form, Row } from "react-bootstrap";
import { DateRangePicker } from "rsuite";
import { toDefaultFormat } from "../../utils/formatDate";

export const SpecificDateForm = () => {
  const [selectedDates, setSelectedDates] = useState([]);
  const [departDate, setDepartDate] = useState();
  const [returnDate, setReturnDate] = useState();

  const { beforeToday } = DateRangePicker;

  const handleDateChange = (dates) => {
    setSelectedDates(dates);
    setDepartDate(dates[0]);
    setReturnDate(dates[1]);
  };

  return (
    <Row className="mt-4 mx-0 py-3 dateOption">
      <DateRangePicker
        placeholder="Select Date Range"
        onChange={handleDateChange}
        value={selectedDates}
        format="dd/MM/yyyy"
        shouldDisableDate={beforeToday()}
        ranges={[]}
      />
      <input
        type="hidden"
        name="departDate"
        value={toDefaultFormat(departDate)}
      />
      <input
        type="hidden"
        name="returnDate"
        value={toDefaultFormat(returnDate)}
      />
    </Row>
  );
};

export const FlexibleDateForm = () => {
  const currentMonth = new Date().toISOString().split("T")[0].slice(0, 7);

  return (
    <Row className="mt-4 mx-0 py-3 dateOption">
      <Form.Group as={Col}>
        <Form.Label htmlFor="departMonth">Depart Month</Form.Label>
        <Form.Control
          type="month"
          name="departMonth"
          min={currentMonth}
          required
        />
      </Form.Group>
    </Row>
  );
};

export const NumberOfPeopleForm = ({ numPeople }) => {
  const [numAdults, setNumAdults] = useState(
    numPeople === 3 ? numPeople - 1 : numPeople
  );
  const [numChildren, setNumChildren] = useState(numPeople === 3 ? 1 : 0);
  const [numInfants, setNumInfants] = useState(0);

  // Update the fields when numPeople changes
  useEffect(() => {
    setNumAdults(numPeople === 3 ? numPeople - 1 : numPeople);
    setNumChildren(numPeople === 3 ? 1 : 0);
    setNumInfants(0);
  }, [numPeople]);

  return (
    <Row className="mt-4 g-0 px-4 py-3 peopleOption">
      <Col md={4} className="">
        <Form.Label>Adults</Form.Label>
        <Form.Control
          type="number"
          name="numAdults"
          min={1}
          value={numAdults}
          onChange={(e) => setNumAdults(parseInt(e.target.value))}
          required
        />
      </Col>
      <Col md={4}>
        <Form.Label>Children (2-12 years) </Form.Label>
        <Form.Control
          type="number"
          name="numChildren"
          value={numChildren}
          min={0}
          max={10}
          onChange={(e) => setNumChildren(parseInt(e.target.value))}
        />
      </Col>
      <Col md={4}>
        <Form.Label>Infants (0-2 years)</Form.Label>
        <Form.Control
          type="number"
          name="numInfants"
          min={0}
          max={10}
          value={numInfants}
          onChange={(e) => setNumInfants(parseInt(e.target.value))}
        />
      </Col>
    </Row>
  );
};
