package auth

import (
	"committee-management-system/backend/internal/middleware"

	"github.com/gin-gonic/gin"
)

func RegisterRoutes(router *gin.Engine, handler *Handler, jwtSecret string) {
	authRoutes := router.Group("/api/auth")

	authRoutes.POST("/login", handler.Login)

	protectedAuthRoutes := router.Group("/api/auth")
	protectedAuthRoutes.Use(middleware.AuthMiddleware(jwtSecret))
	protectedAuthRoutes.GET("/me", handler.Me)
}
