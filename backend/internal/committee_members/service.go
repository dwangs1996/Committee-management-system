package committee_members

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

func (s *Service) AddMember(ctx context.Context, committeeID int, req AddCommitteeMemberRequest) (*CommitteeMemberResponse, error) {
	if committeeID <= 0 {
		return nil, errors.New("valid committee ID is required")
	}

	if req.UserID <= 0 {
		return nil, errors.New("valid user ID is required")
	}

	if req.CommitteeRole == "" {
		return nil, errors.New("committee role is required")
	}

	return s.Repo.AddMember(ctx, committeeID, req)
}

func (s *Service) GetMembersByCommitteeID(ctx context.Context, committeeID int) ([]CommitteeMemberResponse, error) {
	if committeeID <= 0 {
		return nil, errors.New("valid committee ID is required")
	}

	return s.Repo.GetMembersByCommitteeID(ctx, committeeID)
}
