# Examples and Templates

This guide provides examples and templates for common use cases.

## Example Building Configurations

### Small Office Building
```json
{
  "name": "Small Office Building",
  "buildingType": "office",
  "numberOfFloors": 5,
  "interfloorDistance": 12,
  "buildingPopulation": 200,
  "trafficPattern": "up-peak",
  "arrivalRate": 15
}
```

**Recommended Configuration:**
- Elevator Type: MRL or Geared Traction
- Capacity: 13-17 passengers
- Speed: 200-350 fpm
- Number of Elevators: 2-3

### Mid-Rise Office
```json
{
  "name": "Mid-Rise Office",
  "buildingType": "office",
  "numberOfFloors": 10,
  "interfloorDistance": 12,
  "buildingPopulation": 500,
  "trafficPattern": "up-peak",
  "arrivalRate": 15
}
```

**Recommended Configuration:**
- Elevator Type: Geared or Gearless Traction
- Capacity: 17-21 passengers
- Speed: 350-500 fpm
- Number of Elevators: 3-4

### Residential Building
```json
{
  "name": "Residential Building",
  "buildingType": "residential",
  "numberOfFloors": 8,
  "interfloorDistance": 10,
  "buildingPopulation": 100,
  "trafficPattern": "two-way",
  "arrivalRate": 6
}
```

**Recommended Configuration:**
- Elevator Type: MRL
- Capacity: 13-17 passengers
- Speed: 200-350 fpm
- Number of Elevators: 1-2

### Hotel
```json
{
  "name": "Hotel",
  "buildingType": "hotel",
  "numberOfFloors": 12,
  "interfloorDistance": 10,
  "buildingPopulation": 300,
  "trafficPattern": "batch-arrival",
  "arrivalRate": 12
}
```

**Recommended Configuration:**
- Elevator Type: MRL or Geared Traction
- Capacity: 17-21 passengers
- Speed: 300-400 fpm
- Number of Elevators: 2-3

### Hospital
```json
{
  "name": "Hospital",
  "buildingType": "hospital",
  "numberOfFloors": 6,
  "interfloorDistance": 14,
  "buildingPopulation": 400,
  "trafficPattern": "two-way",
  "arrivalRate": 9
}
```

**Recommended Configuration:**
- Elevator Type: MRL or Geared Traction
- Capacity: 21-25 passengers (for beds)
- Speed: 200-350 fpm
- Door Type: Center-opening (wider)
- Number of Elevators: 3-4

## Example API Requests

### Traffic Analysis Request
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

### Product Search Request
```json
{
  "buildingType": "office",
  "numberOfFloors": 10,
  "requiredCapacity": 17,
  "requiredSpeed": 350,
  "maxFloors": 20
}
```

### Compliance Check Request
```json
{
  "elevatorParams": {
    "carWidth": 68,
    "carDepth": 51,
    "doorWidth": 36,
    "doorType": "center-opening"
  },
  "buildingParams": {
    "buildingType": "office"
  }
}
```

## Example Design Workflow

### Step 1: Building Parameters
```typescript
const buildingParams = {
  buildingType: "office",
  numberOfFloors: 10,
  interfloorDistance: 12,
  buildingPopulation: 500
};
```

### Step 2: Traffic Analysis
```typescript
const elevatorParams = {
  ratedSpeed: 350,
  carCapacity: 17,
  doorType: "center-opening",
  doorWidth: 48,
  numberOfElevators: 3
};

const analysis = await analyzeTraffic({
  buildingParams,
  elevatorParams,
  trafficPattern: "up-peak"
});
```

### Step 3: Product Selection
```typescript
const products = await searchProducts({
  buildingType: "office",
  numberOfFloors: 10,
  requiredCapacity: 17,
  requiredSpeed: 350
});
```

### Step 4: Compliance Check
```typescript
const compliance = await checkCompliance({
  elevatorParams: selectedProduct.dimensions,
  buildingParams
});
```

### Step 5: Generate Report
```typescript
const report = await generateReport({
  designId: "design-123",
  format: "pdf"
});
```

## Example Calculations

### RTT Calculation Example
```
Building: 10 floors, 12 ft interfloor
Speed: 350 fpm
Capacity: 17 passengers
Doors: Center-opening, 48" width
Elevators: 3

Expected RTT: ~180 seconds
Handling Capacity: ~12.5%
Interval: ~60 seconds
Waiting Time: ~39 seconds
Quality: Good
```

