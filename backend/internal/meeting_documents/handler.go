package meeting_documents

import (
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"time"

	"github.com/gin-gonic/gin"
)

type Handler struct {
	Service *Service
}

func NewHandler(service *Service) *Handler {
	return &Handler{Service: service}
}

func (h *Handler) CreateDocument(c *gin.Context) {
	meetingIDText := c.Param("meetingId")

	meetingID, err := strconv.Atoi(meetingIDText)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "Invalid meeting ID",
		})
		return
	}

	var uploadedBy *int

	userIDValue, exists := c.Get("user_id")
	if exists {
		if userID, ok := userIDValue.(int); ok {
			uploadedBy = &userID
		}
	}

	title := c.PostForm("title")
	documentType := c.PostForm("document_type")
	description := c.PostForm("description")

	if title == "" {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "document title is required",
		})
		return
	}

	if documentType == "" {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "document type is required",
		})
		return
	}

	file, err := c.FormFile("file")
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "file is required",
		})
		return
	}

	uploadDir := "uploads"

	if err := os.MkdirAll(uploadDir, os.ModePerm); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"message": "failed to create uploads folder",
		})
		return
	}

	originalFileName := filepath.Base(file.Filename)
	savedFileName := fmt.Sprintf("%d_%s", time.Now().UnixNano(), originalFileName)
	filePath := filepath.Join(uploadDir, savedFileName)

	if err := c.SaveUploadedFile(file, filePath); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"message": "failed to save uploaded file",
		})
		return
	}

	req := CreateMeetingDocumentRequest{
		Title:        title,
		DocumentType: documentType,
		FileName:     originalFileName,
		FilePath:     filePath,
		Description:  description,
	}

	document, err := h.Service.CreateDocument(c.Request.Context(), meetingID, uploadedBy, req)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"message":  "Document uploaded successfully",
		"document": document,
	})
}

func (h *Handler) GetDocumentsByMeetingID(c *gin.Context) {
	meetingIDText := c.Param("meetingId")

	meetingID, err := strconv.Atoi(meetingIDText)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "Invalid meeting ID",
		})
		return
	}

	documents, err := h.Service.GetDocumentsByMeetingID(c.Request.Context(), meetingID)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}

	if documents == nil {
		documents = []MeetingDocument{}
	}

	c.JSON(http.StatusOK, gin.H{
		"documents": documents,
	})
}
