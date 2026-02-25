# EcoMetrics Data Visualization Application

A comprehensive multi-page React application for environmental metrics data management and visualization.

## 📋 Overview

This application provides a complete workflow for:
1. **Data Upload** - Upload and organize consumption and reference data
2. **Data Preview** - View and validate uploaded data with formula calculations
3. **Data Processing** - Calculate emissions with progress tracking
4. **Results Analysis** - View processed results and raw datasets
5. **Data Visualization** - Interactive dashboard with multiple chart views

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Create a new React app
npx create-react-app ecometrics-app
cd ecometrics-app

# Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init

# Copy all the provided files to the src directory
# - App.jsx
# - Input.jsx
# - PreviewFiles.jsx
# - ProcessedResults.jsx
# - Dashboard.jsx
# - index.js
# - index.css

# Copy tailwind.config.js to the root directory

# Start the development server
npm start
```

## 📁 File Structure

```
src/
├── App.jsx                 # Main app component with routing
├── Input.jsx              # Step 1: Data upload interface
├── PreviewFiles.jsx       # Step 2-3: Data preview and processing
├── ProcessedResults.jsx   # Step 3: Results display
├── Dashboard.jsx          # Step 4: Visualization dashboard
├── index.js               # Entry point
└── index.css             # Global styles with Tailwind
```

## 🎯 Features

### 1. Input Page (Step 1)
- **File Upload**: Upload CSV/Excel files from local storage
- **File Organization**: Three predefined folders (#Consumption, #GWP, #EFID)
- **File Management**:
  - Move files between folders
  - Rename files
  - Delete files
  - Move all files
  - Delete all files in a folder
- **Progress Indicator**: Visual stepper showing current stage

### 2. Preview Files Page (Step 2-3)
- **Tab Navigation**: Switch between Reference Data and Consumption Data
- **File Switching**: Toggle between EFIDs.xlsx and GWP.xlsx
- **Data Tables**: Display data in organized, scrollable tables
- **Formula Modal**: View calculation formulas with visual representation
- **Run Calculation**: 
  - Button with two states (normal/calculating)
  - Loading animation during calculation
  - Changes to "View Results" button when complete
- **Calculation Progress**: Animated modal showing processing status

### 3. Processed Results Page (Step 3)
- **Dual Tabs**: 
  - Processed Results: Shows calculated emission data
  - Raw Datasets: Access to original reference data
- **Data Display**: Comprehensive tables with all calculation results
- **Edit Functionality**: Edit button for raw datasets
- **Navigation**: Dashboard button (floating) to proceed to visualization

### 4. Dashboard Page (Step 4)
- **Filter System**: Multiple filter pills to refine data view
- **View Modes**:
  - Grid View: 2x2 layout of charts
  - Horizontal Scroll View: Side-by-side scrollable charts
- **Interactive Charts**:
  - Click to view detailed analysis
  - Multiple chart types (line, area, bar, pie)
  - Hover states for better UX
- **Detailed View**:
  - Full-screen chart expansion
  - Additional details panel
  - Back to dashboard navigation
- **Settings**: Configuration icon for customization

## 🎨 Design System

### Colors
- Primary: `#29ABB5` (Teal)
- Secondary: `#365D60` (Dark Teal)
- Success: `#50B461` (Green)
- Background: `#F5F5F5` (Light Gray)
- Text Primary: `#13383B` (Dark)
- Text Secondary: `#7E7E7E` (Gray)
- Border: `#EEEEEE` (Light)

### Typography
- Font Family: 'Noto Sans', sans-serif
- Weights: Regular (400), Medium (500), Bold (700)

### Components
- Rounded corners: 8px-10px for cards, 24.5px for buttons
- Shadows: Subtle elevation for modals and cards
- Transitions: Smooth 200ms transitions on interactive elements

## 🔄 Navigation Flow

```
Input → PreviewFiles → ProcessedResults → Dashboard
  ↓         ↓               ↓                ↓
Step 1    Steps 2-3      Step 3          Step 4
```

