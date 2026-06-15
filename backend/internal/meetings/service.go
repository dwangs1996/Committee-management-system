package meetings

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

func (s *Service) CreateMeeting(ctx context.Context, committeeID int, req CreateMeetingRequest, createdBy *int) (*MeetingResponse, error) {
	if committeeID <= 0 {
		return nil, errors.New("valid committee ID is required")
	}

	if req.Title == "" {
		return nil, errors.New("meeting title is required")
	}

	if req.MeetingDate == "" {
		return nil, errors.New("meeting date is required")
	}

	return s.Repo.CreateMeeting(ctx, committeeID, req, createdBy)
}

func (s *Service) GetMeetingsByCommitteeID(ctx context.Context, committeeID int) ([]MeetingResponse, error) {
	if committeeID <= 0 {
		return nil, errors.New("valid committee ID is required")
	}

	return s.Repo.GetMeetingsByCommitteeID(ctx, committeeID)
}

func (s *Service) GetAllMeetings(ctx context.Context) ([]MeetingResponse, error) {
	return s.Repo.GetAllMeetings(ctx)
}
