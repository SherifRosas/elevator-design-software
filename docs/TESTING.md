# Testing Guide

## Overview

This guide covers testing strategies and utilities for the Elevator Design Software.

## Test Utilities

### RTT Calculation Validation

The backend includes test utilities for validating RTT calculations against expected results.

**Location**: `backend/src/utils/testHelpers.ts`

**Usage**:
```typescript
import { runValidationTests, validateRTTCalculation } from '../utils/testHelpers';

// Run all validation tests
const results = runValidationTests();
console.log(`Passed: ${results.passed}/${results.total}`);

// Validate specific calculation
const testCase = {
  name: "Test Case",
  params: { /* RTT parameters */ },
  expectedRTT: 120,
  tolerance: 10
};
const result = validateRTTCalculation(testCase);
```

### Test Endpoint

**Development Only**: `GET /api/test/validation`

Returns validation test results for RTT calculations.

**Response**:
```json
{
  "total": 2,
  "passed": 2,
  "failed": 0,
  "results": [
    {
      "testCase": "Small Office Building - 5 floors",
      "passed": true,
      "details": {
        "actual": 120.5,
        "expected": 120,
        "difference": 0.5,
        "percentageError": 0.42
      }
    }
  ]
}
```

## Test Cases

### Sample Test Cases

Located in `backend/src/utils/testHelpers.ts`:

1. **Small Office Building - 5 floors**
   - 5 floors, 200 fpm, 13 passengers
   - Expected RTT: ~120 seconds

2. **Mid-Rise Office - 10 floors**
   - 10 floors, 350 fpm, 17 passengers
   - Expected RTT: ~180 seconds

### Adding Test Cases

```typescript
export const sampleTestCases: RTTCalculationTestCase[] = [
  {
    name: "Your Test Case",
    params: {
      numberOfFloors: 8,
      interfloorDistance: 12,
      buildingType: "office",
      ratedSpeed: 300,
      carCapacity: 15,
      // ... other parameters
    },
    expectedRTT: 150,
    tolerance: 10, // Acceptable difference in seconds
  },
];
```

## Validation Against Excel Tools

### Excel Tools Reference

The software is designed to match results from:
- **GinaBarneyLiftTools**: Excel-based traffic analysis
- **Basic-LIFT-DESIGN**: Basic lift design tool

### Validation Process

1. **Run calculation** in Excel tool
2. **Note the RTT result**
3. **Create test case** with same parameters
4. **Run validation** using test utilities
5. **Compare results** (should be within tolerance)

### Tolerance Guidelines

- **Excellent**: < 1% difference
- **Good**: < 5% difference
- **Acceptable**: < 10% difference
- **Review**: > 10% difference

## Manual Testing

### Traffic Analysis

1. Navigate to Planning page
2. Enter building parameters
3. Enter elevator parameters
4. Click "Analyze"
5. Verify results match expectations

### Product Selection

1. Navigate to Products page
2. Enter search criteria
3. Verify matching products
4. Compare products
5. Verify specifications

### Compliance Checking

1. Enter elevator dimensions
2. Run compliance check
3. Verify violations are detected
4. Check recommendations

## Integration Testing

### API Endpoints

Test all API endpoints:

```bash
# Health check
curl http://localhost:3001/health

# Traffic analysis
curl -X POST http://localhost:3001/api/traffic/analyze \
  -H "Content-Type: application/json" \
  -d '{"buildingParams": {...}, "elevatorParams": {...}}'

# Product search
curl http://localhost:3001/api/products?buildingType=office
```

### Database Operations

Test database operations:
- Create design
- Read design
- Update design
- Delete design

## Performance Testing

### Load Testing

Test API performance under load:
- Use tools like Apache Bench or k6
- Test concurrent requests
- Monitor response times
- Check for memory leaks

### Calculation Performance

- Test RTT calculations with various parameters
- Measure calculation time
- Verify caching works correctly

## Future Testing Framework

### Planned Additions

1. **Unit Tests**: Jest or Vitest
2. **Integration Tests**: Supertest
3. **E2E Tests**: Playwright or Cypress
4. **Visual Regression**: Percy or Chromatic

### Test Structure

```
tests/
├── unit/
│   ├── services/
│   ├── utils/
│   └── calculations/
├── integration/
│   ├── api/
│   └── database/
└── e2e/
    ├── workflows/
    └── components/
```

## Continuous Integration

### CI/CD Pipeline

Future CI/CD pipeline should:
1. Run unit tests
2. Run integration tests
3. Run linting
4. Run type checking
5. Build application
6. Run E2E tests
7. Deploy to staging

## Best Practices

1. **Test Early**: Write tests as you develop
2. **Test Often**: Run tests frequently
3. **Test Realistic**: Use real-world scenarios
4. **Test Edge Cases**: Include boundary conditions
5. **Maintain Tests**: Keep tests up to date
6. **Document Tests**: Explain test purpose

## Troubleshooting

### Test Failures

1. **Check Parameters**: Verify test case parameters
2. **Check Tolerance**: Adjust if needed
3. **Check Calculations**: Verify formula implementation
4. **Check Environment**: Ensure correct environment

### Performance Issues

1. **Profile Code**: Identify bottlenecks
2. **Optimize Calculations**: Improve algorithms
3. **Enable Caching**: Use Redis if available
4. **Monitor Resources**: Check CPU/memory usage

