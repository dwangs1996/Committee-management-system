package users

import "time"

type UserResponse struct {
	ID         int       `json:"id"`
	FullName   string    `json:"full_name"`
	Email      string    `json:"email"`
	Department string    `json:"department"`
	Position   string    `json:"position"`
	IsActive   bool      `json:"is_active"`
	Roles      []string  `json:"roles"`
	CreatedAt  time.Time `json:"created_at"`
}
