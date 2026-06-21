package meeting_agendas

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

func (h *Handler) CreateAgenda(c *gin.Context) {
	meetingIDText := c.Param("meetingId")

	meetingID, err := strconv.Atoi(meetingIDText)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "Invalid meeting ID",
		})
		return
	}

	var req CreateMeetingAgendaRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "Invalid request",
			"error":   err.Error(),
		})
		return
	}

	agenda, err := h.Service.CreateAgenda(c.Request.Context(), meetingID, req)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"message": "Agenda item created successfully",
		"agenda":  agenda,
	})
}

func (h *Handler) GetAgendasByMeetingID(c *gin.Context) {
	meetingIDText := c.Param("meetingId")

	meetingID, err := strconv.Atoi(meetingIDText)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "Invalid meeting ID",
		})
		return
	}

	agendas, err := h.Service.GetAgendasByMeetingID(c.Request.Context(), meetingID)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}

	if agendas == nil {
		agendas = []MeetingAgendaResponse{}
	}

	c.JSON(http.StatusOK, gin.H{
		"agendas": agendas,
	})
}
