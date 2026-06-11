package middleware

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func AuthMiddleware(jwtSecret string) gin.HandlerFunc {
	return func(c *gin.Context) {
		authHeader := c.GetHeader("Authorization")

		if authHeader == "" {
			c.JSON(http.StatusUnauthorized, gin.H{
				"message": "Authorization header is required",
			})
			c.Abort()
			return
		}

		if !strings.HasPrefix(authHeader, "Bearer ") {
			c.JSON(http.StatusUnauthorized, gin.H{
				"message": "Authorization header must start with Bearer",
			})
			c.Abort()
			return
		}

		tokenString := strings.TrimPrefix(authHeader, "Bearer ")

		token, err := jwt.Parse(tokenString, func(token *jwt.Token) (interface{}, error) {
			return []byte(jwtSecret), nil
		})

		if err != nil || !token.Valid {
			c.JSON(http.StatusUnauthorized, gin.H{
				"message": "Invalid or expired token",
			})
			c.Abort()
			return
		}

		claims, ok := token.Claims.(jwt.MapClaims)
		if !ok {
			c.JSON(http.StatusUnauthorized, gin.H{
				"message": "Invalid token claims",
			})
			c.Abort()
			return
		}

		userIDFloat, ok := claims["user_id"].(float64)
		if !ok {
			c.JSON(http.StatusUnauthorized, gin.H{
				"message": "Invalid user ID in token",
			})
			c.Abort()
			return
		}

		email, _ := claims["email"].(string)
		fullName, _ := claims["full_name"].(string)

		var roles []string
		if roleValues, ok := claims["roles"].([]interface{}); ok {
			for _, roleValue := range roleValues {
				if role, ok := roleValue.(string); ok {
					roles = append(roles, role)
				}
			}
		}

		c.Set("user_id", int(userIDFloat))
		c.Set("email", email)
		c.Set("full_name", fullName)
		c.Set("roles", roles)

		c.Next()
	}
}

func RequireRole(requiredRole string) gin.HandlerFunc {
	return func(c *gin.Context) {
		rolesValue, exists := c.Get("roles")
		if !exists {
			c.JSON(http.StatusForbidden, gin.H{
				"message": "User roles not found",
			})
			c.Abort()
			return
		}

		roles, ok := rolesValue.([]string)
		if !ok {
			c.JSON(http.StatusForbidden, gin.H{
				"message": "Invalid user roles",
			})
			c.Abort()
			return
		}

		for _, role := range roles {
			if role == requiredRole {
				c.Next()
				return
			}
		}

		c.JSON(http.StatusForbidden, gin.H{
			"message": "You do not have permission to access this resource",
		})
		c.Abort()
	}
}
