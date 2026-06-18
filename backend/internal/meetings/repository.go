package meetings

import (
	"context"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
)

type Repository struct {
	DB *pgxpool.Pool
}

func NewRepository(db *pgxpool.Pool) *Repository {
	return &Repository{DB: db}
}

func parseDate(dateText string) (time.Time, error) {
	return time.Parse("2006-01-02", dateText)
}

func stringOrNil(value string) *string {
	if value == "" {
		return nil
	}

	return &value
}

func (r *Repository) CreateMeeting(ctx context.Context, committeeID int, req CreateMeetingRequest, createdBy *int) (*MeetingResponse, error) {
	meetingDate, err := parseDate(req.MeetingDate)
	if err != nil {
		return nil, err
	}

	status := req.Status
	if status == "" {
		status = "Scheduled"
	}

	query := `
		INSERT INTO meetings (
			committee_id,
			title,
			meeting_date,
			start_time,
			end_time,
			venue,
			status,
			agenda,
			minutes_summary,
			created_by
		)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
		RETURNING
			id,
			committee_id,
			title,
			meeting_date,
			start_time::text,
			end_time::text,
			COALESCE(venue, ''),
			status,
			COALESCE(agenda, ''),
			COALESCE(minutes_summary, ''),
			created_by,
			created_at;
	`

	var meeting MeetingResponse

	err = r.DB.QueryRow(
		ctx,
		query,
		committeeID,
		req.Title,
		meetingDate,
		stringOrNil(req.StartTime),
		stringOrNil(req.EndTime),
		req.Venue,
		status,
		req.Agenda,
		req.MinutesSummary,
		createdBy,
	).Scan(
		&meeting.ID,
		&meeting.CommitteeID,
		&meeting.Title,
		&meeting.MeetingDate,
		&meeting.StartTime,
		&meeting.EndTime,
		&meeting.Venue,
		&meeting.Status,
		&meeting.Agenda,
		&meeting.MinutesSummary,
		&meeting.CreatedBy,
		&meeting.CreatedAt,
	)

	if err != nil {
		return nil, err
	}

	return &meeting, nil
}

func (r *Repository) GetMeetingsByCommitteeID(ctx context.Context, committeeID int) ([]MeetingResponse, error) {
	query := `
		SELECT
			id,
			committee_id,
			title,
			meeting_date,
			start_time::text,
			end_time::text,
			COALESCE(venue, ''),
			status,
			COALESCE(agenda, ''),
			COALESCE(minutes_summary, ''),
			created_by,
			created_at
		FROM meetings
		WHERE committee_id = $1
		ORDER BY meeting_date DESC, start_time DESC;
	`

	rows, err := r.DB.Query(ctx, query, committeeID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var meetings []MeetingResponse

	for rows.Next() {
		var meeting MeetingResponse

		err := rows.Scan(
			&meeting.ID,
			&meeting.CommitteeID,
			&meeting.Title,
			&meeting.MeetingDate,
			&meeting.StartTime,
			&meeting.EndTime,
			&meeting.Venue,
			&meeting.Status,
			&meeting.Agenda,
			&meeting.MinutesSummary,
			&meeting.CreatedBy,
			&meeting.CreatedAt,
		)
		if err != nil {
			return nil, err
		}

		meetings = append(meetings, meeting)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return meetings, nil
}

func (r *Repository) GetAllMeetings(ctx context.Context) ([]MeetingResponse, error) {
	query := `
		SELECT id, committee_id, title, meeting_date, start_time, end_time, venue, status, agenda, minutes_summary, created_by, created_at
		FROM meetings
		ORDER BY meeting_date DESC, id DESC
	`

	rows, err := r.DB.Query(ctx, query)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	meetings := []MeetingResponse{}

	for rows.Next() {
		var meeting MeetingResponse

		err := rows.Scan(
			&meeting.ID,
			&meeting.CommitteeID,
			&meeting.Title,
			&meeting.MeetingDate,
			&meeting.StartTime,
			&meeting.EndTime,
			&meeting.Venue,
			&meeting.Status,
			&meeting.Agenda,
			&meeting.MinutesSummary,
			&meeting.CreatedBy,
			&meeting.CreatedAt,
		)
		if err != nil {
			return nil, err
		}

		meetings = append(meetings, meeting)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return meetings, nil
}

func (r *Repository) UpdateMeeting(ctx context.Context, id int, req UpdateMeetingRequest) (*MeetingResponse, error) {
	query := `
		UPDATE meetings
		SET title = $1,
		    meeting_date = $2,
		    start_time = $3,
		    end_time = $4,
		    venue = $5,
		    status = $6,
		    agenda = $7,
		    minutes_summary = $8,
		    updated_at = CURRENT_TIMESTAMP
		WHERE id = $9
		RETURNING id, committee_id, title, meeting_date, start_time, end_time, venue, status, agenda, minutes_summary, created_by, created_at
	`

	var updatedMeeting MeetingResponse

	err := r.DB.QueryRow(
		ctx,
		query,
		req.Title,
		req.MeetingDate,
		req.StartTime,
		req.EndTime,
		req.Venue,
		req.Status,
		req.Agenda,
		req.MinutesSummary,
		id,
	).Scan(
		&updatedMeeting.ID,
		&updatedMeeting.CommitteeID,
		&updatedMeeting.Title,
		&updatedMeeting.MeetingDate,
		&updatedMeeting.StartTime,
		&updatedMeeting.EndTime,
		&updatedMeeting.Venue,
		&updatedMeeting.Status,
		&updatedMeeting.Agenda,
		&updatedMeeting.MinutesSummary,
		&updatedMeeting.CreatedBy,
		&updatedMeeting.CreatedAt,
	)

	if err != nil {
		return nil, err
	}

	return &updatedMeeting, nil
}
