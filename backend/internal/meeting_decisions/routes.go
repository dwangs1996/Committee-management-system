package meeting_decisions

import (
	"committee-management-system/backend/internal/middleware"

	"github.com/gin-gonic/gin"
)

func RegisterRoutes(router *gin.Engine, handler *Handler, jwtSecret string) {
	decisionRoutes := router.Group("/api/meetings/:meetingId/decisions")
	decisionRoutes.Use(middleware.AuthMiddleware(jwtSecret))

	decisionRoutes.GET("", handler.GetDecisionsByMeetingID)
	decisionRoutes.POST("", handler.CreateDecision)
}
