package committee_members

import (
	"committee-management-system/backend/internal/middleware"

	"github.com/gin-gonic/gin"
)

func RegisterRoutes(router *gin.Engine, handler *Handler, jwtSecret string) {
	memberRoutes := router.Group("/api/committees/:committeeId/members")
	memberRoutes.Use(middleware.AuthMiddleware(jwtSecret))

	memberRoutes.GET("", handler.GetMembersByCommitteeID)
	memberRoutes.POST("", handler.AddMember)
}
