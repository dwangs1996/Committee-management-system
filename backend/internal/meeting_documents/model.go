package meeting_documents

import "time"

type MeetingDocument struct {
	ID           int       `json:"id"`
	MeetingID    int       `json:"meeting_id"`
	Title        string    `json:"title"`
	DocumentType string    `json:"document_type"`
	FileName     string    `json:"file_name"`
	FilePath     string    `json:"file_path"`
	Description  string    `json:"description"`
	UploadedBy   *int      `json:"uploaded_by"`
	CreatedAt    time.Time `json:"created_at"`
	UpdatedAt    time.Time `json:"updated_at"`
}

type CreateMeetingDocumentRequest struct {
	Title        string `json:"title" binding:"required"`
	DocumentType string `json:"document_type" binding:"required"`
	FileName     string `json:"file_name"`
	FilePath     string `json:"file_path"`
	Description  string `json:"description"`
}
