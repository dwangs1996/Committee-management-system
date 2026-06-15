package meeting_documents

import (
	"context"

	"github.com/jackc/pgx/v5/pgxpool"
)

type Repository struct {
	DB *pgxpool.Pool
}

func NewRepository(db *pgxpool.Pool) *Repository {
	return &Repository{DB: db}
}

func (r *Repository) CreateDocument(ctx context.Context, document MeetingDocument) (*MeetingDocument, error) {
	query := `
		INSERT INTO meeting_documents (
			meeting_id,
			title,
			document_type,
			file_name,
			file_path,
			description,
			uploaded_by
		)
		VALUES ($1, $2, $3, $4, $5, $6, $7)
		RETURNING id, meeting_id, title, document_type, file_name, file_path, description, uploaded_by, created_at, updated_at
	`

	err := r.DB.QueryRow(
		ctx,
		query,
		document.MeetingID,
		document.Title,
		document.DocumentType,
		document.FileName,
		document.FilePath,
		document.Description,
		document.UploadedBy,
	).Scan(
		&document.ID,
		&document.MeetingID,
		&document.Title,
		&document.DocumentType,
		&document.FileName,
		&document.FilePath,
		&document.Description,
		&document.UploadedBy,
		&document.CreatedAt,
		&document.UpdatedAt,
	)

	if err != nil {
		return nil, err
	}

	return &document, nil
}

func (r *Repository) GetDocumentsByMeetingID(ctx context.Context, meetingID int) ([]MeetingDocument, error) {
	query := `
		SELECT id, meeting_id, title, document_type, file_name, file_path, description, uploaded_by, created_at, updated_at
		FROM meeting_documents
		WHERE meeting_id = $1
		ORDER BY id ASC
	`

	rows, err := r.DB.Query(ctx, query, meetingID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	documents := []MeetingDocument{}

	for rows.Next() {
		var document MeetingDocument

		err := rows.Scan(
			&document.ID,
			&document.MeetingID,
			&document.Title,
			&document.DocumentType,
			&document.FileName,
			&document.FilePath,
			&document.Description,
			&document.UploadedBy,
			&document.CreatedAt,
			&document.UpdatedAt,
		)
		if err != nil {
			return nil, err
		}

		documents = append(documents, document)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return documents, nil
}
