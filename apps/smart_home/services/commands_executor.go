package services

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http"
	"time"

	"smarthome/models"
)

type CommandsExecutorService struct {
	BaseURL    string
	HTTPClient *http.Client
}

func NewCommandsExecutorService(baseURL string) *CommandsExecutorService {
	return &CommandsExecutorService{
		BaseURL: baseURL,
		HTTPClient: &http.Client{
			Timeout: 10 * time.Second,
		},
	}
}

func (s *CommandsExecutorService) SendTemperatureCommand(sensorID string, cmd *models.TemperatureCommandRequest) error {
	if cmd.State == "" && cmd.Value == nil {
		return nil
	}

	url := fmt.Sprintf("%s/temperature/%s/state", s.BaseURL, sensorID)
	fmt.Printf("Sending to commands-executor URL: %s\n", string(url))

	body, err := json.Marshal(cmd)
	fmt.Printf("Sending to commands-executor: %s\n", string(body))
	if err != nil {
		return fmt.Errorf("failed to marshal command request: %w", err)
	}

	req, err := http.NewRequest(http.MethodPut, url, bytes.NewBuffer(body))
	if err != nil {
		return fmt.Errorf("failed to create request: %w", err)
	}
	req.Header.Set("Content-Type", "application/json")

	resp, err := s.HTTPClient.Do(req)
	if err != nil {
		return fmt.Errorf("request failed: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return fmt.Errorf("unexpected status code from commands-executor: %d", resp.StatusCode)
	}

	return nil
}
