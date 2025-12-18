# API Reference

## Base URL
- Development: `http://localhost:3001/api`
- Production: `https://your-domain.com/api`

## Authentication
Currently, the API does not require authentication. Future versions may include JWT-based authentication.

## Rate Limiting
- Traffic Analysis: 200 requests per 15 minutes
- Products: 200 requests per 15 minutes
- Compliance: 100 requests per 15 minutes
- Reports: 50 requests per 15 minutes
- BIM Export: 50 requests per 15 minutes
- Designs: 200 requests per 15 minutes
- Validation: 200 requests per 15 minutes
- Examples: 100 requests per 15 minutes

## Endpoints

### Health Check

#### GET `/health`
Check API health status.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Traffic Analysis

#### POST `/api/traffic/analyze`
Perform traffic analysis.

**Request Body:**
```json
{
  "buildingParams": {
    "buildingType": "office",
    "numberOfFloors": 10,
    "interfloorDistance": 12,
    "buildingPopulation": 500
  },
  "elevatorParams": {
    "ratedSpeed": 350,
    "carCapacity": 17,
    "doorType": "center-opening",
    "doorWidth": 48,
    "numberOfElevators": 3
  },
  "trafficPattern": "up-peak"
}
```

**Response:**
```json
{
  "roundTripTime": 180.5,
  "handlingCapacity": 12.5,
  "interval": 60.2,
  "waitingTime": 39.1,
  "qualityOfService": "good",
  "recommendations": []
}
```

#### POST `/api/traffic/optimize`
Optimize elevator configuration.

**Request Body:** Same as `/analyze`

**Response:** Same as `/analyze` with optimized parameters

### Products

#### GET `/api/products`
Get all products.

**Query Parameters:**
- `manufacturer` (optional): Filter by manufacturer
- `buildingType` (optional): Filter by building type
- `minCapacity` (optional): Minimum capacity
- `maxCapacity` (optional): Maximum capacity
- `minSpeed` (optional): Minimum speed
- `maxSpeed` (optional): Maximum speed

**Response:**
```json
{
  "products": [
    {
      "id": "otis-gen3",
      "manufacturer": "Otis",
      "model": "Gen3",
      "capacity": 2500,
      "speed": 200,
      "maxFloors": 20,
      "dimensions": { ... }
    }
  ]
}
```

#### POST `/api/products/search`
Search for products matching criteria.

**Request Body:**
```json
{
  "buildingType": "office",
  "numberOfFloors": 10,
  "requiredCapacity": 17,
  "requiredSpeed": 350
}
```

**Response:** Same as GET `/api/products`

#### POST `/api/products/compare`
Compare multiple products.

**Request Body:**
```json
{
  "productIds": ["otis-gen3", "kone-monospace-500"]
}
```

**Response:**
```json
{
  "comparison": [
    {
      "productId": "otis-gen3",
      "specifications": { ... }
    }
  ]
}
```

### Compliance

#### POST `/api/compliance/check`
Check design compliance.

**Request Body:**
```json
{
  "elevatorParams": {
    "carWidth": 68,
    "carDepth": 51,
    "doorWidth": 36
  },
  "buildingParams": {
    "buildingType": "office"
  }
}
```

**Response:**
```json
{
  "adaCompliant": true,
  "asmeCompliant": true,
  "violations": [],
  "recommendations": []
}
```

### Reports

#### POST `/api/reports/generate`
Generate design report.

**Request Body:**
```json
{
  "designId": "design-123",
  "format": "pdf"
}
```

**Response:** PDF file (binary)

### BIM Export

#### POST `/api/bim/export`
Export design as BIM file.

**Request Body:**
```json
{
  "designId": "design-123",
  "format": "ifc"
}
```

**Response:** IFC file (binary)

### Designs

#### GET `/api/designs`
Get all saved designs.

**Response:**
```json
{
  "designs": [
    {
      "id": "design-123",
      "name": "Office Building Design",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

#### POST `/api/designs`
Create a new design.

**Request Body:**
```json
{
  "name": "My Design",
  "buildingParams": { ... },
  "elevatorParams": { ... },
  "trafficAnalysis": { ... }
}
```

**Response:**
```json
{
  "id": "design-123",
  "name": "My Design",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

#### GET `/api/designs/:id`
Get a specific design.

**Response:**
```json
{
  "id": "design-123",
  "name": "My Design",
  "buildingParams": { ... },
  "elevatorParams": { ... },
  "trafficAnalysis": { ... }
}
```

#### PUT `/api/designs/:id`
Update a design.

**Request Body:** Same as POST

**Response:** Updated design object

#### DELETE `/api/designs/:id`
Delete a design.

**Response:**
```json
{
  "success": true
}
```

### Validation

#### POST `/api/validation/validate`
Validate complete design.

**Request Body:**
```json
{
  "buildingParams": { ... },
  "elevatorParams": { ... },
  "selectedProduct": { ... }
}
```

**Response:**
```json
{
  "valid": true,
  "errors": [],
  "warnings": [],
  "recommendations": []
}
```

### Examples

#### GET `/api/examples/buildings`
Get example building configurations.

**Response:**
```json
{
  "examples": [
    {
      "name": "Small Office",
      "buildingParams": { ... }
    }
  ]
}
```

### Test (Development Only)

#### GET `/api/test/validation`
Run validation tests.

**Response:**
```json
{
  "total": 2,
  "passed": 2,
  "failed": 0,
  "results": [ ... ]
}
```

## Error Responses

All errors follow this format:

```json
{
  "error": "Error message",
  "details": { ... }
}
```

**Status Codes:**
- `200`: Success
- `400`: Bad Request
- `403`: Forbidden (e.g., test endpoints in production)
- `404`: Not Found
- `500`: Internal Server Error

## Response Format

All successful responses follow this format:

```json
{
  "data": { ... },
  "message": "Optional message"
}
```

