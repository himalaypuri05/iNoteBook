import React, { useContext, useEffect, useRef, useState } from "react";
import noteContext from "../context/notes/noteContext";
import Noteitem from "./Noteitem";
import AddNote from "./AddNote";
import { useNavigate } from "react-router-dom";

const Notes = (props) => {
  const context = useContext(noteContext);
  const navigate = useNavigate();
  const { notes, getNotes, editNote } = context;

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [filterTag, setFilterTag] = useState("all");

  useEffect(() => {
    if (localStorage.getItem("token")) {
      getNotes();
    } else {
      navigate("/login");
    }
    // eslint-disable-next-line
  }, []);

  const ref = useRef(null);
  const refClose = useRef(null);
  const [note, setNote] = useState({ id: "", etitle: "", edescription: "", etag: "" });

  const updateNote = (currentNote) => {
    ref.current.click();
    setNote({
      id: currentNote._id,
      etitle: currentNote.title,
      edescription: currentNote.description,
      etag: currentNote.tag
    });
  };

  const handleClick = (e) => {
    editNote(note.id, note.etitle, note.edescription, note.etag);
    props.showAlert("Updated successfully", "success");
    refClose.current.click();
  };

  const onChange = (e) => {
    setNote({ ...note, [e.target.name]: e.target.value });
  };

  // Search, Filter and Sort Logic
  const filteredAndSortedNotes = notes
    .filter((n) => {
      const matchSearch =
        n.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        n.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (n.tag && n.tag.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchTag = filterTag === "all" || (n.tag && n.tag.toLowerCase() === filterTag.toLowerCase());

      return matchSearch && matchTag;
    })
    .sort((a, b) => {
      if (sortBy === "newest") {
        return new Date(b.date) - new Date(a.date);
      } else if (sortBy === "oldest") {
        return new Date(a.date) - new Date(b.date);
      } else if (sortBy === "alphabetical") {
        return a.title.localeCompare(b.title);
      }
      return 0;
    });

  // Extract unique tags for filtering options
  const uniqueTags = ["all", ...new Set(notes.map((n) => n.tag || "General").filter(Boolean))];

  return (
    <>
      <div className="row">
        <div className="col-md-5">
          <AddNote showAlert={props.showAlert} />
        </div>

        <div className="col-md-7">
          {/* Controls Bar for Search, Tag and Sort */}
          <div className="card glass-card p-4 mb-4">
            <h4 className="mb-3 fw-bold d-flex align-items-center">
              <i className="fa-solid fa-sliders text-primary me-2"></i>
              Manage & Search
            </h4>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label text-secondary fw-semibold">Search</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0 border-secondary border-opacity-25 text-secondary">
                    <i className="fa-solid fa-magnifying-glass"></i>
                  </span>
                  <input
                    type="text"
                    className="form-control custom-input border-start-0"
                    placeholder="Search notes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              <div className="col-md-3">
                <label className="form-label text-secondary fw-semibold">Tag Filter</label>
                <select
                  className="form-select custom-input"
                  value={filterTag}
                  onChange={(e) => setFilterTag(e.target.value)}
                >
                  {uniqueTags.map((tag) => (
                    <option key={tag} value={tag}>
                      {tag.charAt(0).toUpperCase() + tag.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-3">
                <label className="form-label text-secondary fw-semibold">Sort By</label>
                <select
                  className="form-select custom-input"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="alphabetical">A - Z</option>
                </select>
              </div>
            </div>
          </div>

          {/* Notes display */}
          <div className="row">
            <h3 className="fw-bold my-3 d-flex align-items-center justify-content-between">
              <span>
                <i className="fa-solid fa-receipt text-primary me-2"></i>
                Your Notes
              </span>
              <span className="badge bg-primary fs-6">{filteredAndSortedNotes.length}</span>
            </h3>

            {filteredAndSortedNotes.length === 0 && (
              <div className="col-12 text-center py-5">
                <i className="fa-solid fa-folder-open text-secondary mb-3" style={{ fontSize: "3rem" }}></i>
                <h5 className="text-secondary">No notes found matching your criteria.</h5>
              </div>
            )}

            {filteredAndSortedNotes.map((note) => {
              return (
                <Noteitem
                  key={note._id}
                  updateNote={updateNote}
                  showAlert={props.showAlert}
                  note={note}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Hidden update button & Bootstrap Modal with matching dark UI styles */}
      <button
        type="button"
        ref={ref}
        className="btn btn-primary d-none"
        data-bs-toggle="modal"
        data-bs-target="#exampleModal"
      >
        Launch demo modal
      </button>

      <div
        className="modal fade modal-custom"
        id="exampleModal"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header border-secondary border-opacity-25">
              <h5 className="modal-title fw-bold" id="exampleModalLabel">
                <i className="fa-solid fa-pen text-primary me-2"></i>
                Edit Note
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <form onSubmit={(e) => e.preventDefault()}>
                <div className="mb-3">
                  <label htmlFor="etitle" className="form-label text-secondary fw-semibold">
                    Title
                  </label>
                  <input
                    type="text"
                    className="form-control custom-input"
                    id="etitle"
                    name="etitle"
                    value={note.etitle}
                    onChange={onChange}
                    minLength={5}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="edescription" className="form-label text-secondary fw-semibold">
                    Description
                  </label>
                  <textarea
                    className="form-control custom-input"
                    id="edescription"
                    name="edescription"
                    value={note.edescription}
                    rows="4"
                    onChange={onChange}
                    minLength={5}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="etag" className="form-label text-secondary fw-semibold">
                    Tag
                  </label>
                  <input
                    type="text"
                    className="form-control custom-input"
                    id="etag"
                    name="etag"
                    value={note.etag}
                    onChange={onChange}
                  />
                </div>
              </form>
            </div>
            <div className="modal-footer border-secondary border-opacity-25">
              <button
                ref={refClose}
                type="button"
                className="btn btn-outline-secondary rounded-3 px-4 py-2"
                data-bs-dismiss="modal"
              >
                Close
              </button>
              <button
                disabled={note.etitle.length < 5 || note.edescription.length < 5}
                onClick={handleClick}
                type="button"
                className="btn btn-premium px-4 py-2"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Notes;