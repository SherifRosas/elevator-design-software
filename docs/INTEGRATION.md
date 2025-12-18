# Integration Guide

This guide covers integrating the Elevator Design Software with other systems and tools.

## API Integration

### REST API

The software provides a RESTful API for programmatic access.

**Base URL**: `http://localhost:3001/api` (development)

**Authentication**: Currently none (future: JWT tokens)

**Content-Type**: `application/json`

### Example: Node.js Integration

```javascript
const axios = require('axios');

const API_BASE = 'http://localhost:3001/api';

async function analyzeTraffic(buildingParams, elevatorParams) {
  const response = await axios.post(`${API_BASE}/traffic/analyze`, {
    buildingParams,
    elevatorParams,
    trafficPattern: 'up-peak'
  });
  return response.data;
}

async function searchProducts(criteria) {
  const response = await axios.post(`${API_BASE}/products/search`, criteria);
  return response.data;
}

// Usage
const analysis = await analyzeTraffic(
  { buildingType: 'office', numberOfFloors: 10, /* ... */ },
  { ratedSpeed: 350, carCapacity: 17, /* ... */ }
);
```

### Example: Python Integration

```python
import requests

API_BASE = 'http://localhost:3001/api'

def analyze_traffic(building_params, elevator_params):
    response = requests.post(
        f'{API_BASE}/traffic/analyze',
        json={
            'buildingParams': building_params,
            'elevatorParams': elevator_params,
            'trafficPattern': 'up-peak'
        }
    )
    return response.json()

# Usage
analysis = analyze_traffic(
    {'buildingType': 'office', 'numberOfFloors': 10},
    {'ratedSpeed': 350, 'carCapacity': 17}
)
```

## CAD/BIM Integration

### Revit Integration

#### Using IFC Export

1. Generate IFC file from design:
```bash
POST /api/bim/export
{
  "designId": "design-123",
  "format": "ifc"
}
```

2. Import IFC into Revit:
   - File → Import → IFC
   - Select exported IFC file
   - Elevator will appear as 3D model

#### Using Revit API (Advanced)

```csharp
// C# example for Revit plugin
public void ImportElevatorDesign(string designJson)
{
    var design = JsonConvert.DeserializeObject<ElevatorDesign>(designJson);
    
    // Create hoistway
    var hoistway = CreateHoistway(design.HoistwayDimensions);
    
    // Create elevator car
    var car = CreateElevatorCar(design.CarDimensions);
    
    // Add to model
    doc.Create.NewFamilyInstance(/* ... */);
}
```

### AutoCAD Integration

#### Using DWG Export

1. Generate technical drawings:
```bash
POST /api/reports/generate
{
  "designId": "design-123",
  "format": "dwg"
}
```

2. Import into AutoCAD:
   - File → Import → DWG
   - Select exported file
   - Drawings will appear

#### Using AutoCAD API (Advanced)

```lisp
;; AutoLISP example
(defun import-elevator-design (design-file)
  (setq design (read-design-file design-file))
  (create-hoistway (get-hoistway-dimensions design))
  (create-elevator-car (get-car-dimensions design))
)
```

## Database Integration

### Direct Database Access

The software uses PostgreSQL. You can query the database directly:

```sql
-- Get all designs
SELECT * FROM designs;

-- Get design with traffic analysis
SELECT d.*, ta.round_trip_time, ta.handling_capacity
FROM designs d
LEFT JOIN traffic_analysis ta ON d.id = ta.design_id
WHERE d.id = 1;
```

### Database Schema

See `backend/src/database/schema.sql` for complete schema.

## Webhook Integration

### Setting Up Webhooks (Future Feature)

```javascript
// Webhook endpoint example
app.post('/webhook/elevator-design', (req, res) => {
  const { event, data } = req.body;
  
  switch (event) {
    case 'design.completed':
      // Handle completed design
      notifyTeam(data);
      break;
    case 'compliance.violation':
      // Handle compliance violation
      alertEngineer(data);
      break;
  }
  
  res.status(200).send('OK');
});
```

## File Format Integration

### JSON Export/Import

```javascript
// Export design
const design = await fetch('/api/designs/1').then(r => r.json());

// Save to file
fs.writeFileSync('design.json', JSON.stringify(design, null, 2));

// Import design
const imported = JSON.parse(fs.readFileSync('design.json', 'utf8'));
await fetch('/api/designs', {
  method: 'POST',
  body: JSON.stringify(imported)
});
```

