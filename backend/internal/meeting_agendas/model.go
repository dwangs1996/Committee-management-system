package meeting_agendas

import "time"

type MeetingAgendaResponse struct {
	ID          int       `json:"id"`
	MeetingID   int       `json:"meeting_id"`
	Title       string    `json:"title"`
	Description string    `json:"description"`
	AgendaOrder int       `json:"agenda_order"`
	Status      string    `json:"status"`
	CreatedAt   time.Time `json:"created_at"`
}

type CreateMeetingAgendaRequest struct {
	Title       string `json:"title" binding:"required"`
	Description string `json:"description"`
	AgendaOrder int    `json:"agenda_order"`
	Status      string `json:"status"`
}
