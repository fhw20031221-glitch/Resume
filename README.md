# Resume Upload Page

A modern, responsive resume upload interface with drag-and-drop functionality.

## Features

✅ **Drag and Drop Upload**: Simply drag your resume file into the upload area
✅ **Click to Upload**: Click the upload area to open file selection dialog
✅ **Interactive Buttons**: Hover and active states for all buttons
✅ **File Name Display**: Shows the selected file name after upload
✅ **Progress Indicator**: Visual step-by-step progress tracker
✅ **Responsive Design**: Automatically adapts from side-by-side to stacked layout on smaller screens
✅ **Smooth Animations**: Polished transitions and hover effects

## How to Use

### Option 1: Direct Open
Simply open `index.html` in your web browser.

### Option 2: Using a Local Server
If you have Node.js installed, you can use a local server:

```bash
# Install live-server globally (one-time)
npm install -g live-server

# Run the server
npm start
```

Then open your browser to `http://localhost:8080`

## Supported File Types

- PDF (.pdf)
- Microsoft Word (.doc, .docx)

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Interactive Features

1. **Upload Area**
   - Click to open file dialog
   - Drag and drop files
   - Visual feedback on hover and drag

2. **Buttons**
   - "Last step" - Navigate to previous step
   - "finish" - Complete the upload process
   - Hover effects with elevation
   - Active state feedback

3. **Responsive Behavior**
   - Desktop (>1400px): Side-by-side layout
   - Tablet (768px-1400px): Stacked layout with adjusted spacing
   - Mobile (<768px): Optimized for touch interactions

## Project Structure

```
Resume/
├── index.html          # Main HTML structure
├── styles.css          # Styling and responsive design
├── script.js           # Interactive functionality
├── package.json        # Project configuration
└── README.md          # Documentation
```

## Technologies Used

- HTML5
- CSS3 (Flexbox, Animations, Media Queries)
- Vanilla JavaScript (ES6+)
- Google Fonts (Inter)

## Customization

You can easily customize the colors and styling by modifying the CSS variables in `styles.css`:

- Primary color: `#005CFF`
- Secondary color: `#63AEFF`
- Background: `#F7FBF9`
- Card background: `#FFFFFF`

Enjoy! 🎉

