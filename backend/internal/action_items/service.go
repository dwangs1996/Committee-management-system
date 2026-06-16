package action_items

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

func (s *Service) CreateActionItem(ctx context.Context, meetingID int, req CreateActionItemRequest) (*ActionItem, error) {
	if req.Title == "" {
		return nil, errors.New("action item title is required")
	}

	priority := req.Priority
	if priority == "" {
		priority = "Medium"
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

	item := ActionItem{
		MeetingID:      meetingID,
		DecisionID:     req.DecisionID,
		Title:          req.Title,
		Description:    req.Description,
		AssignedUserID: req.AssignedUserID,
		DueDate:        dueDate,
		Priority:       priority,
		Status:         status,
	}

	return s.Repository.CreateActionItem(ctx, item)
}

func (s *Service) GetActionItemsByMeetingID(ctx context.Context, meetingID int) ([]ActionItem, error) {
	return s.Repository.GetActionItemsByMeetingID(ctx, meetingID)
}

func (s *Service) GetAllActionItems(ctx context.Context) ([]ActionItem, error) {
	return s.Repository.GetAllActionItems(ctx)
}

func (s *Service) UpdateActionItemStatus(ctx context.Context, id int, status string) (*ActionItem, error) {
	if status == "" {
		return nil, errors.New("status is required")
	}

	return s.Repository.UpdateActionItemStatus(ctx, id, status)
}
