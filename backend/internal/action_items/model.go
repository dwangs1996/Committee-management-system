package action_items

import "time"

type ActionItem struct {
	ID               int        `json:"id"`
	MeetingID        int        `json:"meeting_id"`
	DecisionID       *int       `json:"decision_id"`
	Title            string     `json:"title"`
	Description      string     `json:"description"`
	AssignedUserID   *int       `json:"assigned_user_id"`
	AssignedUserName *string    `json:"assigned_user_name"`
	DueDate          *time.Time `json:"due_date"`
	Priority         string     `json:"priority"`
	Status           string     `json:"status"`
	CreatedAt        time.Time  `json:"created_at"`
	UpdatedAt        time.Time  `json:"updated_at"`
}

type CreateActionItemRequest struct {
	DecisionID     *int   `json:"decision_id"`
	Title          string `json:"title" binding:"required"`
	Description    string `json:"description"`
	AssignedUserID *int   `json:"assigned_user_id"`
	DueDate        string `json:"due_date"`
	Priority       string `json:"priority"`
	Status         string `json:"status"`
}

type UpdateActionItemStatusRequest struct {
	Status string `json:"status" binding:"required"`
}
