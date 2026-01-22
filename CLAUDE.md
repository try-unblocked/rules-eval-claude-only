# CLAUDE.md

Guidance for Claude when working with this codebase.

## Build and Test

```bash
npm install
npm run build
npm test
```

## Project Structure

- `src/` - Source code
- `tests/` - Test files
- `dist/` - Compiled output

## Coding Standards

### TypeScript

- Enable all strict compiler options
- No implicit any - always provide types
- Use readonly for immutable properties
- Prefer interfaces for object shapes

### Functions

- Keep functions pure when possible
- Limit to 3 parameters - use options object for more
- Document side effects in JSDoc comments
- Return early to avoid deep nesting

### Async Code

- Always use async/await syntax
- Handle all promise rejections explicitly
- Set timeouts on external calls (default: 30 seconds)
- Use AbortController for cancellable operations

## Logging

- Use structured logging (JSON format)
- Include correlation IDs in all logs
- Log at appropriate levels (debug, info, warn, error)
- Never log sensitive data (mask PII, tokens, passwords)

## Dependencies

- Audit dependencies before adding
- Pin exact versions in package.json
- Update dependencies monthly
- Remove unused dependencies promptly
