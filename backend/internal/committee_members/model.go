package committee_members

import "time"

type CommitteeMemberResponse struct {
	ID              int        `json:"id"`
	CommitteeID     int        `json:"committee_id"`
	UserID          int        `json:"user_id"`
	FullName        string     `json:"full_name"`
	Email           string     `json:"email"`
	CommitteeRole   string     `json:"committee_role"`
	AppointmentDate *time.Time `json:"appointment_date"`
	ExpiryDate      *time.Time `json:"expiry_date"`
	Status          string     `json:"status"`
	Remarks         string     `json:"remarks"`
	CreatedAt       time.Time  `json:"created_at"`
}

type AddCommitteeMemberRequest struct {
	UserID          int    `json:"user_id" binding:"required"`
	CommitteeRole   string `json:"committee_role" binding:"required"`
	AppointmentDate string `json:"appointment_date"`
	ExpiryDate      string `json:"expiry_date"`
	Status          string `json:"status"`
	Remarks         string `json:"remarks"`
}
