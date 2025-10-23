package services

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http"
	"time"

	"smarthome/models"
)

type SensorResponse struct {
	Id			 string `json:"id"`
	Name     string `json:"name"`
	Type     string `json:"type"`
	Location string `json:"location"`
	UserId   string `json:"user_id"`
}

// SensorsService handles communication with the sensors-service API
type SensorsService struct {
	BaseURL    string
	HTTPClient *http.Client
}

func NewSensorsService(baseURL string) *SensorsService {
	return &SensorsService{
		BaseURL: baseURL,
		HTTPClient: &http.Client{
			Timeout: 10 * time.Second,
		},
	}
}

// CreateSensor sends a POST request to sensors-service with the given data
func (s *SensorsService) CreateSensor(req models.SensorCreate) (*SensorResponse, error) {
	url := fmt.Sprintf("%s/sensors", s.BaseURL)

	body, err := json.Marshal(req)
	if err != nil {
		return nil, fmt.Errorf("failed to marshal request body: %w", err)
	}

	fmt.Printf("Sending to sensors-service: %s\n", string(body))
	fmt.Printf("Sending to sensors-service URL: %s\n", string(url))

	resp, err := s.HTTPClient.Post(url, "application/json", bytes.NewBuffer(body))
	if err != nil {
		return nil, fmt.Errorf("failed to send request to sensors-service: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK && resp.StatusCode != http.StatusCreated {
		return nil, fmt.Errorf("unexpected status code from sensors-service: %d", resp.StatusCode)
	}

	var sensorResp SensorResponse
	if err := json.NewDecoder(resp.Body).Decode(&sensorResp); err != nil {
		return nil, fmt.Errorf("failed to decode sensors-service response: %w", err)
	}

	return &sensorResp, nil
}

func (s *SensorsService) UpdateSensor(sensorID string, updateReq *models.UpdateSensorRequest) error {
	if updateReq == nil {
		return nil
	}

	url := fmt.Sprintf("%s/sensors/%s", s.BaseURL, sensorID)

	body, err := json.Marshal(updateReq)
	if err != nil {
		return fmt.Errorf("failed to marshal update request: %w", err)
	}

	req, err := http.NewRequest(http.MethodPut, url, bytes.NewBuffer(body))
	if err != nil {
		return fmt.Errorf("failed to create request: %w", err)
	}
	req.Header.Set("Content-Type", "application/json")

	resp, err := s.HTTPClient.Do(req)
	if err != nil {
		return fmt.Errorf("failed to send update request: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		if resp.StatusCode == 404 {
			return fmt.Errorf("Sensor not found")
		}

		return fmt.Errorf("unexpected status code from sensors-service: %d", resp.StatusCode)
	}

	return nil
}

func (s *SensorsService) DeleteSensor(sensorID string) error {
	url := fmt.Sprintf("%s/sensors/%s", s.BaseURL, sensorID)

	// third argument (body) must be nil for DELETE
	req, err := http.NewRequest(http.MethodDelete, url, nil)
	if err != nil {
		return fmt.Errorf("failed to create delete request: %w", err)
	}

	resp, err := s.HTTPClient.Do(req)
	if err != nil {
		return fmt.Errorf("failed to send delete request: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK && resp.StatusCode != http.StatusNoContent {
		return fmt.Errorf("unexpected status code from sensors-service: %s", resp.StatusCode)
	}

	return nil
}
