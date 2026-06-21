package meeting_decisions

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

type Handler struct {
	Service *Service
}

func NewHandler(service *Service) *Handler {
	return &Handler{Service: service}
}

func (h *Handler) CreateDecision(c *gin.Context) {
	meetingIDText := c.Param("meetingId")

	meetingID, err := strconv.Atoi(meetingIDText)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "Invalid meeting ID",
		})
		return
	}

	var req CreateMeetingDecisionRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "Invalid request",
			"error":   err.Error(),
		})
		return
	}

	decision, err := h.Service.CreateDecision(c.Request.Context(), meetingID, req)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"message":  "Decision created successfully",
		"decision": decision,
	})
}

func (h *Handler) GetDecisionsByMeetingID(c *gin.Context) {
	meetingIDText := c.Param("meetingId")

	meetingID, err := strconv.Atoi(meetingIDText)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "Invalid meeting ID",
		})
		return
	}

	decisions, err := h.Service.GetDecisionsByMeetingID(c.Request.Context(), meetingID)
if err != nil {
	c.JSON(http.StatusBadRequest, gin.H{
		"message": err.Error(),
	})
	return
}

if decisions == nil {
	decisions = []MeetingDecision{}
}

c.JSON(http.StatusOK, gin.H{
	"decisions": decisions,
})
}
