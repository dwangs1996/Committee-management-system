package meeting_decisions

import "time"

type MeetingDecision struct {
	ID                  int        `json:"id"`
	MeetingID           int        `json:"meeting_id"`
	Title               string     `json:"title"`
	Description         string     `json:"description"`
	ResponsibleUserID   *int       `json:"responsible_user_id"`
	ResponsibleUserName *string    `json:"responsible_user_name"`
	DueDate             *time.Time `json:"due_date"`
	Status              string     `json:"status"`
	CreatedAt           time.Time  `json:"created_at"`
	UpdatedAt           time.Time  `json:"updated_at"`
}

type CreateMeetingDecisionRequest struct {
	Title             string `json:"title" binding:"required"`
	Description       string `json:"description"`
	ResponsibleUserID *int   `json:"responsible_user_id"`
	DueDate           string `json:"due_date"`
	Status            string `json:"status"`
}
