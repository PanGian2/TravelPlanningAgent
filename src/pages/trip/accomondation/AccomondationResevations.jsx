import { Button } from "react-bootstrap";
import { useEffect, useState } from "react";
import AccomondationModal from "./AccomondationModal";
import AccomondationInfoCard from "./AccomondationInfoCard";
import DraggableList from "../../../components/DraggableList";
import { useActionData } from "react-router-dom";
import {
  deleteAccomondation,
  updateAccomondation,
} from "../../../controller/accomondation";
import AccomondationEditCard from "./AccomondationEditCard";

export default function AccomondationReservations({ accInformation }) {
  const actionData = useActionData();
  const addedAccomondation =
    actionData?.name === "addAccomondation" ? actionData.data : null;

  const [showModal, setShowModal] = useState(false);
  const [accInfo, setAccInfo] = useState(accInformation || []);
  const [editMode, setEditMode] = useState({}); // Object to track which card is in edit mode

  const toggleEditMode = (flightId) => {
    setEditMode((prev) => ({ ...prev, [flightId]: !prev[flightId] }));
  };

  useEffect(() => {
    if (addedAccomondation) {
      setAccInfo((prev) => [...prev, addedAccomondation]);
    }
  }, [addedAccomondation]);

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const reorderedItems = Array.from(accInfo);
    const [movedItem] = reorderedItems.splice(result.source.index, 1);
    reorderedItems.splice(result.destination.index, 0, movedItem);

    setAccInfo(reorderedItems);
  };

  const handleRemoveAccomondation = async (accId) => {
    const { error } = await deleteAccomondation(accId);
    if (error) {
      console.log(error.error);
      return;
    }
    setAccInfo(accInfo.filter((accomondation) => accomondation.id !== accId));
    return { error: null };
  };

  const handleUpdateAccomondation = async (acc, id) => {
    const { error } = await updateAccomondation(acc, id);
    if (error) {
      return { error: error };
    }
    setAccInfo((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...acc } : item))
    );
    return { error: null };
  };

  const getAccCardProps = (item) => ({
    toggleEditMode: () => toggleEditMode(item.id),
    onRemoveItem: handleRemoveAccomondation,
    onUpdateItem: handleUpdateAccomondation,
  });

  return (
    <section id="accReservation">
      <AccomondationModal
        show={showModal}
        handleClose={() => setShowModal(false)}
      />
      {accInfo && accInfo.length > 0 && (
        <DraggableList
          items={accInfo}
          onDragEnd={handleDragEnd}
          CardComponent={({ item, index }) =>
            editMode[item.id] ? (
              <AccomondationEditCard
                item={item}
                index={index}
                {...getAccCardProps(item)}
              />
            ) : (
              <AccomondationInfoCard
                item={item}
                index={index}
                {...getAccCardProps(item)}
              />
            )
          }
        />
      )}
      <Button
        variant="outline-dark"
        size="sm"
        onClick={() => setShowModal(true)}
      >
        Add Accomondation Reservation
      </Button>
    </section>
  );
}
