package committees

import (
	"context"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
)

type Repository struct {
	DB *pgxpool.Pool
}

func NewRepository(db *pgxpool.Pool) *Repository {
	return &Repository{DB: db}
}

func parseDate(dateText string) (*time.Time, error) {
	if dateText == "" {
		return nil, nil
	}

	parsedDate, err := time.Parse("2006-01-02", dateText)
	if err != nil {
		return nil, err
	}

	return &parsedDate, nil
}

func (r *Repository) CreateCommittee(ctx context.Context, req CreateCommitteeRequest, createdBy *int) (*CommitteeResponse, error) {
	startDate, err := parseDate(req.StartDate)
	if err != nil {
		return nil, err
	}

	endDate, err := parseDate(req.EndDate)
	if err != nil {
		return nil, err
	}

	status := req.Status
	if status == "" {
		status = "Active"
	}

	query := `
		INSERT INTO committees (
			name,
			committee_type,
			description,
			purpose,
			department,
			start_date,
			end_date,
			status,
			created_by
		)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
		RETURNING 
			id,
			name,
			COALESCE(committee_type, ''),
			COALESCE(description, ''),
			COALESCE(purpose, ''),
			COALESCE(department, ''),
			start_date,
			end_date,
			status,
			created_by,
			created_at;
	`

	var committee CommitteeResponse

	err = r.DB.QueryRow(
		ctx,
		query,
		req.Name,
		req.CommitteeType,
		req.Description,
		req.Purpose,
		req.Department,
		startDate,
		endDate,
		status,
		createdBy,
	).Scan(
		&committee.ID,
		&committee.Name,
		&committee.CommitteeType,
		&committee.Description,
		&committee.Purpose,
		&committee.Department,
		&committee.StartDate,
		&committee.EndDate,
		&committee.Status,
		&committee.CreatedBy,
		&committee.CreatedAt,
	)

	if err != nil {
		return nil, err
	}

	return &committee, nil
}

func (r *Repository) GetAllCommittees(ctx context.Context) ([]CommitteeResponse, error) {
	query := `
		SELECT 
			id,
			name,
			COALESCE(committee_type, ''),
			COALESCE(description, ''),
			COALESCE(purpose, ''),
			COALESCE(department, ''),
			start_date,
			end_date,
			status,
			created_by,
			created_at
		FROM committees
		ORDER BY created_at DESC;
	`

	rows, err := r.DB.Query(ctx, query)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var committees []CommitteeResponse

	for rows.Next() {
		var committee CommitteeResponse

		err := rows.Scan(
			&committee.ID,
			&committee.Name,
			&committee.CommitteeType,
			&committee.Description,
			&committee.Purpose,
			&committee.Department,
			&committee.StartDate,
			&committee.EndDate,
			&committee.Status,
			&committee.CreatedBy,
			&committee.CreatedAt,
		)
		if err != nil {
			return nil, err
		}

		committees = append(committees, committee)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return committees, nil
}

func (r *Repository) UpdateCommittee(ctx context.Context, id int, req UpdateCommitteeRequest) (*CommitteeResponse, error) {
	startDate, err := parseDate(req.StartDate)
	if err != nil {
		return nil, err
	}

	endDate, err := parseDate(req.EndDate)
	if err != nil {
		return nil, err
	}
	query := `
		UPDATE committees
		SET name = $1,
		    committee_type = $2,
		    description = $3,
		    purpose = $4,
		    department = $5,
		    start_date = $6,
		    end_date = $7,
		    status = $8,
		    updated_at = CURRENT_TIMESTAMP
		WHERE id = $9
		RETURNING id, name, committee_type, description, purpose, department, start_date, end_date, status, created_by, created_at
	`

	var committee CommitteeResponse

	err = r.DB.QueryRow(
		ctx,
		query,
		req.Name,
		req.CommitteeType,
		req.Description,
		req.Purpose,
		req.Department,
		startDate,
		endDate,
		req.Status,
		id,
	).Scan(
		&committee.ID,
		&committee.Name,
		&committee.CommitteeType,
		&committee.Description,
		&committee.Purpose,
		&committee.Department,
		&committee.StartDate,
		&committee.EndDate,
		&committee.Status,
		&committee.CreatedBy,
		&committee.CreatedAt,
	)

	if err != nil {
		return nil, err
	}

	return &committee, nil
}
