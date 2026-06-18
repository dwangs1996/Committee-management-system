package meetings

import (
	"context"
	"errors"
	"time"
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

func (s *Service) UpdateMeeting(ctx context.Context, id int, req UpdateMeetingRequest) (*MeetingResponse, error) {
	if req.Title == "" {
		return nil, errors.New("meeting title is required")
	}

	if req.MeetingDate == "" {
		return nil, errors.New("meeting date is required")
	}

	_, err := time.Parse("2006-01-02", req.MeetingDate)
	if err != nil {
		return nil, errors.New("meeting date must be in YYYY-MM-DD format")
	}

	if req.Status == "" {
		req.Status = "Scheduled"
	}

	return s.Repo.UpdateMeeting(ctx, id, req)
}