### CSV Export

```javascript
// Convert design to CSV
function designToCSV(design) {
  const rows = [
    ['Parameter', 'Value'],
    ['Building Type', design.buildingParams.buildingType],
    ['Number of Floors', design.buildingParams.numberOfFloors],
    ['RTT', design.trafficAnalysis.roundTripTime],
    // ... more rows
  ];
  return rows.map(row => row.join(',')).join('\n');
}
```

## Third-Party Service Integration

### Email Service (SendGrid)

```javascript
// In backend/src/utils/email.ts
import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export async function sendDesignReport(email, designName, reportBuffer) {
  const msg = {
    to: email,
    from: 'noreply@elevatordesign.com',
    subject: `Elevator Design Report: ${designName}`,
    text: 'Please find your design report attached.',
    attachments: [{
      content: reportBuffer.toString('base64'),
      filename: `${designName}.pdf`,
      type: 'application/pdf',
      disposition: 'attachment'
    }]
  };
  
  await sgMail.send(msg);
}
```

### Cloud Storage (AWS S3)

```javascript
// Store design reports in S3
import AWS from 'aws-sdk';

const s3 = new AWS.S3();

export async function uploadReport(designId, reportBuffer) {
  const params = {
    Bucket: 'elevator-design-reports',
    Key: `reports/${designId}.pdf`,
    Body: reportBuffer,
    ContentType: 'application/pdf'
  };
  
  return await s3.upload(params).promise();
}
```

## Custom Integrations

### Custom Calculation Methods

```typescript
// Add custom calculation in backend/src/services/
export class CustomTrafficAnalysisService {
  calculateCustomRTT(params: RTTParameters): number {
    // Your custom calculation
    return customRTT;
  }
}
```

### Custom Export Formats

```typescript
// Add custom export in backend/src/services/
export class CustomExportService {
  async exportToCustomFormat(design: Design): Promise<Buffer> {
    // Your custom export logic
    return customFormatBuffer;
  }
}
```

## Integration Examples

### Example: Automated Design Generation

```javascript
// Generate designs for multiple buildings
async function generateDesignsForBuildings(buildings) {
  const designs = [];
  
  for (const building of buildings) {
    // Analyze traffic
    const analysis = await analyzeTraffic(building.params, {
      ratedSpeed: 350,
      carCapacity: 17,
      // ...
    });
    
    // Find products
    const products = await searchProducts({
      buildingType: building.type,
      numberOfFloors: building.floors
    });
    
    // Create design
    const design = await createDesign({
      name: building.name,
      buildingParams: building.params,
      elevatorParams: analysis.recommendedParams,
      selectedProduct: products[0]
    });
    
    designs.push(design);
  }
  
  return designs;
}
```

### Example: Batch Report Generation

```javascript
// Generate reports for all designs
async function generateAllReports() {
  const designs = await fetch('/api/designs').then(r => r.json());
  
  for (const design of designs) {
    const report = await fetch('/api/reports/generate', {
      method: 'POST',
      body: JSON.stringify({ designId: design.id, format: 'pdf' })
    }).then(r => r.blob());
    
    // Save report
    saveReport(design.id, report);
  }
}
```

## Testing Integrations

### API Testing

Use the provided HTTP examples file:
- `backend/src/data/templates/api-examples.http`

Or use tools like:
- Postman
- Insomnia
- REST Client (VS Code extension)

### Integration Testing

```javascript
// Example integration test
describe('API Integration', () => {
  it('should analyze traffic and return results', async () => {
    const response = await request(app)
      .post('/api/traffic/analyze')
      .send({
        buildingParams: { /* ... */ },
        elevatorParams: { /* ... */ }
      });
    
    expect(response.status).toBe(200);
    expect(response.body.roundTripTime).toBeDefined();
  });
});
```

## Best Practices

1. **Error Handling**: Always handle API errors gracefully
2. **Rate Limiting**: Respect API rate limits
3. **Caching**: Cache results when appropriate
4. **Validation**: Validate data before sending to API
5. **Security**: Use HTTPS in production
6. **Documentation**: Document your integration

## Support

For integration questions:
- See API_REFERENCE.md for complete API documentation
- See EXAMPLES.md for code examples
- Check TROUBLESHOOTING.md for common issues

