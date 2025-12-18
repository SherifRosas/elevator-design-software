# Frequently Asked Questions (FAQ)

## General

### What is this software?
Elevator Design Software is a professional web-based application for designing electric and hydraulic elevators with high accuracy. It guides users through traffic analysis, product selection, compliance checking, and report generation.

### Who is this software for?
- Architects
- Building designers
- Elevator consultants
- Engineers
- Facility managers
- Anyone involved in elevator system design

### Is this software free?
The software is proprietary. See LICENSE file for details.

### What browsers are supported?
Modern browsers with ES6+ support:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Installation & Setup

### What are the system requirements?
- Node.js 18+
- PostgreSQL 14+
- 4GB RAM minimum
- 2GB disk space

### Do I need PostgreSQL?
Yes, for saving designs and product data. The software uses PostgreSQL for data persistence.

### Can I use SQLite instead?
Currently, PostgreSQL is required. SQLite support may be added in future versions.

### Do I need Redis?
No, Redis is optional. The software works without it, but caching will be disabled.

### How long does setup take?
- Quick setup: 5-10 minutes
- Full setup with database: 15-20 minutes

## Features

### What traffic patterns are supported?
- Up-peak
- Down-peak
- Two-way
- Interfloor
- Batch arrival

### Which manufacturers are included?
Currently:
- KONE
- Otis
- Schindler
- TK Elevator

More manufacturers can be added.

### What compliance standards are checked?
- ADA (Americans with Disabilities Act) requirements
- ASME A17.1 safety code

More standards may be added in future versions.

### Can I export to CAD software?
Yes, the software can export:
- IFC files (for Revit/ArchiCAD)
- Technical drawings (DWG/DXF/SVG)
- PDF reports

### Is 3D visualization available?
Yes, the software includes an interactive 3D elevator car viewer using Three.js.

## Usage

### How do I start a new design?
1. Click "Start Design Workflow" on the home page
2. Enter building parameters
3. Run traffic analysis
4. Select a product
5. Check compliance
6. Generate reports

### Can I save my designs?
Yes, designs can be saved and loaded later. Use the "My Designs" page to manage saved designs.

### How accurate are the calculations?
The RTT calculations are based on industry-standard formulas from electrical-knowhow.com and validated against Excel tools. Accuracy is typically within 1-5% of manual calculations.

### Can I compare multiple products?
Yes, use the Product Comparison feature to compare multiple elevator products side-by-side.

### How do I generate a report?
1. Complete your design
2. Click "Export" button
3. Select "PDF Report"
4. Download the generated report

## Technical

### What technology stack is used?
- **Frontend**: React 18, TypeScript, Material-UI, Three.js
- **Backend**: Node.js, Express, TypeScript, PostgreSQL
- **Additional**: Redis (optional), pdf-lib, IFC.js

### Is the code open source?
No, the software is proprietary. See LICENSE file.

### Can I extend the software?
Yes, the codebase is modular and extensible. See CONTRIBUTING_GUIDE.md for details.

### How do I add new products?
1. Create JSON file in `backend/src/data/manufacturers/products/`
2. Add product to manufacturer list
3. Restart backend server

### How do I add new calculation methods?
1. Add service in `backend/src/services/`
2. Add route in `backend/src/routes/`
3. Update types in `shared/src/types/`

## Troubleshooting

### The application won't start
1. Check Node.js version (18+)
2. Verify all dependencies installed
3. Check database connection
4. Review error logs

### Database connection fails
1. Verify PostgreSQL is running
2. Check credentials in `.env`
3. Ensure database exists
4. Check firewall settings

### API calls fail
1. Verify backend is running
2. Check CORS settings
3. Verify API URL in frontend `.env`
4. Check browser console for errors

### Build errors
1. Run `npm run clean`
2. Reinstall dependencies: `npm run install:all`
3. Rebuild shared package: `npm run build:shared`
4. Check TypeScript errors

### Port already in use
1. Find process using port: `lsof -i :3001` (Mac/Linux) or `netstat -ano | findstr :3001` (Windows)
2. Kill process or change port in `.env`

## Performance

### How fast are calculations?
- Traffic analysis: < 1 second
- Product search: < 500ms
- Compliance check: < 200ms
- Report generation: 2-5 seconds

### Can I improve performance?
- Enable Redis caching
- Use production build
- Optimize database queries
- Use CDN for static assets

## Data & Privacy

### Where is data stored?
- Designs: PostgreSQL database
- Product data: JSON files in backend
- User data: Currently not stored (future feature)

### Is my data secure?
- Data is stored locally (development)
- Production deployments should use secure databases
- No data is sent to external servers

### Can I backup my designs?
Yes, designs can be exported as JSON files for backup.

## Future Features

### What's coming next?
See ROADMAP.md for planned features:
- More manufacturer products
- Additional compliance standards
- Advanced traffic patterns
- Mobile app
- Team collaboration

### Can I request features?
Yes! Feature requests are welcome. See CONTRIBUTING.md for how to contribute.

## Support

### Where can I get help?
1. Check documentation in `docs/` folder
2. Review TROUBLESHOOTING.md
3. Check API_REFERENCE.md for API questions
4. Review code comments

### How do I report bugs?
1. Check if issue is documented in TROUBLESHOOTING.md
2. Document steps to reproduce
3. Include error messages
4. Provide system information

## License & Legal

### Can I use this commercially?
See LICENSE file for terms and conditions.

### Can I modify the code?
See LICENSE file for modification rights.

### Who owns the code?
The code is proprietary. See LICENSE file.

