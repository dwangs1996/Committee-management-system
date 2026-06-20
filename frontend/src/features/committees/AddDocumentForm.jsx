import { useState } from "react";

function AddDocumentForm({ onCreateDocument }) {
  const [formData, setFormData] = useState({
    title: "",
    document_type: "Agenda",
    description: "",
  });

  const [selectedFile, setSelectedFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleFileChange(event) {
    setSelectedFile(event.target.files[0]);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!formData.title.trim()) {
      alert("Document title is required");
      return;
    }

    if (!formData.document_type.trim()) {
      alert("Document type is required");
      return;
    }

    if (!selectedFile) {
      alert("Please choose a file to upload");
      return;
    }

    const uploadData = new FormData();
    uploadData.append("title", formData.title);
    uploadData.append("document_type", formData.document_type);
    uploadData.append("description", formData.description);
    uploadData.append("file", selectedFile);

    setIsSubmitting(true);

    try {
      await onCreateDocument(uploadData);

      setFormData({
        title: "",
        document_type: "Agenda",
        description: "",
      });

      setSelectedFile(null);
      event.target.reset();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="modern-form-card">
      <div className="modern-form-header">
        <div>
          <p className="form-eyebrow">Meeting Documents</p>
          <h2>Upload Meeting Document</h2>
          <p>
            Upload agendas, minutes, reports, presentations, or supporting
            documents.
          </p>
        </div>
      </div>

      <form className="modern-form" onSubmit={handleSubmit}>
        <div className="form-grid two-columns">
          <label>
            Title
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Example: Meeting agenda document"
            />
          </label>

          <label>
            Document Type
            <select
              name="document_type"
              value={formData.document_type}
              onChange={handleChange}
            >
              <option value="Agenda">Agenda</option>
              <option value="Minutes">Minutes</option>
              <option value="Report">Report</option>
              <option value="Presentation">Presentation</option>
              <option value="Supporting Document">Supporting Document</option>
              <option value="Other">Other</option>
            </select>
          </label>

          <label>
            File
            <input type="file" name="file" onChange={handleFileChange} />
          </label>
        </div>

        <div className="form-grid one-column">
          <label>
            Description
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Brief description of the document"
            />
          </label>
        </div>

        {selectedFile && (
          <p className="selected-file-note">
            Selected file: <strong>{selectedFile.name}</strong>
          </p>
        )}

        <div className="modern-form-actions">
          <button
            type="submit"
            className="primary-action-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Uploading..." : "Upload Document"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default AddDocumentForm;
