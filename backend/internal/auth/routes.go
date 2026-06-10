package auth

import "github.com/gin-gonic/gin"

func RegisterRoutes(router *gin.Engine, handler *Handler) {
	authRoutes := router.Group("/api/auth")

	authRoutes.POST("/login", handler.Login)
}