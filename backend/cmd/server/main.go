package main

import (
	"context"
	"log"
	"net/http"

	"committee-management-system/backend/internal/action_items"
	"committee-management-system/backend/internal/auth"
	"committee-management-system/backend/internal/committee_members"
	"committee-management-system/backend/internal/committees"
	"committee-management-system/backend/internal/config"
	"committee-management-system/backend/internal/dashboard"
	"committee-management-system/backend/internal/database"
	"committee-management-system/backend/internal/meeting_agendas"
	"committee-management-system/backend/internal/meeting_decisions"
	"committee-management-system/backend/internal/meeting_documents"
	"committee-management-system/backend/internal/meetings"
	"committee-management-system/backend/internal/users"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func main() {
	cfg := config.LoadConfig()

	dbpool, err := database.ConnectDB(cfg)
	if err != nil {
		log.Fatal("Failed to connect to database: ", err)
	}
	defer dbpool.Close()

	router := gin.Default()
	router.Static("/uploads", "./uploads")

	router.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:5173"},
		AllowMethods:     []string{"GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization"},
		AllowCredentials: true,
	}))

	authRepo := auth.NewRepository(dbpool)
	authService := auth.NewService(authRepo)
	authHandler := auth.NewHandler(authService)
	auth.RegisterRoutes(router, authHandler, cfg.JWTSecret)

	usersRepo := users.NewRepository(dbpool)
	usersService := users.NewService(usersRepo)
	usersHandler := users.NewHandler(usersService)
	users.RegisterRoutes(router, usersHandler, cfg.JWTSecret)

	committeesRepo := committees.NewRepository(dbpool)
	committeesService := committees.NewService(committeesRepo)
	committeesHandler := committees.NewHandler(committeesService)
	committees.RegisterRoutes(router, committeesHandler, cfg.JWTSecret)

	committeeMembersRepo := committee_members.NewRepository(dbpool)
	committeeMembersService := committee_members.NewService(committeeMembersRepo)
	committeeMembersHandler := committee_members.NewHandler(committeeMembersService)
	committee_members.RegisterRoutes(router, committeeMembersHandler, cfg.JWTSecret)

	meetingsRepo := meetings.NewRepository(dbpool)
	meetingsService := meetings.NewService(meetingsRepo)
	meetingsHandler := meetings.NewHandler(meetingsService)
	meetings.RegisterRoutes(router, meetingsHandler, cfg.JWTSecret)

	meetingAgendasRepo := meeting_agendas.NewRepository(dbpool)
	meetingAgendasService := meeting_agendas.NewService(meetingAgendasRepo)
	meetingAgendasHandler := meeting_agendas.NewHandler(meetingAgendasService)
	meeting_agendas.RegisterRoutes(router, meetingAgendasHandler, cfg.JWTSecret)

	meetingDecisionsRepo := meeting_decisions.NewRepository(dbpool)
	meetingDecisionsService := meeting_decisions.NewService(meetingDecisionsRepo)
	meetingDecisionsHandler := meeting_decisions.NewHandler(meetingDecisionsService)
	meeting_decisions.RegisterRoutes(router, meetingDecisionsHandler, cfg.JWTSecret)

	actionItemsRepo := action_items.NewRepository(dbpool)
	actionItemsService := action_items.NewService(actionItemsRepo)
	actionItemsHandler := action_items.NewHandler(actionItemsService)
	action_items.RegisterRoutes(router, actionItemsHandler, cfg.JWTSecret)

	meetingDocumentsRepo := meeting_documents.NewRepository(dbpool)
	meetingDocumentsService := meeting_documents.NewService(meetingDocumentsRepo)
	meetingDocumentsHandler := meeting_documents.NewHandler(meetingDocumentsService)
	meeting_documents.RegisterRoutes(router, meetingDocumentsHandler, cfg.JWTSecret)

	dashboardRepo := dashboard.NewRepository(dbpool)
	dashboardService := dashboard.NewService(dashboardRepo)
	dashboardHandler := dashboard.NewHandler(dashboardService)
	dashboard.RegisterRoutes(router, dashboardHandler, cfg.JWTSecret)

	router.GET("/api/health", func(c *gin.Context) {
		err := dbpool.Ping(context.Background())
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{
				"status":   "error",
				"database": "disconnected",
				"message":  err.Error(),
			})
			return
		}

		c.JSON(http.StatusOK, gin.H{
			"status":   "ok",
			"database": "connected",
		})
	})

	log.Println("Server running on port " + cfg.AppPort)

	err = router.Run(":" + cfg.AppPort)
	if err != nil {
		log.Fatal("Failed to start server: ", err)
	}
}