### Navigation Methods:
- **Progress Steps**: Click on completed steps to navigate back
- **Action Buttons**: 
  - "Upload Completed" (Input → Preview)
  - "Run Calculation" (Preview → Processing)
  - "View Results" (After calculation → Results)
  - "Dashboard" (Results → Visualization)
  - "Dashboard" (Detailed view → Grid view)

## 💡 Usage Examples

### Uploading Files
1. Click "Upload from Local" card
2. Select a CSV or Excel file
3. Enter file name
4. Select tag (#Consumption, #GWP, or #EFID)
5. Click "Confirm Upload"
6. File appears in corresponding folder

### Running Calculations
1. Navigate to Preview Files page
2. Review data in tables
3. Click "View Formula & Calculation" to see formula
4. Click "Run Calculation"
5. Wait for processing (animated modal appears)
6. Click "View Results" when calculation completes

### Viewing Visualizations
1. Access Dashboard from Processed Results
2. Use filter pills to refine data
3. Toggle between grid and horizontal scroll views
4. Click any chart to see detailed view
5. Click "Dashboard" button to return to overview

## 🔧 Customization

### Adding New Charts
In `Dashboard.jsx`, add to the `charts` array:
```javascript
{
  id: 5,
  title: 'Your Chart Title',
  subtitle: 'Description of the chart',
  type: 'line' // or 'area', 'bar', 'pie'
}
```

### Modifying Folders
In `Input.jsx`, update the `folders` state:
```javascript
const [folders, setFolders] = useState([
  { id: 1, name: 'Your Folder Name', tag: '#YourTag', files: [] },
  // Add more folders...
]);
```

### Updating Colors
Modify the Tailwind classes throughout the components or update `tailwind.config.js` for global theme changes.

## 📊 Data Structure

### File Object
```javascript
{
  id: Number,          // Unique identifier
  name: String,        // Display name
  originalName: String // Original filename
}
```

### Folder Object
```javascript
{
  id: Number,    // Unique identifier
  name: String,  // Folder display name
  tag: String,   // Tag identifier (#Consumption, #GWP, #EFID)
  files: Array   // Array of file objects
}
```

### Chart Object
```javascript
{
  id: Number,        // Unique identifier
  title: String,     // Chart title
  subtitle: String,  // Chart description
  type: String      // Chart type ('line', 'area', 'bar', 'pie')
}
```

## 🎬 Animations

- **Loading Spinner**: Spinning circle during calculations
- **Smooth Transitions**: 200ms ease transitions on hover/active states
- **Scroll Indicators**: Gradient overlays in horizontal scroll mode
- **Modal Animations**: Fade in/out for modal backgrounds

## 📱 Responsive Design

The application uses Tailwind's responsive utilities:
- Fixed header and navigation
- Scrollable content areas
- Flexible grid layouts
- Adaptive spacing

## 🐛 Troubleshooting

### Images Not Loading
Place a `logo.png` file in the `public` directory, or update the image path in the toolbar components.

### Styles Not Applied
Ensure Tailwind CSS is properly configured and the build process includes PostCSS.

### State Not Persisting
Add localStorage or a state management library (Redux, Zustand) if you need data to persist between sessions.

## 🚧 Future Enhancements

- [ ] Real API integration for data processing
- [ ] Export functionality for processed results
- [ ] More chart types and customization options
- [ ] User authentication and data persistence
- [ ] Real-time collaboration features
- [ ] Advanced filtering and search capabilities
- [ ] Data validation and error handling
- [ ] Mobile responsive optimization

## 📝 Notes

- All pages are fully scrollable
- Charts are placeholder SVGs - replace with real charting library (Recharts, Chart.js, etc.)
- File upload only handles client-side file selection - backend integration needed for production
- Sample data is hardcoded - replace with API calls for production use

## 🤝 Contributing

To contribute to this project:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is provided as-is for educational and development purposes.

---

Built with React, Tailwind CSS, and careful attention to UX design principles.
