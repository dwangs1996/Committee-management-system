package action_items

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

func (h *Handler) CreateActionItem(c *gin.Context) {
	meetingIDText := c.Param("meetingId")

	meetingID, err := strconv.Atoi(meetingIDText)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "Invalid meeting ID",
		})
		return
	}

	var req CreateActionItemRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "Invalid request",
			"error":   err.Error(),
		})
		return
	}

	item, err := h.Service.CreateActionItem(c.Request.Context(), meetingID, req)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"message":     "Action item created successfully",
		"action_item": item,
	})
}

func (h *Handler) GetActionItemsByMeetingID(c *gin.Context) {
	meetingIDText := c.Param("meetingId")

	meetingID, err := strconv.Atoi(meetingIDText)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "Invalid meeting ID",
		})
		return
	}

	items, err := h.Service.GetActionItemsByMeetingID(c.Request.Context(), meetingID)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}

	if items == nil {
		items = []ActionItem{}
	}

	c.JSON(http.StatusOK, gin.H{
		"action_items": items,
	})
}

func (h *Handler) GetAllActionItems(c *gin.Context) {
	items, err := h.Service.GetAllActionItems(c.Request.Context())
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}

	if items == nil {
		items = []ActionItem{}
	}

	c.JSON(http.StatusOK, gin.H{
		"action_items": items,
	})
}

func (h *Handler) UpdateActionItemStatus(c *gin.Context) {
	actionItemIDText := c.Param("actionItemId")

	actionItemID, err := strconv.Atoi(actionItemIDText)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "Invalid action item ID",
		})
		return
	}

	var req UpdateActionItemStatusRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "Invalid request",
			"error":   err.Error(),
		})
		return
	}

	item, err := h.Service.UpdateActionItemStatus(c.Request.Context(), actionItemID, req.Status)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message":     "Action item status updated successfully",
		"action_item": item,
	})
}
