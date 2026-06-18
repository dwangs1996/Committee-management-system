package committees

import (
	"committee-management-system/backend/internal/middleware"

	"github.com/gin-gonic/gin"
)

func RegisterRoutes(router *gin.Engine, handler *Handler, jwtSecret string) {
	committeeRoutes := router.Group("/api/committees")
	committeeRoutes.Use(middleware.AuthMiddleware(jwtSecret))

	committeeRoutes.GET("", handler.GetAllCommittees)
	committeeRoutes.POST("", handler.CreateCommittee)
	committeeRoutes.PUT("/:committeeId", handler.UpdateCommittee)
}
