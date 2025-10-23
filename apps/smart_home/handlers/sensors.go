package handlers

import (
	"log"
	"net/http"

	"smarthome/db"
	"smarthome/models"
	"smarthome/services"

	"github.com/gin-gonic/gin"
)

// SensorHandler handles sensor-related requests
type SensorHandler struct {
	DB                 *db.DB
	TemperatureService *services.TemperatureService
	TelemetryService *services.TelemetryService
	SensorsService *services.SensorsService
	CommandsExecutorService *services.CommandsExecutorService
}

// NewSensorHandler creates a new SensorHandler
func NewSensorHandler(
	db *db.DB,
	temperatureService *services.TemperatureService,
	telemetryService *services.TelemetryService,
	sensorsService *services.SensorsService,
	commandsExecutorService *services.CommandsExecutorService,
) *SensorHandler {
	return &SensorHandler{
		DB:                 db,
		TemperatureService: temperatureService,
		TelemetryService: 	telemetryService,
		SensorsService: 		sensorsService,
		CommandsExecutorService: commandsExecutorService,
	}
}

// RegisterRoutes registers the sensor routes
func (h *SensorHandler) RegisterRoutes(router *gin.RouterGroup) {
	sensors := router.Group("/sensors")
	{
		sensors.GET("/by-user-id/:userId", h.GetSensorsWithUserId)
		sensors.GET("/:id", h.GetSensorByID)
		sensors.POST("", h.CreateSensor)
		sensors.PUT("/:id", h.UpdateSensor)
		sensors.DELETE("/:id", h.DeleteSensor)
		sensors.PATCH("/:id/value", h.UpdateSensorValue)
	}
}

// GetSensorByID handles GET /api/v1/sensors/:id
func (h *SensorHandler) GetSensorByID(c *gin.Context) {
	sensorID := c.Param("id")
	if sensorID == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Sensor ID is required"})
		return
	}

	sensorData, err := h.TelemetryService.GetSensorData(sensorID)
	if err != nil {
		if err.Error() == "Sensor not found" {
			c.JSON(http.StatusNotFound, gin.H{"error": "Sensor not found"})
			return
		}

		log.Printf("Failed to fetch data for sensor %s from telemetry-service: %v", sensorID, err)
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch sensor data"})
		return
	}

	c.JSON(http.StatusOK, sensorData)
}

// CreateSensor handles POST /api/v1/sensors
func (h *SensorHandler) CreateSensor(c *gin.Context) {
	var sensorCreate models.SensorCreate
	if err := c.ShouldBindJSON(&sensorCreate); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	sensor, err := h.SensorsService.CreateSensor(sensorCreate)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, sensor)
}

// UpdateSensor handles PUT /api/v1/sensors/:id
func (h *SensorHandler) UpdateSensor(c *gin.Context) {
	sensorID := c.Param("id")
	if sensorID == "" {
		c.JSON(http.StatusBadRequest, gin.H{ "error": "sensorID is required" })
		return
	}

	var sensorUpdate models.UpdateSensorRequest
	if err := c.ShouldBindJSON(&sensorUpdate); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// --- Send to sensors-service ---
	if sensorUpdate.Name != "" || sensorUpdate.Type != "" || sensorUpdate.Location != "" {
		sensorsReq := &models.UpdateSensorRequest{
			Name:     sensorUpdate.Name,
			Type:     sensorUpdate.Type,
			Location: sensorUpdate.Location,
		}
		if err := h.SensorsService.UpdateSensor(sensorID, sensorsReq); err != nil {
			if err.Error() == "Sensor not found" {
				c.JSON(http.StatusNotFound, gin.H{"error": "Sensor not found"})
				return
			}

			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
	} else {
		c.JSON(http.StatusBadRequest, gin.H{"status": "nothing to update"})
	}

	c.JSON(http.StatusOK, gin.H{"status": "updated successfully"})
}

// DeleteSensor handles DELETE /api/v1/sensors/:id
func (h *SensorHandler) DeleteSensor(c *gin.Context) {
	sensorID := c.Param("id")

	if sensorID == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Sensor ID is required"})
		return
	}

	err := h.SensorsService.DeleteSensor(sensorID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Sensor deleted successfully"})
}

// UpdateSensorValue handles PATCH /api/v1/sensors/:id/value
func (h *SensorHandler) UpdateSensorValue(c *gin.Context) {
	sensorID := c.Param("id")
	if sensorID == "" {
		c.JSON(http.StatusBadRequest, gin.H{ "error": "sensorID is required" })
		return
	}

	var temperatureCommandRequest models.TemperatureCommandRequest
	if err := c.ShouldBindJSON(&temperatureCommandRequest); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// --- Send to commands-executor ---
	if temperatureCommandRequest.State != "" || temperatureCommandRequest.Value != nil {
		cmdReq := &models.TemperatureCommandRequest{
			State: temperatureCommandRequest.State,
			Value: temperatureCommandRequest.Value,
		}
		if err := h.CommandsExecutorService.SendTemperatureCommand(sensorID, cmdReq); err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
	} else {
		c.JSON(http.StatusBadRequest, gin.H{"status": "command is empty"})
	}

	c.JSON(http.StatusOK, gin.H{"message": "Change state and value command is sent successfully"})
}

func (h *SensorHandler) GetSensorsWithUserId(c *gin.Context) {
	userId := c.Param("userId")
	if userId == "" {
		c.JSON(http.StatusBadRequest, gin.H{ "error": "userId is required" })
		return
	}

	sensors, err := h.TelemetryService.GetSensorsByType(userId, "temperature")
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, sensors)
}
