package users

import (
	"committee-management-system/backend/internal/middleware"

	"github.com/gin-gonic/gin"
)

func RegisterRoutes(router *gin.Engine, handler *Handler, jwtSecret string) {
	userRoutes := router.Group("/api/users")
	userRoutes.Use(middleware.AuthMiddleware(jwtSecret))
	userRoutes.Use(middleware.RequireRole("Administrator"))

	userRoutes.GET("", handler.GetAllUsers)
	userRoutes.POST("", handler.CreateUser)
	userRoutes.PUT("/:userId", handler.UpdateUser)
	userRoutes.PUT("/:userId/reset-password", handler.ResetPassword)
}
