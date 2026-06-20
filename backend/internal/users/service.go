package users

import (
	"context"
	"errors"

	"golang.org/x/crypto/bcrypt"
)

type Service struct {
	Repo *Repository
}

func NewService(repo *Repository) *Service {
	return &Service{Repo: repo}
}

func (s *Service) GetAllUsers(ctx context.Context) ([]UserResponse, error) {
	return s.Repo.GetAllUsers(ctx)
}

func (s *Service) CreateUser(ctx context.Context, req CreateUserRequest) (*UserResponse, error) {
	if len(req.Password) < 6 {
		return nil, errors.New("password must be at least 6 characters")
	}

	passwordHash, err := bcrypt.GenerateFromPassword([]byte(req.Password), bcrypt.DefaultCost)
	if err != nil {
		return nil, errors.New("failed to hash password")
	}

	return s.Repo.CreateUser(ctx, req, string(passwordHash))
}

func (s *Service) UpdateUser(ctx context.Context, id int, req UpdateUserRequest) (*UserResponse, error) {
	if req.FullName == "" {
		return nil, errors.New("full name is required")
	}

	if req.Email == "" {
		return nil, errors.New("email is required")
	}

	if req.RoleID <= 0 {
		return nil, errors.New("role is required")
	}

	return s.Repo.UpdateUser(ctx, id, req)
}

func (s *Service) ResetPassword(ctx context.Context, userID int, password string) error {
	return s.Repo.ResetPassword(ctx, userID, password)
}
