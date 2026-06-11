package users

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

func (r *Repository) GetAllUsers(ctx context.Context) ([]UserResponse, error) {
	query := `
		SELECT 
			u.id,
			u.full_name,
			u.email,
			COALESCE(u.department, '') AS department,
			COALESCE(u.position, '') AS position,
			u.is_active,
			u.created_at,
			COALESCE(array_agg(r.name) FILTER (WHERE r.name IS NOT NULL), '{}') AS roles
		FROM users u
		LEFT JOIN user_roles ur ON u.id = ur.user_id
		LEFT JOIN roles r ON ur.role_id = r.id
		GROUP BY u.id
		ORDER BY u.id;
	`

	rows, err := r.DB.Query(ctx, query)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var users []UserResponse

	for rows.Next() {
		var user UserResponse

		err := rows.Scan(
			&user.ID,
			&user.FullName,
			&user.Email,
			&user.Department,
			&user.Position,
			&user.IsActive,
			&user.CreatedAt,
			&user.Roles,
		)
		if err != nil {
			return nil, err
		}

		users = append(users, user)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return users, nil
}
