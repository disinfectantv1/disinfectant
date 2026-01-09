# Contributing to Habit Tracker PWA

Thank you for considering contributing to the Habit Tracker PWA! This document provides guidelines for contributing to the project.

## How Can I Contribute?

### Reporting Bugs

If you find a bug:

1. Check if the bug has already been reported in the Issues section
2. If not, create a new issue with:
   - A clear, descriptive title
   - Steps to reproduce the bug
   - Expected behavior
   - Actual behavior
   - Browser and OS information
   - Screenshots if applicable

### Suggesting Enhancements

We welcome feature suggestions! To suggest an enhancement:

1. Check if the suggestion already exists in Issues
2. Create a new issue with:
   - A clear, descriptive title
   - Detailed description of the proposed feature
   - Why this feature would be useful
   - Examples of how it would work

### Pull Requests

We actively welcome your pull requests:

1. Fork the repository
2. Create a new branch from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. Make your changes
4. Test your changes thoroughly
5. Commit with clear, descriptive messages
6. Push to your fork
7. Create a pull request

## Development Guidelines

### Code Style

- Use clear, descriptive variable and function names
- Add comments for complex logic
- Follow existing code formatting
- Keep functions focused and single-purpose
- Use ES6+ JavaScript features when appropriate

### Testing

Before submitting a PR:

- [ ] Test locally with `python -m http.server 8000`
- [ ] Test login flow
- [ ] Test habit logging
- [ ] Test offline functionality
- [ ] Test on multiple browsers (Chrome, Firefox, Safari)
- [ ] Test on mobile devices
- [ ] Check browser console for errors
- [ ] Verify PWA features still work

### Commit Messages

Use clear commit messages:

```bash
# Good
git commit -m "Add dark mode toggle to settings"
git commit -m "Fix offline sync bug with IndexedDB"
git commit -m "Update README with deployment instructions"

# Not ideal
git commit -m "Update"
git commit -m "Fix bug"
git commit -m "Changes"
```

## Project Structure

```
habit-tracker-pwa/
├── index.html              # Main HTML - UI structure
├── app.js                  # Core logic - Auth, API, offline
├── styles.css              # All styling - responsive design
├── manifest.json           # PWA configuration
├── service-worker.js       # Offline support, caching
├── package.json            # NPM configuration
├── generate-icons.js       # Icon generation utility
└── icons/                  # PWA icons
```

### Key Files

- **index.html**: UI structure, habit buttons
- **app.js**: Authentication, Google Sheets API, IndexedDB
- **styles.css**: Responsive design, mobile-first approach
- **service-worker.js**: Caching strategy, offline support
- **manifest.json**: PWA metadata

## Areas for Contribution

We especially welcome contributions in these areas:

### High Priority

- [ ] Improved error handling and user feedback
- [ ] Better offline sync reliability
- [ ] Enhanced mobile UX
- [ ] Accessibility improvements (ARIA labels, keyboard navigation)
- [ ] Better icon generation process

### Features

- [ ] Data visualization dashboard
- [ ] Habit streak tracking
- [ ] Reminder notifications
- [ ] Export to CSV/JSON
- [ ] Habit templates/categories
- [ ] Multi-language support (i18n)
- [ ] Dark mode toggle
- [ ] Custom themes

### Documentation

- [ ] Video tutorials
- [ ] More detailed troubleshooting guides
- [ ] Deployment guides for additional platforms
- [ ] Code documentation (JSDoc)
- [ ] FAQ section

### Testing

- [ ] Unit tests
- [ ] Integration tests
- [ ] E2E tests
- [ ] Browser compatibility testing
- [ ] Performance optimization

## Setup for Development

1. **Fork and clone**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/habit-tracker-pwa.git
   cd habit-tracker-pwa
   ```

2. **Set up your own Google credentials** (don't use production):
   - Create a separate Google Cloud project for development
   - Create a separate Google Sheet for testing
   - Update `app.js` with your dev credentials

3. **Start local server**:
   ```bash
   python -m http.server 8000
   ```

4. **Make changes and test**

5. **Submit PR**

## Code Review Process

1. A maintainer will review your PR
2. They may request changes or ask questions
3. Make requested changes
4. Once approved, your PR will be merged
5. Thank you for your contribution! 🎉

## Community Guidelines

- Be respectful and constructive
- Help others learn
- Focus on what's best for the community
- Keep discussions on-topic
- Follow the code of conduct

## Questions?

If you have questions:

1. Check existing documentation (README, SETUP, DEPLOYMENT)
2. Search existing issues
3. Create a new issue with the "question" label

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for contributing to Habit Tracker PWA! 🙏**

Your contributions help make habit tracking accessible and easy for everyone.
