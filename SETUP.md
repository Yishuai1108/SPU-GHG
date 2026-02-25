# Quick Setup Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Create React App
```bash
npx create-react-app ecometrics-app
cd ecometrics-app
```

### Step 2: Install Tailwind CSS
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init
```

### Step 3: Copy Files
Copy all the provided files to your project:

**To src/ directory:**
- App.jsx
- Input.jsx
- PreviewFiles.jsx
- ProcessedResults.jsx
- Dashboard.jsx
- index.js
- index.css

**To root directory:**
- tailwind.config.js

### Step 4: Configure Tailwind
The `tailwind.config.js` is already provided. Just make sure your `src/index.css` has:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Step 5: Add Logo (Optional)
Place a `logo.png` file in the `public/` directory, or the app will show a broken image icon.

### Step 6: Run the App
```bash
npm start
```

The app will open at `http://localhost:3000`

## 📋 File Checklist

Make sure you have all these files:

- [ ] src/App.jsx
- [ ] src/Input.jsx
- [ ] src/PreviewFiles.jsx
- [ ] src/ProcessedResults.jsx
- [ ] src/Dashboard.jsx
- [ ] src/index.js
- [ ] src/index.css
- [ ] tailwind.config.js

## 🎯 What to Expect

1. **Input Page**: Upload and organize data files
2. **Preview Page**: View data tables and run calculations
3. **Results Page**: See processed results and raw datasets
4. **Dashboard**: Interactive visualizations with filters

## 🎨 Key Features Implemented

✅ Multi-step workflow with progress indicator
✅ File upload with modal dialogs
✅ Tabbed navigation between data types
✅ Interactive data tables
✅ Formula visualization modal
✅ Calculation progress animation
✅ Multiple view modes (grid/horizontal scroll)
✅ Clickable charts with detailed views
✅ Filter system for data refinement
✅ Smooth transitions and animations
✅ Full scrollable pages
✅ Professional color scheme and typography

## 🔧 Customization Tips

### Change Colors
Search for color codes in components:
- `#29ABB5` (primary teal)
- `#365D60` (dark teal)
- `#50B461` (green)

### Add More Charts
Edit the `charts` array in `Dashboard.jsx`

### Modify Upload Folders
Edit the `folders` state in `Input.jsx`

## 💡 Pro Tips

1. **Testing**: Try uploading a CSV file to see the file management features
2. **Navigation**: Click through all the steps to see the complete workflow
3. **Interactions**: Hover over elements to see transition effects
4. **Views**: Try both grid and horizontal scroll modes in the dashboard

## 📚 Next Steps

After basic setup:
1. Replace placeholder charts with real charting library (Recharts recommended)
2. Add backend API integration
3. Implement data persistence
4. Add more visualization types
5. Enhance mobile responsiveness

## ❓ Common Issues

**Issue**: Styles not showing
**Solution**: Make sure Tailwind is properly installed and configured

**Issue**: Logo not showing
**Solution**: Add a logo.png to the public/ folder or remove the img tag

**Issue**: Components not found
**Solution**: Verify all files are in the src/ directory

---

Need help? Check the full README.md for detailed documentation!
