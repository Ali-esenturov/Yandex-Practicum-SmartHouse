package services

import (
	"encoding/json"
	"fmt"
	"net/http"
	"time"
)

// TelemetryService handles fetching sensor states from telemetry-service
type TelemetryService struct {
	BaseURL    string
	HTTPClient *http.Client
}

// SensorState represents a unified state model returned by telemetry-service
type SensorState struct {
	SensorID    string    `json:"sensorId"`
	Type        string    `json:"type"`
	Name        string    `json:"name"`
	Location    string    `json:"location"`
	Value				float64   `json:"value,omitempty"`
	State      	string    `json:"state,omitempty"`
	Timestamp   time.Time `json:"timestamp,omitempty"`
}

// NewTelemetryService creates a new instance of TelemetryService
func NewTelemetryService(baseURL string) *TelemetryService {
	return &TelemetryService{
		BaseURL: baseURL,
		HTTPClient: &http.Client{
			Timeout: 10 * time.Second,
		},
	}
}

func (s *TelemetryService) GetSensorData(sensorID string) (*SensorState, error) {
	url := fmt.Sprintf("%s/sensors/%s/state", s.BaseURL, sensorID)

	resp, err := s.HTTPClient.Get(url)
	if err != nil {
		return nil, fmt.Errorf("error requesting telemetry data: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode == 404 {
		return nil, fmt.Errorf("Sensor not found")
	}

	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("unexpected status code from telemetry-service: %d", resp.StatusCode)
	}

	var sensorResp SensorState
	if err := json.NewDecoder(resp.Body).Decode(&sensorResp); err != nil {
		return nil, fmt.Errorf("error decoding telemetry response: %w", err)
	}

	return &sensorResp, nil
}

// GetAllSensors fetches all sensors with current state for a given user
func (s *TelemetryService) GetAllSensors(userID string) ([]SensorState, error) {
	url := fmt.Sprintf("%s/sensors?userId=%s", s.BaseURL, userID)

	resp, err := s.HTTPClient.Get(url)
	if err != nil {
		return nil, fmt.Errorf("error fetching telemetry data: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("telemetry-service returned status %d", resp.StatusCode)
	}

	var sensors []SensorState
	if err := json.NewDecoder(resp.Body).Decode(&sensors); err != nil {
		return nil, fmt.Errorf("error decoding telemetry response: %w", err)
	}

	return sensors, nil
}

// GetSensorsByType fetches sensors for a given user and specific sensor type (temperature, light, gate)
func (s *TelemetryService) GetSensorsByType(userID, sensorType string) ([]SensorState, error) {
	url := fmt.Sprintf("%s/sensors?userId=%s&sensorType=%s", s.BaseURL, userID, sensorType)

	resp, err := s.HTTPClient.Get(url)
	if err != nil {
		return nil, fmt.Errorf("error fetching telemetry data: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("telemetry-service returned status %d", resp.StatusCode)
	}

	var sensors []SensorState
	if err := json.NewDecoder(resp.Body).Decode(&sensors); err != nil {
		return nil, fmt.Errorf("error decoding telemetry response: %w", err)
	}

	return sensors, nil
}
