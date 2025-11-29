# Convert Visual Poster to PNG

## Method 1: Browser Screenshot (Recommended)

1. **Open the poster:**
   - Open `visual-poster.html` in Chrome or Firefox
   - Press F11 for fullscreen mode

2. **Take screenshot:**
   - **Windows:** Press `Windows + Shift + S` → Select area
   - **Chrome Extension:** Install "Full Page Screen Capture"
   - **Firefox:** Right-click → "Take Screenshot" → "Save full page"

3. **High Quality Screenshot:**
   - Use Chrome DevTools (F12)
   - Click device toolbar icon
   - Set custom dimensions: 1189 x 841
   - Take screenshot from DevTools menu

## Method 2: Print to PDF then Convert

1. **Print to PDF:**
   - Open `visual-poster.html`
   - Press `Ctrl+P`
   - Select "Save as PDF"
   - Choose "More settings" → Paper size: Custom (1189 x 841 mm)

2. **Convert PDF to PNG:**
   - Use online converter like SmallPDF or ILovePDF
   - Or use software like Adobe Acrobat

## Method 3: Online HTML to Image Converter

1. **Upload HTML file to:**
   - htmlcsstoimage.com
   - html2canvas online tools
   - screenshot.guru

2. **Settings:**
   - Width: 1189px
   - Height: 841px
   - Format: PNG
   - Quality: High

## Method 4: Using Browser Console (Advanced)

```javascript
// Run this in browser console after opening visual-poster.html
html2canvas(document.querySelector('.poster')).then(canvas => {
    const link = document.createElement('a');
    link.download = 'aeromesh-poster.png';
    link.href = canvas.toDataURL();
    link.click();
});
```

## Recommended Settings for PNG:
- **Resolution:** 300 DPI (for printing)
- **Dimensions:** 1189 x 841 pixels (A0 landscape)
- **Format:** PNG (for transparency support)
- **Quality:** Maximum/Lossless

## For Competition Printing:
- **Size:** A0 (841 x 1189 mm)
- **Orientation:** Landscape
- **Resolution:** 300 DPI minimum
- **Format:** PNG or high-quality PDF

The visual poster now has:
✅ More graphics and diagrams
✅ Less text, more visual elements
✅ Animated icons and effects
✅ Color-coded sections
✅ Infographic-style layout
✅ Ready for PNG conversion
