import { useState } from "react";

function AddDocumentForm({ onCreateDocument }) {
  const [formData, setFormData] = useState({
    title: "",
    document_type: "Agenda",
    file_name: "",
    file_path: "",
    description: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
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

    setIsSubmitting(true);

    try {
      await onCreateDocument(formData);

      setFormData({
        title: "",
        document_type: "Agenda",
        file_name: "",
        file_path: "",
        description: "",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="committee-form" onSubmit={handleSubmit}>
      <h3>Add Document Record</h3>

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
        File Name
        <input
          type="text"
          name="file_name"
          value={formData.file_name}
          onChange={handleChange}
          placeholder="Example: agenda-meeting-1.pdf"
        />
      </label>

      <label>
        File Path
        <input
          type="text"
          name="file_path"
          value={formData.file_path}
          onChange={handleChange}
          placeholder="Example: uploads/agenda-meeting-1.pdf"
        />
      </label>

      <label>
        Description
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Brief description of the document"
        />
      </label>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Adding..." : "Add Document Record"}
      </button>
    </form>
  );
}

export default AddDocumentForm;