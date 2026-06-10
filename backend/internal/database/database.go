package database

import (
	"context"
	"fmt"
	"log"

	"committee-management-system/backend/internal/config"

	"github.com/jackc/pgx/v5/pgxpool"
)

func ConnectDB(cfg config.Config) (*pgxpool.Pool, error) {
	connString := fmt.Sprintf(
		"user=%s password=%s host=%s port=%s dbname=%s sslmode=disable",
		cfg.DBUser,
		cfg.DBPassword,
		cfg.DBHost,
		cfg.DBPort,
		cfg.DBName,
	)

	dbpool, err := pgxpool.New(context.Background(), connString)
	if err != nil {
		return nil, err
	}

	err = dbpool.Ping(context.Background())
	if err != nil {
		return nil, err
	}

	log.Println("Database connected successfully")
	return dbpool, nil
}
