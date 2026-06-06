import { useEffect, useState } from "react";
import { Form, Button, Container } from "react-bootstrap";
import {
  Link,
  redirect,
  useActionData,
  useParams,
  useSubmit,
} from "react-router-dom";
import CustomAlert from "../components/CustomAlert";
import { createPreference } from "../controller/preferences";

export const travelQuizAction = async ({ request, params }) => {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  let errors = {};
  for (const field in data) {
    if (field === "special_requirements") continue;
    if (data[field].length === 0) {
      errors.general = "Please answer all questions";
      break;
    }
  }
  if (errors.general) {
    return errors;
  }
  data.activities = data.activities.split(",").map((item) => item.trim());
  data.avoid = data.avoid.split(",").map((item) => item.trim());
  data.destinations = data.destinations.split(",").map((item) => item.trim());
  data.special_requirements = data.special_requirements
    .split(",")
    .map((item) => item.trim());

  data.trip_id = parseInt(params.tripId);

  const results = await createPreference(data);
  if (results.error) {
    console.log(results.error);

    throw new Response(results.error);
  }
  return redirect("/trips/" + params.tripId);
};

export default function QuizForm() {
  const { tripId } = useParams();
  const submit = useSubmit();
  const errors = useActionData();
  const [formData, setFormData] = useState({
    destinations: [],
    experiences: "",
    pace: "",
    activities: [],
    physical_activity: "",
    travellers: "",
    special_requirements: [],
    budget: "",
    primary_goal: "",
    avoid: [],
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [errors?.general]);

  const handleChange = (field, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const handleMultiSelectChange = (field, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [field]: prevData[field].includes(value)
        ? prevData[field].filter((item) => item !== value)
        : [...prevData[field], value],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    submit(formData, {
      method: "post",
    });
  };

  return (
    <Container>
      <h1>Traveler Profile Questionnaire</h1>
      {errors?.general && (
        <CustomAlert color="warning" message={errors?.general} />
      )}
      <Button className="px-3 py-1">
        <Link
          to={"/trips/" + tripId}
          className="text-decoration-none  text-light"
        >
          Skip
        </Link>
      </Button>
      <Form onSubmit={handleSubmit}>
        <h2 className="fs-4 mt-3">1. Personal Travel Style</h2>
        <Form.Group className="my-2 fs-6">
          <Form.Label className="fw-bold">
            Which destinations do you prefer?
          </Form.Label>
          <br />
          <Form.Check
            inline
            type="checkbox"
            id="destinations-1"
            label="Beach & Coastal"
            onChange={() =>
              handleMultiSelectChange("destinations", "Beach & Coastal")
            }
          />
          <Form.Check
            inline
            type="checkbox"
            label="Mountains & Nature"
            id="destinations-2"
            onChange={() =>
              handleMultiSelectChange("destinations", "Mountains & Nature")
            }
          />
          <Form.Check
            inline
            type="checkbox"
            label="Bustling Cities"
            id="destinations-3"
            onChange={() =>
              handleMultiSelectChange("destinations", "Bustling Cities")
            }
          />
          <Form.Check
            inline
            type="checkbox"
            label="Quiet Countryside"
            id="destinations-4"
            onChange={() =>
              handleMultiSelectChange("destinations", "Quiet Countryside")
            }
          />
        </Form.Group>
        <Form.Group className="my-2 fs-6">
          <Form.Label className="fw-bold">
            Which experiences excite you the most?
          </Form.Label>
          <br />
          <Form.Check
            type="radio"
            name="experiences"
            label="Popular tourist attractions"
            id="experiences-1"
            onChange={() =>
              handleChange("experiences", "Popular tourist attractions")
            }
          />
          <Form.Check
            type="radio"
            name="experiences"
            label="Hidden gems & off-the-beaten-path"
            id="experiences-2"
            onChange={() =>
              handleChange("experiences", "Hidden gems & off-the-beaten-path")
            }
          />
          <Form.Check
            type="radio"
            name="experiences"
            label="A mix of both"
            id="experiences-3"
            onChange={() => handleChange("experiences", "A mix of both")}
          />
        </Form.Group>
        <h2 className="fs-4">2. Pace and Activity Level</h2>
        <Form.Group className="my-2 fs-6">
          <Form.Label className="fw-bold">
            What is your ideal travel pace?
          </Form.Label>
          <Form.Check
            type="radio"
            label="Fast-paced (many activities per day)"
            name="pace"
            id="pace-1"
            onChange={() => handleChange("pace", "Fast-paced")}
          />
          <Form.Check
            type="radio"
            label="Balanced (mix of activities and downtime)"
            name="pace"
            id="pace-2"
            onChange={() => handleChange("pace", "Balanced")}
          />
          <Form.Check
            type="radio"
            label="Relaxed (ample time for rest and leisure)"
            name="pace"
            id="pace-3"
            onChange={() => handleChange("pace", "Relaxed")}
          />
        </Form.Group>
        <Form.Group className="my-2 fs-6">
          <Form.Label className="fw-bold">
            What types of activities do you enjoy?
          </Form.Label>
          <Form.Check
            type="checkbox"
            label="Adventure & outdoor sports"
            id="activities-1"
            onChange={() =>
              handleMultiSelectChange(
                "activities",
                "Adventure & outdoor sports"
              )
            }
          />
          <Form.Check
            type="checkbox"
            label="Cultural & historical experiences"
            id="activities-2"
            onChange={() =>
              handleMultiSelectChange(
                "activities",
                "Cultural & historical experiences"
              )
            }
          />
          <Form.Check
            type="checkbox"
            label="Sightseeing & landmarks"
            id="activities-3"
            onChange={() =>
              handleMultiSelectChange("activities", "Sightseeing & landmarks")
            }
          />
          <Form.Check
            type="checkbox"
            label="Culinary & food tours"
            id="activities-4"
            onChange={() =>
              handleMultiSelectChange("activities", "Culinary & food tours")
            }
          />
          <Form.Check
            type="checkbox"
            label="Relaxation & spa visits"
            id="activities-5"
            onChange={() =>
              handleMultiSelectChange("activities", "Relaxation & spa visits")
            }
          />
          <Form.Check
            type="checkbox"
            label="Art & museum visits"
            id="activities-6"
            onChange={() =>
              handleMultiSelectChange("activities", "Art & museum visits")
            }
          />
        </Form.Group>
        <Form.Group className="my-2 fs-6">
          <Form.Label className="fw-bold">Physical activity level</Form.Label>
          <Form.Check
            type="radio"
            name="physical_activity"
            id="physical_activity-1"
            label="Active (hiking, walking tours)"
            onChange={() => handleChange("physical_activity", "Active")}
          />
          <Form.Check
            type="radio"
            name="physical_activity"
            id="physical_activity-2"
            label="Moderate (some walking, light activities)"
            onChange={() => handleChange("physical_activity", "Moderate")}
          />
          <Form.Check
            type="radio"
            label="Low (minimal walking or exertion)"
            name="physical_activity"
            id="physical_activity-3"
            onChange={() => handleChange("physical_activity", "Low")}
          />
        </Form.Group>
        <h2 className="fs-4">3. Travel Companions</h2>
        <Form.Group className="my-2 fs-6">
          <Form.Label className="fw-bold">
            Who will be joining you on this trip?
          </Form.Label>
          <Form.Check
            type="radio"
            name="travellers"
            id="travellers-1"
            label="Solo traveler"
            onChange={() => handleChange("travellers", "Solo Traveller")}
          />
          <Form.Check
            type="radio"
            name="travellers"
            id="travellers-2"
            label="Family (including kids)"
            onChange={() => handleChange("travellers", "Family")}
          />
          <Form.Check
            type="radio"
            label="Friends"
            name="travellers"
            id="travellers-3"
            onChange={() => handleChange("travellers", "Friends")}
          />
          <Form.Check
            type="radio"
            label="Romantic partner"
            name="travellers"
            id="travellers-4"
            onChange={() => handleChange("travellers", "Romantic Partner")}
          />
        </Form.Group>
        <Form.Group className="my-2 fs-6">
          <Form.Label className="fw-bold">
            Are there any special requirements for your companions?
          </Form.Label>
          <Form.Check
            type="checkbox"
            label="Accessible activities"
            id="special_requirements-1"
            onChange={() =>
              handleMultiSelectChange(
                "special_requirements",
                "Accessible activities"
              )
            }
          />
          <Form.Check
            type="checkbox"
            label=" Child-friendly activities"
            id="special_requirements-2"
            onChange={() =>
              handleMultiSelectChange(
                "special_requirements",
                " Child-friendly activities"
              )
            }
          />
          <Form.Check
            type="checkbox"
            label="Pet-friendly options"
            id="special_requirements-3"
            onChange={() =>
              handleMultiSelectChange(
                "special_requirements",
                "Pet-friendly options"
              )
            }
          />
        </Form.Group>
        <h2 className="fs-4">4. Budget</h2>
        <Form.Group className="my-2 fs-6">
          <Form.Label className="fw-bold">
            What is your general budget per day?
          </Form.Label>
          <Form.Check
            type="radio"
            label="Cheap"
            name="budget"
            id="budget-1"
            onChange={() => handleChange("budget", "Cheap")}
          />
          <Form.Check
            type="radio"
            label="Mid-Range"
            name="budget"
            id="budget-2"
            onChange={() => handleChange("budget", "Mid-Range")}
          />
          <Form.Check
            type="radio"
            label="Luxury"
            name="budget"
            id="budget-3"
            onChange={() => handleChange("budget", "Luxury")}
          />
        </Form.Group>
        <h2 className="fs-4">5. Additional Preferences</h2>
        <Form.Group className="my-2 fs-6">
          <Form.Label className="fw-bold">
            What is your primary travel goal?
          </Form.Label>
          <Form.Check
            type="radio"
            label="Adventure & thrill-seeking"
            name="primary_goal"
            id="primary_goal-1"
            onChange={() =>
              handleChange("primary_goal", "Adventure & thrill-seeking")
            }
          />
          <Form.Check
            type="radio"
            label="Relaxation & unwinding"
            name="primary_goal"
            id="primary_goal-2"
            onChange={() =>
              handleChange("primary_goal", "Relaxation & unwinding")
            }
          />
          <Form.Check
            type="radio"
            label="Cultural immersion"
            name="primary_goal"
            id="primary_goal-3"
            onChange={() => handleChange("primary_goal", "Cultural immersion")}
          />
          <Form.Check
            type="radio"
            label="Personal growth & discovery"
            name="primary_goal"
            id="primary_goal-4"
            onChange={() =>
              handleChange("primary_goal", "Personal growth & discovery")
            }
          />
        </Form.Group>
        <Form.Group className="my-2 fs-6">
          <Form.Label className="fw-bold">
            Are there any travel aspects you'd prefer to avoid?
          </Form.Label>
          <Form.Check
            type="checkbox"
            label="Crowded tourist spots"
            id="avoid-1"
            onChange={() => handleChange("avoid", "Crowded tourist spots")}
          />
          <Form.Check
            type="checkbox"
            label="Extensive walking or hiking"
            id="avoid-2"
            onChange={() =>
              handleChange("avoid", "Extensive walking or hiking")
            }
          />
          <Form.Check
            type="checkbox"
            label="Early morning activities"
            id="avoid-3"
            onChange={() => handleChange("avoid", "Early morning activities")}
          />
          <Form.Check
            type="checkbox"
            label=" Lots of free time"
            id="avoid-4"
            onChange={() => handleChange("avoid", "Lots of free time")}
          />
        </Form.Group>
        <div className="mt-3">
          <Button variant="success" type="submit" className="px-3 py-1">
            Save
          </Button>
          <Button variant="dark" className="ms-4 px-3 py-1">
            <Link
              to={`/trips/${tripId}`}
              className="text-light text-decoration-none"
            >
              Back
            </Link>
          </Button>
        </div>
      </Form>
    </Container>
  );
}
