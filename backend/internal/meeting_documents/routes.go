package meeting_documents

import (
	"committee-management-system/backend/internal/middleware"

	"github.com/gin-gonic/gin"
)

func RegisterRoutes(router *gin.Engine, handler *Handler, jwtSecret string) {
	documentRoutes := router.Group("/api/meetings/:meetingId/documents")
	documentRoutes.Use(middleware.AuthMiddleware(jwtSecret))

	documentRoutes.GET("", handler.GetDocumentsByMeetingID)
	documentRoutes.POST("", handler.CreateDocument)
}
