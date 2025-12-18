-- Elevator Design Software Database Schema

-- Manufacturers table
CREATE TABLE IF NOT EXISTS manufacturers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    website VARCHAR(255),
    brochure_library_url VARCHAR(255),
    planning_tools_url VARCHAR(255),
    bim_tools_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Elevator models/products table
CREATE TABLE IF NOT EXISTS elevator_models (
    id SERIAL PRIMARY KEY,
    manufacturer_id INTEGER REFERENCES manufacturers(id) ON DELETE CASCADE,
    series VARCHAR(100) NOT NULL,
    model_name VARCHAR(100),
    type VARCHAR(50) NOT NULL, -- 'hydraulic', 'geared-traction', 'gearless-traction', 'mrl'
    brochure_url VARCHAR(255),
    brochure_version VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(manufacturer_id, series)
);

-- Model dimensions table
CREATE TABLE IF NOT EXISTS model_dimensions (
    id SERIAL PRIMARY KEY,
    model_id INTEGER REFERENCES elevator_models(id) ON DELETE CASCADE,
    dimension_type VARCHAR(50) NOT NULL, -- 'hoistway-width', 'hoistway-depth', 'car-width', 'car-depth', 'door-width', 'door-height', 'pit-depth', 'overhead-clearance'
    value_min DECIMAL(10, 2),
    value_max DECIMAL(10, 2),
    unit VARCHAR(20) NOT NULL DEFAULT 'inches',
    conditions JSONB, -- e.g., {"doorType": "center-opening", "seismic": false}
    notes TEXT
);

-- Performance specifications table
CREATE TABLE IF NOT EXISTS performance_specs (
    id SERIAL PRIMARY KEY,
    model_id INTEGER REFERENCES elevator_models(id) ON DELETE CASCADE,
    capacity_min INTEGER, -- in lbs
    capacity_max INTEGER,
    speed_min DECIMAL(5, 2), -- in fpm
    speed_max DECIMAL(5, 2),
    speed_options JSONB, -- array of available speeds
    max_travel DECIMAL(10, 2), -- in feet
    max_stops INTEGER
);

-- Technical specifications table
CREATE TABLE IF NOT EXISTS technical_specs (
    id SERIAL PRIMARY KEY,
    model_id INTEGER REFERENCES elevator_models(id) ON DELETE CASCADE,
    drive_system VARCHAR(255),
    suspension_media VARCHAR(50), -- 'steel-rope', 'coated-belt', 'belt'
    control_system VARCHAR(255),
    motor_type VARCHAR(255),
    regenerative_drive BOOLEAN DEFAULT false,
    energy_efficiency_rating VARCHAR(50)
);

-- Model features table
CREATE TABLE IF NOT EXISTS model_features (
    id SERIAL PRIMARY KEY,
    model_id INTEGER REFERENCES elevator_models(id) ON DELETE CASCADE,
    feature_type VARCHAR(50) NOT NULL, -- 'standard', 'optional', 'safety'
    feature_name VARCHAR(255) NOT NULL,
    description TEXT
);

-- Compliance standards table
CREATE TABLE IF NOT EXISTS compliance_standards (
    id SERIAL PRIMARY KEY,
    model_id INTEGER REFERENCES elevator_models(id) ON DELETE CASCADE,
    standard_code VARCHAR(50) NOT NULL, -- 'ASME A17.1', 'EN 81-20/50', etc.
    compliant BOOLEAN DEFAULT true,
    notes TEXT
);

-- Elevator designs table (user-created designs)
CREATE TABLE IF NOT EXISTS elevator_designs (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    building_type VARCHAR(50) NOT NULL,
    number_of_floors INTEGER NOT NULL,
    interfloor_distance DECIMAL(5, 2), -- in feet
    building_population INTEGER,
    traffic_pattern VARCHAR(50), -- 'up-peak', 'down-peak', 'two-way', 'interfloor'
    selected_model_id INTEGER REFERENCES elevator_models(id),
    design_data JSONB NOT NULL, -- Complete design specification
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Traffic analysis results table
CREATE TABLE IF NOT EXISTS traffic_analysis_results (
    id SERIAL PRIMARY KEY,
    design_id INTEGER REFERENCES elevator_designs(id) ON DELETE CASCADE,
    round_trip_time DECIMAL(8, 2), -- in seconds
    average_passengers_per_trip DECIMAL(5, 2),
    average_stops DECIMAL(5, 2),
    highest_reversal_floor DECIMAL(5, 2),
    handling_capacity DECIMAL(8, 2), -- passengers per 5 minutes
    interval DECIMAL(8, 2), -- seconds
    waiting_time DECIMAL(8, 2), -- seconds
    number_of_elevators INTEGER,
    analysis_data JSONB, -- Complete analysis results
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Compliance check results table
CREATE TABLE IF NOT EXISTS compliance_check_results (
    id SERIAL PRIMARY KEY,
    design_id INTEGER REFERENCES elevator_designs(id) ON DELETE CASCADE,
    check_type VARCHAR(50) NOT NULL, -- 'ada', 'asme-a17.1', 'local-code'
    compliant BOOLEAN NOT NULL,
    violations JSONB, -- Array of violation objects
    recommendations JSONB, -- Array of recommendation objects
    checked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_elevator_models_manufacturer ON elevator_models(manufacturer_id);
CREATE INDEX IF NOT EXISTS idx_elevator_models_type ON elevator_models(type);
CREATE INDEX IF NOT EXISTS idx_model_dimensions_model ON model_dimensions(model_id);
CREATE INDEX IF NOT EXISTS idx_performance_specs_model ON performance_specs(model_id);
CREATE INDEX IF NOT EXISTS idx_elevator_designs_building_type ON elevator_designs(building_type);
CREATE INDEX IF NOT EXISTS idx_traffic_analysis_design ON traffic_analysis_results(design_id);
CREATE INDEX IF NOT EXISTS idx_compliance_check_design ON compliance_check_results(design_id);


