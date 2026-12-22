import React, { useContext, useState } from "react";
import noteContext from "../context/notes/noteContext";

const AddNote = (props) => {
  const context = useContext(noteContext);
  const { addNote } = context;
  const [note, setNote] = useState({ title: "", description: "", tag: "General" });

  const handleClick = (e) => {
    e.preventDefault();
    addNote(note.title, note.description, note.tag);
    setNote({ title: "", description: "", tag: "General" });
    props.showAlert("Added successfully", "success");
  };

  const onChange = (e) => {
    setNote({ ...note, [e.target.name]: e.target.value });
  };

  const selectTag = (tag) => {
    setNote({ ...note, tag });
  };

  const tagsList = ["General", "Work", "Personal", "Urgent", "Ideas"];

  return (
    <div className="card glass-card p-4 mb-4">
      <h3 className="mb-4 fw-bold d-flex align-items-center">
        <i className="fa-solid fa-pen-nib text-primary me-2"></i>
        Create a New Note
      </h3>
      <form onSubmit={handleClick}>
        <div className="mb-3">
          <label htmlFor="title" className="form-label text-secondary fw-semibold">Title</label>
          <input
            type="text"
            className="form-control custom-input"
            id="title"
            name="title"
            value={note.title}
            placeholder="Give your note a catchy title..."
            onChange={onChange}
            minLength={5}
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="description" className="form-label text-secondary fw-semibold">Description</label>
          <textarea
            className="form-control custom-input"
            id="description"
            name="description"
            value={note.description}
            rows="3"
            placeholder="Write details of your note here..."
            onChange={onChange}
            minLength={5}
            required
          ></textarea>
        </div>
        <div className="mb-4">
          <label className="form-label text-secondary fw-semibold d-block">Select Category Tag</label>
          <div className="d-flex flex-wrap gap-2">
            {tagsList.map((tag) => (
              <button
                key={tag}
                type="button"
                className={`btn btn-sm rounded-pill px-3 py-1.5 border transition-all fw-semibold ${
                  note.tag.toLowerCase() === tag.toLowerCase()
                    ? "btn-premium text-white border-success"
                    : "btn-light text-success bg-white border-success border-opacity-25 hover-shadow"
                }`}
                onClick={() => selectTag(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
        <button
          disabled={note.title.length < 5 || note.description.length < 5}
          type="submit"
          className="btn btn-premium w-100 py-2.5 rounded-3 d-flex align-items-center justify-content-center gap-2"
        >
          <i className="fa-solid fa-plus"></i>
          Add Note
        </button>
      </form>
    </div>
  );
};

export default AddNote;
