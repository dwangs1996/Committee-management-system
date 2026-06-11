package users

import "context"

type Service struct {
	Repo *Repository
}

func NewService(repo *Repository) *Service {
	return &Service{Repo: repo}
}

func (s *Service) GetAllUsers(ctx context.Context) ([]UserResponse, error) {
	return s.Repo.GetAllUsers(ctx)
}
