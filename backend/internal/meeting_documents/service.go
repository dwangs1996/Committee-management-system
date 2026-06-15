package meeting_documents

import (
	"context"
	"errors"
)

type Service struct {
	Repository *Repository
}

func NewService(repository *Repository) *Service {
	return &Service{Repository: repository}
}

func (s *Service) CreateDocument(ctx context.Context, meetingID int, uploadedBy *int, req CreateMeetingDocumentRequest) (*MeetingDocument, error) {
	if req.Title == "" {
		return nil, errors.New("document title is required")
	}

	if req.DocumentType == "" {
		return nil, errors.New("document type is required")
	}

	document := MeetingDocument{
		MeetingID:    meetingID,
		Title:        req.Title,
		DocumentType: req.DocumentType,
		FileName:     req.FileName,
		FilePath:     req.FilePath,
		Description:  req.Description,
		UploadedBy:   uploadedBy,
	}

	return s.Repository.CreateDocument(ctx, document)
}

func (s *Service) GetDocumentsByMeetingID(ctx context.Context, meetingID int) ([]MeetingDocument, error) {
	return s.Repository.GetDocumentsByMeetingID(ctx, meetingID)
}
