package action_items

import (
	"committee-management-system/backend/internal/middleware"

	"github.com/gin-gonic/gin"
)

func RegisterRoutes(router *gin.Engine, handler *Handler, jwtSecret string) {
	actionItemRoutes := router.Group("/api/meetings/:meetingId/action-items")
	actionItemRoutes.Use(middleware.AuthMiddleware(jwtSecret))

	actionItemRoutes.GET("", handler.GetActionItemsByMeetingID)
	actionItemRoutes.POST("", handler.CreateActionItem)
	actionItemRoutes.GET("/all", handler.GetAllActionItems)
	actionItemRoutes.PATCH("/:actionItemId/status", handler.UpdateActionItemStatus)
}