### Product Matching Example
```
Requirements:
- Office building
- 10 floors
- Capacity: 17 passengers
- Speed: 350 fpm

Matching Products:
1. Otis Gen3 (2500 lbs, 200-350 fpm, up to 20 floors)
2. KONE MonoSpace 500 DX (2500-3500 lbs, 200-350 fpm, up to 25 floors)
3. Schindler 3300 MRL (2500-3500 lbs, 200-350 fpm, up to 12 floors)
```

## Code Examples

### Using Traffic Analysis Hook
```typescript
import { useTrafficAnalysis } from '../hooks/useTrafficAnalysis';

function TrafficAnalysisComponent() {
  const { analyze, result, loading, error } = useTrafficAnalysis();

  const handleAnalyze = async () => {
    await analyze({
      buildingParams: { /* ... */ },
      elevatorParams: { /* ... */ },
      trafficPattern: "up-peak"
    });
  };

  return (
    <div>
      <button onClick={handleAnalyze}>Analyze</button>
      {result && <div>RTT: {result.roundTripTime}s</div>}
    </div>
  );
}
```

### Using Product Search Hook
```typescript
import { useProducts } from '../hooks/useProducts';

function ProductSelector() {
  const { search, products, loading } = useProducts();

  const handleSearch = async () => {
    await search({
      buildingType: "office",
      numberOfFloors: 10
    });
  };

  return (
    <div>
      <button onClick={handleSearch}>Search Products</button>
      {products.map(product => (
        <div key={product.id}>{product.model}</div>
      ))}
    </div>
  );
}
```

## Template Files

### Design Template
See `backend/src/examples/sample-design.json` for a complete design template.

### Building Template
See `backend/src/data/examples/sample-buildings.json` for building configuration templates.

## Best Practices

### Traffic Analysis
1. Always start with building parameters
2. Use recommended arrival rates for building type
3. Adjust elevator parameters iteratively
4. Aim for "Good" or "Excellent" quality of service

### Product Selection
1. Search with realistic requirements
2. Compare multiple products
3. Verify dimensional compatibility
4. Check manufacturer support in your region

### Compliance
1. Check compliance early in design
2. Address violations immediately
3. Follow recommendations
4. Document compliance status

### Report Generation
1. Complete all design steps
2. Verify all parameters
3. Review compliance status
4. Generate comprehensive report

## Common Scenarios

### Scenario 1: New Office Building
1. Enter building parameters (10 floors, 500 people)
2. Run traffic analysis
3. System recommends 3 elevators, 350 fpm, 17 passengers
4. Search products matching requirements
5. Select Otis Gen3
6. Check compliance (all pass)
7. Generate report

### Scenario 2: Residential Retrofit
1. Enter building parameters (8 floors, 100 people)
2. Run traffic analysis
3. System recommends 2 elevators, 200 fpm, 13 passengers
4. Search MRL products
5. Select KONE MonoSpace 500 DX
6. Check compliance (door width needs adjustment)
7. Adjust door width to 36"
8. Re-check compliance (all pass)
9. Generate report

### Scenario 3: Hospital Design
1. Enter building parameters (6 floors, 400 people)
2. Specify hospital requirements (bed transport)
3. Run traffic analysis
4. System recommends 4 elevators, 300 fpm, 21 passengers
5. Search products with large capacity
6. Select Schindler 3300 MRL
7. Check compliance (all pass)
8. Generate report with special notes for hospital use

## Troubleshooting Examples

### Poor Quality of Service
**Problem**: Analysis shows "Poor" quality
**Solution**: 
- Increase number of elevators
- Increase elevator speed
- Increase car capacity
- Re-run analysis

### No Products Found
**Problem**: Product search returns no results
**Solution**:
- Relax search criteria
- Check if requirements are realistic
- Verify building height is within product range
- Try different building type

### Compliance Violations
**Problem**: Compliance check shows violations
**Solution**:
- Review violation details
- Adjust dimensions to meet requirements
- Select different product if needed
- Follow recommendations

## Additional Resources

- See `backend/src/data/examples/` for more examples
- See `docs/USER_GUIDE.md` for detailed usage
- See `docs/API_REFERENCE.md` for API examples
- See `docs/QUICK_REFERENCE.md` for quick commands

