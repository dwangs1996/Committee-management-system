package committees

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

type Handler struct {
	Service *Service
}

func NewHandler(service *Service) *Handler {
	return &Handler{Service: service}
}

func (h *Handler) CreateCommittee(c *gin.Context) {
	var req CreateCommitteeRequest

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

	committee, err := h.Service.CreateCommittee(c.Request.Context(), req, createdBy)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"message":   "Committee created successfully",
		"committee": committee,
	})
}

func (h *Handler) GetAllCommittees(c *gin.Context) {
	committees, err := h.Service.GetAllCommittees(c.Request.Context())
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"message": "Failed to load committees",
			"error":   err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"committees": committees,
	})
}
