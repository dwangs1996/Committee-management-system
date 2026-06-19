package meeting_decisions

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

func (r *Repository) CreateDecision(ctx context.Context, decision MeetingDecision) (*MeetingDecision, error) {
	query := `
		INSERT INTO meeting_decisions (
			meeting_id,
			title,
			description,
			responsible_user_id,
			due_date,
			status
		)
		VALUES ($1, $2, $3, $4, $5, $6)
		RETURNING id, meeting_id, title, description, responsible_user_id, due_date, status, created_at, updated_at
	`

	err := r.DB.QueryRow(
		ctx,
		query,
		decision.MeetingID,
		decision.Title,
		decision.Description,
		decision.ResponsibleUserID,
		decision.DueDate,
		decision.Status,
	).Scan(
		&decision.ID,
		&decision.MeetingID,
		&decision.Title,
		&decision.Description,
		&decision.ResponsibleUserID,
		&decision.DueDate,
		&decision.Status,
		&decision.CreatedAt,
		&decision.UpdatedAt,
	)

	if err != nil {
		return nil, err
	}

	return &decision, nil
}

func (r *Repository) GetDecisionsByMeetingID(ctx context.Context, meetingID int) ([]MeetingDecision, error) {
	query := `
	SELECT 
		md.id,
		md.meeting_id,
		md.title,
		md.description,
		md.responsible_user_id,
		u.full_name AS responsible_user_name,
		md.due_date,
		md.status,
		md.created_at,
		md.updated_at
	FROM meeting_decisions md
	LEFT JOIN users u ON md.responsible_user_id = u.id
	WHERE md.meeting_id = $1
	ORDER BY md.id ASC
`

	rows, err := r.DB.Query(ctx, query, meetingID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	decisions := []MeetingDecision{}

	for rows.Next() {
		var decision MeetingDecision

		err := rows.Scan(
			&decision.ID,
			&decision.MeetingID,
			&decision.Title,
			&decision.Description,
			&decision.ResponsibleUserID,
			&decision.ResponsibleUserName,
			&decision.DueDate,
			&decision.Status,
			&decision.CreatedAt,
			&decision.UpdatedAt,
		)
		if err != nil {
			return nil, err
		}

		decisions = append(decisions, decision)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return decisions, nil
}
