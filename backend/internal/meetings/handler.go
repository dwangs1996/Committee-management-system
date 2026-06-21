package meetings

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

func (h *Handler) CreateMeeting(c *gin.Context) {
	committeeIDText := c.Param("committeeId")

	committeeID, err := strconv.Atoi(committeeIDText)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "Invalid committee ID",
		})
		return
	}

	var req CreateMeetingRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "Invalid request",
			"error":   err.Error(),
		})
		return
	}

	var createdBy *int

	userIDValue, exists := c.Get("user_id")
	if exists {
		if userID, ok := userIDValue.(int); ok {
			createdBy = &userID
		}
	}

	meeting, err := h.Service.CreateMeeting(c.Request.Context(), committeeID, req, createdBy)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"message": "Meeting created successfully",
		"meeting": meeting,
	})
}

func (h *Handler) GetMeetingsByCommitteeID(c *gin.Context) {
	committeeIDText := c.Param("committeeId")

	committeeID, err := strconv.Atoi(committeeIDText)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "Invalid committee ID",
		})
		return
	}

	meetings, err := h.Service.GetMeetingsByCommitteeID(c.Request.Context(), committeeID)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}

	if meetings == nil {
		meetings = []MeetingResponse{}
	}

	c.JSON(http.StatusOK, gin.H{
		"meetings": meetings,
	})
}

func (h *Handler) GetAllMeetings(c *gin.Context) {
	meetings, err := h.Service.GetAllMeetings(c.Request.Context())
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}

	if meetings == nil {
		meetings = []MeetingResponse{}
	}

	c.JSON(http.StatusOK, gin.H{
		"meetings": meetings,
	})
}

func (h *Handler) UpdateMeeting(c *gin.Context) {
	meetingIDText := c.Param("meetingId")

	meetingID, err := strconv.Atoi(meetingIDText)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "Invalid meeting ID",
		})
		return
	}

	var req UpdateMeetingRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "Invalid request",
			"error":   err.Error(),
		})
		return
	}

	meeting, err := h.Service.UpdateMeeting(c.Request.Context(), meetingID, req)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Meeting updated successfully",
		"meeting": meeting,
	})
}
