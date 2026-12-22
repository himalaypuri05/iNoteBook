import React, { useContext } from "react";
import noteContext from "../context/notes/noteContext";

const Noteitem = (props) => {
  const context = useContext(noteContext);
  const { deleteNote } = context;
  const { note, updateNote } = props;

  // Function to map tags to their respective CSS class
  const getTagClass = (tag) => {
    switch (tag?.toLowerCase()) {
      case "work":
        return "tag-work";
      case "personal":
        return "tag-personal";
      case "urgent":
        return "tag-urgent";
      case "ideas":
        return "tag-ideas";
      default:
        return "tag-default";
    }
  };

  return (
    <div className="col-md-4 col-sm-6 mb-4">
      <div className="card glass-card h-100 d-flex flex-column justify-content-between p-3">
        <div>
          <div className="d-flex justify-content-between align-items-start mb-2">
            <span className={`tag-badge ${getTagClass(note.tag)}`}>
              {note.tag || "General"}
            </span>
            <div className="d-flex gap-2">
              <button
                className="btn btn-sm btn-link p-1 text-secondary hover-text-primary border-0"
                onClick={() => updateNote(note)}
                title="Edit Note"
              >
                <i className="fa-solid fa-pen-to-square fs-6"></i>
              </button>
              <button
                className="btn btn-sm btn-link p-1 text-secondary hover-text-danger border-0"
                onClick={() => {
                  deleteNote(note._id);
                  props.showAlert("Deleted successfully", "success");
                }}
                title="Delete Note"
              >
                <i className="fa-regular fa-trash-can fs-6 text-danger"></i>
              </button>
            </div>
          </div>
          <h5 className="card-title fw-bold mt-2">{note.title}</h5>
          <p className="card-text text-secondary mt-2" style={{ whiteSpace: "pre-line" }}>
            {note.description}
          </p>
        </div>
        <div className="mt-3 pt-2 border-top border-secondary border-opacity-10 d-flex justify-content-between align-items-center">
          <small className="text-secondary opacity-50" style={{ fontSize: "0.75rem" }}>
            {new Date(note.date).toLocaleDateString(undefined, {
              month: "short",
              day: "numeric",
              year: "numeric"
            })}
          </small>
        </div>
      </div>
    </div>
  );
};

export default Noteitem;
