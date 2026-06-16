package dashboard

type DashboardSummary struct {
	TotalCommittees   int `json:"total_committees"`
	TotalMeetings     int `json:"total_meetings"`
	OpenActionItems   int `json:"open_action_items"`
	UploadedDocuments int `json:"uploaded_documents"`
}
