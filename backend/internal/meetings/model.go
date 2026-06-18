package meetings

import "time"

type MeetingResponse struct {
	ID             int       `json:"id"`
	CommitteeID    int       `json:"committee_id"`
	Title          string    `json:"title"`
	MeetingDate    time.Time `json:"meeting_date"`
	StartTime      *string   `json:"start_time"`
	EndTime        *string   `json:"end_time"`
	Venue          string    `json:"venue"`
	Status         string    `json:"status"`
	Agenda         string    `json:"agenda"`
	MinutesSummary string    `json:"minutes_summary"`
	CreatedBy      *int      `json:"created_by"`
	CreatedAt      time.Time `json:"created_at"`
}

type CreateMeetingRequest struct {
	Title          string `json:"title" binding:"required"`
	MeetingDate    string `json:"meeting_date" binding:"required"`
	StartTime      string `json:"start_time"`
	EndTime        string `json:"end_time"`
	Venue          string `json:"venue"`
	Status         string `json:"status"`
	Agenda         string `json:"agenda"`
	MinutesSummary string `json:"minutes_summary"`
}

type UpdateMeetingRequest struct {
	Title          string `json:"title" binding:"required"`
	MeetingDate    string `json:"meeting_date" binding:"required"`
	StartTime      string `json:"start_time"`
	EndTime        string `json:"end_time"`
	Venue          string `json:"venue"`
	Status         string `json:"status"`
	Agenda         string `json:"agenda"`
	MinutesSummary string `json:"minutes_summary"`
}
