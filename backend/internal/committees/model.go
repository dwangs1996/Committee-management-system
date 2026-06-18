package committees

import "time"

type CommitteeResponse struct {
	ID            int        `json:"id"`
	Name          string     `json:"name"`
	CommitteeType string     `json:"committee_type"`
	Description   string     `json:"description"`
	Purpose       string     `json:"purpose"`
	Department    string     `json:"department"`
	StartDate     *time.Time `json:"start_date"`
	EndDate       *time.Time `json:"end_date"`
	Status        string     `json:"status"`
	CreatedBy     *int       `json:"created_by"`
	CreatedAt     time.Time  `json:"created_at"`
}

type CreateCommitteeRequest struct {
	Name          string `json:"name" binding:"required"`
	CommitteeType string `json:"committee_type"`
	Description   string `json:"description"`
	Purpose       string `json:"purpose"`
	Department    string `json:"department"`
	StartDate     string `json:"start_date"`
	EndDate       string `json:"end_date"`
	Status        string `json:"status"`
}

type UpdateCommitteeRequest struct {
	Name          string `json:"name" binding:"required"`
	CommitteeType string `json:"committee_type"`
	Description   string `json:"description"`
	Purpose       string `json:"purpose"`
	Department    string `json:"department"`
	StartDate     string `json:"start_date"`
	EndDate       string `json:"end_date"`
	Status        string `json:"status"`
}
