package auth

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

func (s *Service) Login(ctx context.Context, req LoginRequest) (*LoginResponse, error) {
	user, err := s.Repo.FindUserByEmail(ctx, req.Email)
	if err != nil {
		return nil, errors.New("invalid email or password")
	}

	if !user.IsActive {
		return nil, errors.New("user account is inactive")
	}

	err = bcrypt.CompareHashAndPassword([]byte(user.PasswordHash), []byte(req.Password))
	if err != nil {
		return nil, errors.New("invalid email or password")
	}

	roles, err := s.Repo.GetUserRoles(ctx, user.ID)
	if err != nil {
		return nil, errors.New("failed to load user roles")
	}

	userResponse := UserResponse{
		ID:       user.ID,
		FullName: user.FullName,
		Email:    user.Email,
		Roles:    roles,
	}

	token, err := GenerateJWT("change_this_later", userResponse)
	if err != nil {
		return nil, errors.New("failed to generate login token")
	}

	response := &LoginResponse{
		Message: "Login successful",
		Token:   token,
		User:    userResponse,
	}

	return response, nil
}
