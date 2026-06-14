package meeting_decisions

import (
	"context"
	"errors"
	"time"
)

type Service struct {
	Repository *Repository
}

func NewService(repository *Repository) *Service {
	return &Service{Repository: repository}
}

func (s *Service) CreateDecision(ctx context.Context, meetingID int, req CreateMeetingDecisionRequest) (*MeetingDecision, error) {
	if req.Title == "" {
		return nil, errors.New("decision title is required")
	}

	status := req.Status
	if status == "" {
		status = "Open"
	}

	var dueDate *time.Time

	if req.DueDate != "" {
		parsedDate, err := time.Parse("2006-01-02", req.DueDate)
		if err != nil {
			return nil, errors.New("due date must be in YYYY-MM-DD format")
		}

		dueDate = &parsedDate
	}

	decision := MeetingDecision{
		MeetingID:         meetingID,
		Title:             req.Title,
		Description:       req.Description,
		ResponsibleUserID: req.ResponsibleUserID,
		DueDate:           dueDate,
		Status:            status,
	}

	return s.Repository.CreateDecision(ctx, decision)
}

func (s *Service) GetDecisionsByMeetingID(ctx context.Context, meetingID int) ([]MeetingDecision, error) {
	return s.Repository.GetDecisionsByMeetingID(ctx, meetingID)
}
