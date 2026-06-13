package meeting_agendas

import (
	"committee-management-system/backend/internal/middleware"

	"github.com/gin-gonic/gin"
)

func RegisterRoutes(router *gin.Engine, handler *Handler, jwtSecret string) {
	agendaRoutes := router.Group("/api/meetings/:meetingId/agendas")
	agendaRoutes.Use(middleware.AuthMiddleware(jwtSecret))

	agendaRoutes.GET("", handler.GetAgendasByMeetingID)
	agendaRoutes.POST("", handler.CreateAgenda)
}
