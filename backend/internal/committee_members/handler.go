package committee_members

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

func (h *Handler) AddMember(c *gin.Context) {
	committeeIDText := c.Param("committeeId")

	committeeID, err := strconv.Atoi(committeeIDText)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "Invalid committee ID",
		})
		return
	}

	var req AddCommitteeMemberRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "Invalid request",
			"error":   err.Error(),
		})
		return
	}

	member, err := h.Service.AddMember(c.Request.Context(), committeeID, req)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"message": "Committee member added successfully",
		"member":  member,
	})
}

func (h *Handler) GetMembersByCommitteeID(c *gin.Context) {
	committeeIDText := c.Param("committeeId")

	committeeID, err := strconv.Atoi(committeeIDText)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "Invalid committee ID",
		})
		return
	}

	members, err := h.Service.GetMembersByCommitteeID(c.Request.Context(), committeeID)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}

	if members == nil {
		members = []CommitteeMemberResponse{}
	}

	c.JSON(http.StatusOK, gin.H{
		"members": members,
	})
}
