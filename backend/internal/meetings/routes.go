package meetings

import (
	"committee-management-system/backend/internal/middleware"

	"github.com/gin-gonic/gin"
)

func RegisterRoutes(router *gin.Engine, handler *Handler, jwtSecret string) {
	meetingRoutes := router.Group("/api/committees/:committeeId/meetings")
	meetingRoutes.Use(middleware.AuthMiddleware(jwtSecret))

	meetingRoutes.GET("", handler.GetMeetingsByCommitteeID)
	meetingRoutes.POST("", handler.CreateMeeting)
	meetingRoutes.GET("/all", handler.GetAllMeetings)
	meetingRoutes.PUT("/:meetingId", handler.UpdateMeeting)
}
