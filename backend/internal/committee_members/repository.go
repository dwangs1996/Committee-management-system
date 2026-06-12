package committee_members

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

func (r *Repository) AddMember(ctx context.Context, committeeID int, req AddCommitteeMemberRequest) (*CommitteeMemberResponse, error) {
	appointmentDate, err := parseDate(req.AppointmentDate)
	if err != nil {
		return nil, err
	}

	expiryDate, err := parseDate(req.ExpiryDate)
	if err != nil {
		return nil, err
	}

	status := req.Status
	if status == "" {
		status = "Active"
	}

	query := `
		INSERT INTO committee_members (
			committee_id,
			user_id,
			committee_role,
			appointment_date,
			expiry_date,
			status,
			remarks
		)
		VALUES ($1, $2, $3, $4, $5, $6, $7)
		RETURNING id;
	`

	var memberID int

	err = r.DB.QueryRow(
		ctx,
		query,
		committeeID,
		req.UserID,
		req.CommitteeRole,
		appointmentDate,
		expiryDate,
		status,
		req.Remarks,
	).Scan(&memberID)

	if err != nil {
		return nil, err
	}

	return r.GetMemberByID(ctx, memberID)
}

func (r *Repository) GetMemberByID(ctx context.Context, memberID int) (*CommitteeMemberResponse, error) {
	query := `
		SELECT
			cm.id,
			cm.committee_id,
			cm.user_id,
			u.full_name,
			u.email,
			cm.committee_role,
			cm.appointment_date,
			cm.expiry_date,
			cm.status,
			COALESCE(cm.remarks, ''),
			cm.created_at
		FROM committee_members cm
		JOIN users u ON cm.user_id = u.id
		WHERE cm.id = $1;
	`

	var member CommitteeMemberResponse

	err := r.DB.QueryRow(ctx, query, memberID).Scan(
		&member.ID,
		&member.CommitteeID,
		&member.UserID,
		&member.FullName,
		&member.Email,
		&member.CommitteeRole,
		&member.AppointmentDate,
		&member.ExpiryDate,
		&member.Status,
		&member.Remarks,
		&member.CreatedAt,
	)

	if err != nil {
		return nil, err
	}

	return &member, nil
}

func (r *Repository) GetMembersByCommitteeID(ctx context.Context, committeeID int) ([]CommitteeMemberResponse, error) {
	query := `
		SELECT
			cm.id,
			cm.committee_id,
			cm.user_id,
			u.full_name,
			u.email,
			cm.committee_role,
			cm.appointment_date,
			cm.expiry_date,
			cm.status,
			COALESCE(cm.remarks, ''),
			cm.created_at
		FROM committee_members cm
		JOIN users u ON cm.user_id = u.id
		WHERE cm.committee_id = $1
		ORDER BY cm.id;
	`

	rows, err := r.DB.Query(ctx, query, committeeID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var members []CommitteeMemberResponse

	for rows.Next() {
		var member CommitteeMemberResponse

		err := rows.Scan(
			&member.ID,
			&member.CommitteeID,
			&member.UserID,
			&member.FullName,
			&member.Email,
			&member.CommitteeRole,
			&member.AppointmentDate,
			&member.ExpiryDate,
			&member.Status,
			&member.Remarks,
			&member.CreatedAt,
		)
		if err != nil {
			return nil, err
		}

		members = append(members, member)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return members, nil
}
