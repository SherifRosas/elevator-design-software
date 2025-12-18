# Contributing to Elevator Design Software

## Development Guidelines

### Code Style
- Use TypeScript for all new code
- Follow existing code patterns
- Use meaningful variable and function names
- Add comments for complex logic

### Project Structure
- Frontend components in `frontend/src/components/`
- Backend services in `backend/src/services/`
- Shared types in `shared/src/types/`
- API routes in `backend/src/routes/`

### Adding New Features

1. **New Manufacturer Products**
   - Add JSON file to `backend/src/data/manufacturers/products/`
   - Follow existing product schema
   - Include all required fields

2. **New API Endpoints**
   - Create route file in `backend/src/routes/`
   - Add service in `backend/src/services/`
   - Update API documentation in `docs/API.md`

3. **New UI Components**
   - Create component in appropriate `frontend/src/components/` subdirectory
   - Use Material-UI components
   - Follow existing component patterns

### Testing

Before submitting:
- Test all affected features
- Check for TypeScript errors: `npm run build`
- Verify API endpoints work correctly
- Test UI components in browser

### Documentation

- Update relevant documentation files
- Add JSDoc comments for new functions
- Update API.md for new endpoints
- Update README.md if needed

## Pull Request Process

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Update documentation
5. Submit pull request with description

## Questions?

Open an issue for questions or suggestions.


