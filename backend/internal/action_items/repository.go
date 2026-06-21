package action_items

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

func (r *Repository) CreateActionItem(ctx context.Context, item ActionItem) (*ActionItem, error) {
	query := `
		INSERT INTO action_items (
			meeting_id,
			decision_id,
			title,
			description,
			assigned_user_id,
			due_date,
			priority,
			status
		)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
		RETURNING id, meeting_id, decision_id, title, description, assigned_user_id, due_date, priority, status, created_at, updated_at
	`

	err := r.DB.QueryRow(
		ctx,
		query,
		item.MeetingID,
		item.DecisionID,
		item.Title,
		item.Description,
		item.AssignedUserID,
		item.DueDate,
		item.Priority,
		item.Status,
	).Scan(
		&item.ID,
		&item.MeetingID,
		&item.DecisionID,
		&item.Title,
		&item.Description,
		&item.AssignedUserID,
		&item.DueDate,
		&item.Priority,
		&item.Status,
		&item.CreatedAt,
		&item.UpdatedAt,
	)

	if err != nil {
		return nil, err
	}

	return &item, nil
}

func (r *Repository) GetActionItemsByMeetingID(ctx context.Context, meetingID int) ([]ActionItem, error) {
	query := `
		SELECT 
			ai.id,
			ai.meeting_id,
			ai.decision_id,
			ai.title,
			ai.description,
			ai.assigned_user_id,
			u.full_name AS assigned_user_name,
			ai.due_date,
			ai.priority,
			ai.status,
			ai.created_at,
			ai.updated_at
		FROM action_items ai
		LEFT JOIN users u ON ai.assigned_user_id = u.id
		WHERE ai.meeting_id = $1
		ORDER BY ai.id ASC
	`

	rows, err := r.DB.Query(ctx, query, meetingID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	items := []ActionItem{}

	for rows.Next() {
		var item ActionItem

		err := rows.Scan(
			&item.ID,
			&item.MeetingID,
			&item.DecisionID,
			&item.Title,
			&item.Description,
			&item.AssignedUserID,
			&item.AssignedUserName,
			&item.DueDate,
			&item.Priority,
			&item.Status,
			&item.CreatedAt,
			&item.UpdatedAt,
		)
		if err != nil {
			return nil, err
		}

		items = append(items, item)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return items, nil
}

func (r *Repository) GetAllActionItems(ctx context.Context) ([]ActionItem, error) {
	query := `
	SELECT 
		ai.id,
		ai.meeting_id,
		ai.decision_id,
		ai.title,
		ai.description,
		ai.assigned_user_id,
		u.full_name AS assigned_user_name,
		ai.due_date,
		ai.priority,
		ai.status,
		ai.created_at,
		ai.updated_at
	FROM action_items ai
	LEFT JOIN users u ON ai.assigned_user_id = u.id
	ORDER BY 
		CASE 
			WHEN ai.status = 'Open' THEN 1
			WHEN ai.status = 'In Progress' THEN 2
			WHEN ai.status = 'Deferred' THEN 3
			WHEN ai.status = 'Completed' THEN 4
			ELSE 5
		END,
		ai.due_date ASC NULLS LAST,
		ai.id DESC
`

	rows, err := r.DB.Query(ctx, query)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	items := []ActionItem{}

	for rows.Next() {
		var item ActionItem

		err := rows.Scan(
			&item.ID,
			&item.MeetingID,
			&item.DecisionID,
			&item.Title,
			&item.Description,
			&item.AssignedUserID,
			&item.AssignedUserName,
			&item.DueDate,
			&item.Priority,
			&item.Status,
			&item.CreatedAt,
			&item.UpdatedAt,
		)
		if err != nil {
			return nil, err
		}

		items = append(items, item)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return items, nil
}

func (r *Repository) UpdateActionItemStatus(ctx context.Context, id int, status string) (*ActionItem, error) {
	query := `
		UPDATE action_items
		SET status = $1,
		    updated_at = CURRENT_TIMESTAMP
		WHERE id = $2
		RETURNING id, meeting_id, decision_id, title, description, assigned_user_id, due_date, priority, status, created_at, updated_at
	`

	var item ActionItem

	err := r.DB.QueryRow(ctx, query, status, id).Scan(
		&item.ID,
		&item.MeetingID,
		&item.DecisionID,
		&item.Title,
		&item.Description,
		&item.AssignedUserID,
		&item.DueDate,
		&item.Priority,
		&item.Status,
		&item.CreatedAt,
		&item.UpdatedAt,
	)

	if err != nil {
		return nil, err
	}

	return &item, nil
}
