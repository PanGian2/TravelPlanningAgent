import { DragDropContext, Droppable } from "@hello-pangea/dnd";
import DraggableCard from "./DraggableCard";
import { useState } from "react";

// Sample list component with draggable cards
const DraggableList = ({
  items,
  CardComponent,
  onDragEnd,
  getAdditionalProps = () => ({}),
}) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = () => setIsDragging(true);
  const handleDragEnd = (result) => {
    setIsDragging(false);
    onDragEnd(result);
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd} onDragStart={handleDragStart}>
      <Droppable droppableId="droppable-list">
        {(provided, snapshot) => (
          <div
            {...provided.droppableProps}
            ref={provided.innerRef}
            className={`droppable-area ${
              snapshot.isDraggingOver ? "dragging-over" : ""
            }`}
          >
            {items.map((item, index) => {
              const additionalProps = getAdditionalProps(item, index);
              return (
                <DraggableCard
                  key={item.id || item.itinerary_id}
                  item={item}
                  index={index}
                  CardComponent={CardComponent}
                  isDragging={isDragging}
                  {...additionalProps}
                />
              );
            })}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
};

export default DraggableList;
