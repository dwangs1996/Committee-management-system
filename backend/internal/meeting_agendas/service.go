package meeting_agendas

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

func (s *Service) CreateAgenda(ctx context.Context, meetingID int, req CreateMeetingAgendaRequest) (*MeetingAgendaResponse, error) {
	if meetingID <= 0 {
		return nil, errors.New("valid meeting ID is required")
	}

	if req.Title == "" {
		return nil, errors.New("agenda title is required")
	}

	return s.Repo.CreateAgenda(ctx, meetingID, req)
}

func (s *Service) GetAgendasByMeetingID(ctx context.Context, meetingID int) ([]MeetingAgendaResponse, error) {
	if meetingID <= 0 {
		return nil, errors.New("valid meeting ID is required")
	}

	return s.Repo.GetAgendasByMeetingID(ctx, meetingID)
}
