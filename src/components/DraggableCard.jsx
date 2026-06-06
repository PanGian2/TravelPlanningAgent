import { Draggable } from "@hello-pangea/dnd";

export default function DraggableCard({
  item,
  index,
  CardComponent,
  isDragging,
  ...props
}) {
  return (
    <Draggable
      draggableId={(item.id || item.itinerary_id).toString()}
      index={index}
    >
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`draggable-card ${snapshot.isDragging ? "dragging" : ""}`}
        >
          <CardComponent item={item} isDragging={isDragging} {...props} />
        </div>
      )}
    </Draggable>
  );
}
