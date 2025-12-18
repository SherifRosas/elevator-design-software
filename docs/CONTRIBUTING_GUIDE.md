# Contributing Guide

Thank you for your interest in contributing to the Elevator Design Software!

## Getting Started

1. **Fork the repository**
2. **Clone your fork**
3. **Set up development environment** (see SETUP.md)
4. **Create a branch** for your changes

## Development Workflow

### 1. Create Feature Branch

```bash
git checkout -b feature/your-feature-name
```

### 2. Make Changes

- Write clean, readable code
- Follow existing code style
- Add comments for complex logic
- Update documentation

### 3. Test Your Changes

- Test manually
- Run validation tests
- Check for linting errors
- Verify TypeScript compilation

### 4. Commit Changes

```bash
git add .
git commit -m "feat: add new feature"
```

### Commit Message Format

Use conventional commits:
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation
- `style:` Code style
- `refactor:` Code refactoring
- `test:` Tests
- `chore:` Maintenance

### 5. Push and Create Pull Request

```bash
git push origin feature/your-feature-name
```

## Code Style

### TypeScript

- Use TypeScript for all new code
- Define types/interfaces in `shared/src/types`
- Avoid `any` types
- Use meaningful variable names

### React Components

- Use functional components
- Use hooks for state management
- Keep components focused and small
- Extract reusable logic to hooks

### Backend Services

- Keep services focused on single responsibility
- Use async/await for async operations
- Handle errors properly
- Log important events

## Project Structure

```
elevator-design-software/
├── frontend/          # React frontend
├── backend/           # Node.js backend
├── shared/           # Shared types
├── docs/             # Documentation
└── scripts/          # Utility scripts
```

## Adding New Features

### 1. Plan Your Feature

- Document the feature
- Consider edge cases
- Plan API changes
- Design UI/UX

### 2. Implement Backend

- Add service in `backend/src/services/`
- Add routes in `backend/src/routes/`
- Update types in `shared/src/types/`
- Add validation

### 3. Implement Frontend

- Add components in `frontend/src/components/`
- Add pages in `frontend/src/pages/`
- Update API service
- Add error handling

### 4. Update Documentation

- Update relevant docs
- Add API documentation
- Update user guide if needed

## Adding Manufacturer Products

### 1. Gather Product Data

- Get official PDF specifications
- Extract dimensional data
- Note performance specs
- Document features

### 2. Create Product JSON

Create file in `backend/src/data/manufacturers/products/`:

```json
{
  "id": "manufacturer-model",
  "manufacturer": "Manufacturer Name",
  "model": "Model Name",
  "type": "mrl",
  "capacity": 2500,
  "speed": 200,
  "maxFloors": 20,
  "dimensions": { ... }
}
```

### 3. Update Manufacturer List

Add to `backend/src/data/manufacturers/manufacturers.json`

## Adding Calculation Methods

### 1. Research Formula

- Find authoritative source
- Document formula
- Note assumptions
- Validate against known results

### 2. Implement Service

- Add to appropriate service
- Add validation
- Add error handling
- Add logging

### 3. Add Tests

- Create test cases
- Add to test utilities
- Validate against Excel tools

## Code Review Process

1. **Submit Pull Request**
2. **Wait for Review**
3. **Address Feedback**
4. **Get Approval**
5. **Merge**

## Questions?

- Check existing documentation
- Review similar code
- Ask in issues/discussions

## Thank You!

Your contributions make this project better for everyone!

