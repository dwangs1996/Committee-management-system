package users

import (
	"context"

	"github.com/jackc/pgx/v5/pgxpool"
	"golang.org/x/crypto/bcrypt"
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

func (r *Repository) CreateUser(ctx context.Context, req CreateUserRequest, passwordHash string) (*UserResponse, error) {
	tx, err := r.DB.Begin(ctx)
	if err != nil {
		return nil, err
	}
	defer tx.Rollback(ctx)

	insertUserQuery := `
		INSERT INTO users (
			full_name,
			email,
			password_hash,
			department,
			position
		)
		VALUES ($1, $2, $3, $4, $5)
		RETURNING id, full_name, email, COALESCE(department, ''), COALESCE(position, ''), is_active, created_at;
	`

	var user UserResponse

	err = tx.QueryRow(
		ctx,
		insertUserQuery,
		req.FullName,
		req.Email,
		passwordHash,
		req.Department,
		req.Position,
	).Scan(
		&user.ID,
		&user.FullName,
		&user.Email,
		&user.Department,
		&user.Position,
		&user.IsActive,
		&user.CreatedAt,
	)

	if err != nil {
		return nil, err
	}

	insertRoleQuery := `
		INSERT INTO user_roles (user_id, role_id)
		VALUES ($1, $2);
	`

	_, err = tx.Exec(ctx, insertRoleQuery, user.ID, req.RoleID)
	if err != nil {
		return nil, err
	}

	roleQuery := `
		SELECT name
		FROM roles
		WHERE id = $1;
	`

	var roleName string
	err = tx.QueryRow(ctx, roleQuery, req.RoleID).Scan(&roleName)
	if err != nil {
		return nil, err
	}

	user.Roles = []string{roleName}

	if err := tx.Commit(ctx); err != nil {
		return nil, err
	}

	return &user, nil
}

func (r *Repository) UpdateUser(ctx context.Context, id int, req UpdateUserRequest) (*UserResponse, error) {
	query := `
		UPDATE users
		SET full_name = $1,
		    email = $2,
		    is_active = $3,
		    updated_at = CURRENT_TIMESTAMP
		WHERE id = $4
		RETURNING id, full_name, email, COALESCE(department, ''), COALESCE(position, ''), is_active, created_at
	`

	var user UserResponse

	err := r.DB.QueryRow(
		ctx,
		query,
		req.FullName,
		req.Email,
		req.IsActive,
		id,
	).Scan(
		&user.ID,
		&user.FullName,
		&user.Email,
		&user.Department,
		&user.Position,
		&user.IsActive,
		&user.CreatedAt,
	)

	if err != nil {
		return nil, err
	}

	_, err = r.DB.Exec(ctx, `DELETE FROM user_roles WHERE user_id = $1`, id)
	if err != nil {
		return nil, err
	}

	_, err = r.DB.Exec(ctx, `INSERT INTO user_roles (user_id, role_id) VALUES ($1, $2)`, id, req.RoleID)
	if err != nil {
		return nil, err
	}

	return &user, nil
}

func (r *Repository) ResetPassword(ctx context.Context, userID int, password string) error {
	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
	if err != nil {
		return err
	}

	query := `
		UPDATE users
		SET password_hash = $1,
		    updated_at = CURRENT_TIMESTAMP
		WHERE id = $2
	`

	_, err = r.DB.Exec(ctx, query, string(hashedPassword), userID)
	return err
}
