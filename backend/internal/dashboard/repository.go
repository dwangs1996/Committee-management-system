package dashboard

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

func (r *Repository) GetSummary(ctx context.Context) (*DashboardSummary, error) {
	summary := &DashboardSummary{}

	query := `
		SELECT
			(SELECT COUNT(*) FROM committees) AS total_committees,
			(SELECT COUNT(*) FROM meetings) AS total_meetings,
			(SELECT COUNT(*) FROM action_items WHERE status != 'Completed') AS open_action_items,
			(SELECT COUNT(*) FROM meeting_documents) AS uploaded_documents
	`

	err := r.DB.QueryRow(ctx, query).Scan(
		&summary.TotalCommittees,
		&summary.TotalMeetings,
		&summary.OpenActionItems,
		&summary.UploadedDocuments,
	)

	if err != nil {
		return nil, err
	}

	return summary, nil
}
