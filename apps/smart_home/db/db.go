package db

import (
	"context"
	"errors"
	"fmt"
	"time"

	"smarthome/models"

	"github.com/jackc/pgx/v5/pgxpool"
)

// DB represents the database connection
type DB struct {
	Pool *pgxpool.Pool
}

// New creates a new DB instance
func New(connString string) (*DB, error) {
	pool, err := pgxpool.New(context.Background(), connString)
	if err != nil {
		return nil, fmt.Errorf("unable to connect to database: %w", err)
	}

	// Test the connection
	if err := pool.Ping(context.Background()); err != nil {
		return nil, fmt.Errorf("unable to ping database: %w", err)
	}

	return &DB{Pool: pool}, nil
}

// Close closes the database connection
func (db *DB) Close() {
	if db.Pool != nil {
		db.Pool.Close()
	}
}

// GetSensors retrieves all sensors from the database
func (db *DB) GetSensors(ctx context.Context) ([]models.Sensor, error) {
	query := `
		SELECT id, name, type, location, value, unit, status, last_updated, created_at
		FROM sensors
		ORDER BY id
	`

	rows, err := db.Pool.Query(ctx, query)
	if err != nil {
		return nil, fmt.Errorf("error querying sensors: %w", err)
	}
	defer rows.Close()

	var sensors []models.Sensor
	for rows.Next() {
		var s models.Sensor
		err := rows.Scan(
			&s.ID,
			&s.Name,
			&s.Type,
			&s.Location,
			&s.Value,
			&s.Unit,
			&s.Status,
			&s.LastUpdated,
			&s.CreatedAt,
		)
		if err != nil {
			return nil, fmt.Errorf("error scanning sensor row: %w", err)
		}
		sensors = append(sensors, s)
	}

	if err := rows.Err(); err != nil {
		return nil, fmt.Errorf("error iterating sensor rows: %w", err)
	}

	return sensors, nil
}

// GetSensorByID retrieves a sensor by its ID
func (db *DB) GetSensorByID(ctx context.Context, id int) (models.Sensor, error) {
	query := `
		SELECT id, name, type, location, value, unit, status, last_updated, created_at
		FROM sensors
		WHERE id = $1
	`

	var s models.Sensor
	err := db.Pool.QueryRow(ctx, query, id).Scan(
		&s.ID,
		&s.Name,
		&s.Type,
		&s.Location,
		&s.Value,
		&s.Unit,
		&s.Status,
		&s.LastUpdated,
		&s.CreatedAt,
	)
	if err != nil {
		return models.Sensor{}, fmt.Errorf("error getting sensor by ID: %w", err)
	}

	return s, nil
}

// DeleteSensor deletes a sensor by its ID
func (db *DB) DeleteSensor(ctx context.Context, id int) error {
	query := "DELETE FROM sensors WHERE id = $1"
	result, err := db.Pool.Exec(ctx, query, id)
	if err != nil {
		return fmt.Errorf("error deleting sensor: %w", err)
	}

	if result.RowsAffected() == 0 {
		return errors.New("sensor not found")
	}

	return nil
}

// UpdateSensorValue updates the value and status of a sensor
func (db *DB) UpdateSensorValue(ctx context.Context, id int, value float64, status string) error {
	query := `
		UPDATE sensors
		SET value = $1, status = $2, last_updated = $3
		WHERE id = $4
	`

	result, err := db.Pool.Exec(ctx, query, value, status, time.Now(), id)
	if err != nil {
		return fmt.Errorf("error updating sensor value: %w", err)
	}

	if result.RowsAffected() == 0 {
		return errors.New("sensor not found")
	}

	return nil
}
