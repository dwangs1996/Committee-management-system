package meeting_agendas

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

func (r *Repository) CreateAgenda(ctx context.Context, meetingID int, req CreateMeetingAgendaRequest) (*MeetingAgendaResponse, error) {
	agendaOrder := req.AgendaOrder
	if agendaOrder == 0 {
		agendaOrder = 1
	}

	status := req.Status
	if status == "" {
		status = "Pending"
	}

	query := `
		INSERT INTO meeting_agendas (
			meeting_id,
			title,
			description,
			agenda_order,
			status
		)
		VALUES ($1, $2, $3, $4, $5)
		RETURNING
			id,
			meeting_id,
			title,
			COALESCE(description, ''),
			agenda_order,
			status,
			created_at;
	`

	var agenda MeetingAgendaResponse

	err := r.DB.QueryRow(
		ctx,
		query,
		meetingID,
		req.Title,
		req.Description,
		agendaOrder,
		status,
	).Scan(
		&agenda.ID,
		&agenda.MeetingID,
		&agenda.Title,
		&agenda.Description,
		&agenda.AgendaOrder,
		&agenda.Status,
		&agenda.CreatedAt,
	)

	if err != nil {
		return nil, err
	}

	return &agenda, nil
}

func (r *Repository) GetAgendasByMeetingID(ctx context.Context, meetingID int) ([]MeetingAgendaResponse, error) {
	query := `
		SELECT
			id,
			meeting_id,
			title,
			COALESCE(description, ''),
			agenda_order,
			status,
			created_at
		FROM meeting_agendas
		WHERE meeting_id = $1
		ORDER BY agenda_order ASC, id ASC;
	`

	rows, err := r.DB.Query(ctx, query, meetingID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var agendas []MeetingAgendaResponse

	for rows.Next() {
		var agenda MeetingAgendaResponse

		err := rows.Scan(
			&agenda.ID,
			&agenda.MeetingID,
			&agenda.Title,
			&agenda.Description,
			&agenda.AgendaOrder,
			&agenda.Status,
			&agenda.CreatedAt,
		)
		if err != nil {
			return nil, err
		}

		agendas = append(agendas, agenda)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return agendas, nil
}
