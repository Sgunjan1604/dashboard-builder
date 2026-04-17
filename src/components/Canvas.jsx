import { Rnd } from "react-rnd";
import ElementRenderer from "./ElementRenderer";

function Canvas({ elements, setElements, selectedId, setSelectedId }) {
  const updateElement = (id, newProps) => {
    if (newProps.delete) {
      setElements((prev) => prev.filter((el) => el.id !== id));
      return;
    }

    setElements((prev) =>
      prev.map((el) => (el.id === id ? { ...el, ...newProps } : el))
    );
  };

  return (
    <div className="canvas">
      {elements.map((el) => (
        <Rnd
          key={el.id}
          size={{ width: el.width, height: el.height }}
          position={{ x: el.x, y: el.y }}
          onClick={() => setSelectedId(el.id)}
          onDragStop={(e, d) =>
            updateElement(el.id, { x: d.x, y: d.y })
          }
          onResizeStop={(e, dir, ref, delta, position) =>
            updateElement(el.id, {
              width: ref.offsetWidth,
              height: ref.offsetHeight,
              ...position
            })
          }
        >
          <ElementRenderer
            el={el}
            updateElement={updateElement}
            isSelected={el.id === selectedId}
          />
        </Rnd>
      ))}
    </div>
  );
}

export default Canvas;