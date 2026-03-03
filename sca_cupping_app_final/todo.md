# SCA Coffee Cupping App - TODO

## Core Features

### Database Schema & Data Models
- [x] Design and implement cupping session table (session metadata, date, purpose, evaluator name)
- [x] Design and implement descriptive assessment table (fragrance, aroma, flavor, aftertaste, acidity, sweetness, mouthfeel intensity and flavor notes)
- [x] Design and implement affective assessment table (impression scores 1-9 for each attribute, overall score, defective/non-uniform cup counts)
- [x] Create database migrations and push schema

### Descriptive Form (描述性表格) Features
- [x] Create descriptive form page layout and navigation
- [x] Implement sample number input and basic info (name, date, purpose)
- [x] Implement fragrance/aroma intensity sliders (0-10 scale)
- [x] Implement flavor/aftertaste intensity sliders (0-10 scale)
- [x] Implement acidity/sweetness/mouthfeel intensity sliders (0-10 scale)
- [x] Implement flavor descriptor selection (checkboxes for fruity, citrus, nutty, etc.)
- [x] Implement aftertaste descriptor selection with main tastes
- [x] Implement acidity type selection (dry, sweet acidity)
- [x] Implement mouthfeel type selection (rough, smooth, oily, mouth-drying, metallic)
- [x] Add form save/submit functionality with validation
- [x] Create tRPC procedures for saving descriptive assessment data

### Affective Form (情感性表格) Features
- [x] Create affective form page layout
- [x] Implement impression of quality scoring (1-9 scale) for all attributes
- [x] Implement overall score calculation
- [x] Implement non-uniform cups counter
- [x] Implement defective cups counter and defect type selection (moldy, phenolic, potato)
- [x] Implement total affective score calculation formula: S = 0.65625 * sum(hi) + 52.75 - 2*u - 4*d
- [x] Add real-time score display with color coding (green ≥85, orange 75-85, red <75)
- [x] Add form save/submit functionality
- [x] Create tRPC procedures for saving affective assessment data

### Data Management & Persistence
- [x] Implement cupping session creation and listing
- [x] Implement data persistence to database
- [x] Create tRPC procedures for fetching session history
- [x] Implement session editing capability
- [x] Implement session deletion capability

### Export & Reporting
- [ ] Implement PDF export functionality for cupping results
- [ ] Implement CSV export functionality for data analysis
- [ ] Create report summary view showing all assessments

### UI/UX & Design
- [x] Set up color scheme (caramel brown #A47C48 as primary color)
- [x] Create responsive layout for mobile/tablet (iOS compatibility)
- [x] Implement consistent field spacing throughout forms
- [x] Create loading states and error handling
- [x] Implement form validation and user feedback
- [x] Add empty states for session list

### Authentication & User Management
- [x] Verify OAuth integration is working
- [x] Ensure user sessions are properly managed

### Testing & Quality
- [ ] Test form input validation
- [ ] Test score calculation accuracy
- [ ] Test data persistence
- [ ] Test export functionality
- [ ] Cross-browser testing (iOS Safari, Chrome)

### Documentation
- [ ] Write user guide for app usage
- [ ] Create feature documentation
- [ ] Document API endpoints

## Known Issues & Improvements
- (None yet)

## Completed Features
- [x] Project initialization with web-db-user features
- [x] Basic project structure setup
- [x] Database schema design and implementation
- [x] tRPC procedures for all cupping operations
- [x] Descriptive assessment form with intensity sliders and flavor descriptors
- [x] Affective assessment form with 1-9 scoring and final score calculation
- [x] Cupping session management (create, list, view, delete)
- [x] UI/UX design with caramel brown primary color
- [x] Responsive layout for mobile and desktop
- [x] Home page with feature overview
- [x] Authentication integration

### Localization (中文化)
- [x] Translate Home page to Traditional Chinese
- [x] Translate CuppingSession page to Traditional Chinese
- [x] Translate CuppingDetail page to Traditional Chinese
- [x] Translate DescriptiveForm page to Traditional Chinese
- [x] Translate AffectiveForm page to Traditional Chinese
- [x] Update all button labels and form fields to Chinese
- [x] Update all error messages and notifications to Chinese

### Recent Updates
- [x] Change affective assessment score intervals from 1 to 0.25
- [x] Add sample comparison tool with visualization
