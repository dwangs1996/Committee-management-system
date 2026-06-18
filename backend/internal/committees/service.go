package committees

import (
	"context"
	"errors"
)

type Service struct {
	Repo *Repository
}

func NewService(repo *Repository) *Service {
	return &Service{Repo: repo}
}

func (s *Service) CreateCommittee(ctx context.Context, req CreateCommitteeRequest, createdBy *int) (*CommitteeResponse, error) {
	if req.Name == "" {
		return nil, errors.New("committee name is required")
	}

	return s.Repo.CreateCommittee(ctx, req, createdBy)
}

func (s *Service) GetAllCommittees(ctx context.Context) ([]CommitteeResponse, error) {
	return s.Repo.GetAllCommittees(ctx)
}

func (s *Service) UpdateCommittee(ctx context.Context, id int, req UpdateCommitteeRequest) (*CommitteeResponse, error) {
	if req.Name == "" {
		return nil, errors.New("committee name is required")
	}

	if req.Status == "" {
		req.Status = "Active"
	}

	return s.Repo.UpdateCommittee(ctx, id, req)
}
