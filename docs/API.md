# Elevator Design Software API Documentation

## Base URL
```
http://localhost:3001/api
```

## Traffic Analysis

### POST /traffic/analyze
Perform comprehensive traffic analysis.

**Request Body:**
```json
{
  "buildingParams": {
    "buildingType": "office",
    "numberOfFloors": 10,
    "interfloorDistance": 12,
    "buildingPopulation": 500,
    "trafficPattern": "up-peak"
  },
  "elevatorParams": {
    "ratedSpeed": 200,
    "carCapacity": 13,
    "doorType": "center-opening",
    "doorWidth": 42
  },
  "numberOfElevators": 2
}
```

**Response:**
```json
{
  "roundTripTime": 120.5,
  "averagePassengersPerTrip": 10.2,
  "averageStops": 7.5,
  "highestReversalFloor": 8.2,
  "handlingCapacity": 50.8,
  "interval": 60.25,
  "numberOfElevatorsRequired": 2,
  "waitingTime": 39.2,
  "qualityOfService": "good"
}
```

### POST /traffic/optimize
Optimize elevator system configuration.

**Request Body:**
```json
{
  "buildingParams": { ... },
  "elevatorParams": { ... },
  "targetInterval": 30,
  "targetWaitingTime": 25
}
```

## Products

### GET /products
Get all products or filter by query parameters.

**Query Parameters:**
- `manufacturer` - Filter by manufacturer ID
- `type` - Filter by elevator type

### GET /products/:id
Get product by ID.

### POST /products/search
Search products based on criteria.

**Request Body:**
```json
{
  "buildingType": "office",
  "numberOfFloors": 10,
  "requiredCapacity": 13,
  "requiredSpeed": 200
}
```

### POST /products/compare
Compare multiple products.

**Request Body:**
```json
{
  "productIds": ["otis-gen3", "kone-monospace-500"]
}
```

## Compliance

### POST /compliance/ada
Check ADA compliance.

**Request Body:**
```json
{
  "selectedModel": { ... },
  "customSpecifications": { ... }
}
```

### POST /compliance/safety
Check ASME A17.1 safety compliance.

### POST /compliance/check
Perform comprehensive compliance check.

## Reports

### POST /reports/design
Generate comprehensive design report (PDF).

### POST /reports/drawing/plan
Generate hoistway plan drawing (PDF).

### POST /reports/drawing/section
Generate hoistway section drawing (PDF).

### POST /reports/drawing/plan/svg
Generate hoistway plan as SVG.

## BIM

### POST /bim/export
Export elevator design as IFC file.

### POST /bim/metadata
Get BIM export metadata.


