package dashboard

import "context"

type Service struct {
	Repository *Repository
}

func NewService(repository *Repository) *Service {
	return &Service{Repository: repository}
}

func (s *Service) GetSummary(ctx context.Context) (*DashboardSummary, error) {
	return s.Repository.GetSummary(ctx)
}
