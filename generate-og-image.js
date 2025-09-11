import fs from 'fs';
import { createCanvas, loadImage } from 'canvas';

// Define the dimensions for the Open Graph image
const width = 1200;
const height = 630;

// Colors
const primaryColor = '#4A1C78';  // SLY purple from the logo
const accentColor = '#FFD600';   // SLY yellow from the logo dot
const whiteColor = '#FFFFFF';

async function generateOGImage() {
  try {
    // Create a canvas with the specified dimensions
    const canvas = createCanvas(width, height);
    const context = canvas.getContext('2d');

    // Fill the background with the SLY brand color
    context.fillStyle = primaryColor;
    context.fillRect(0, 0, width, height);

    // Add a subtle pattern to the background
    context.fillStyle = `${primaryColor}88`;
    for (let i = 0; i < width; i += 40) {
      for (let j = 0; j < height; j += 40) {
        context.beginPath();
        context.arc(i, j, 3, 0, Math.PI * 2);
        context.fill();
      }
    }

    // Add a gradient overlay
    const gradient = context.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, 'rgba(74, 28, 120, 0.7)');
    gradient.addColorStop(1, 'rgba(74, 28, 120, 0.9)');
    context.fillStyle = gradient;
    context.fillRect(0, 0, width, height);

    // Draw the SLY text as we might have issues loading SVG
    context.font = 'bold 120px Arial';
    context.fillStyle = whiteColor;
    context.fillText('SLY', 80, height / 2 + 40);
    
    // Add the yellow dot
    context.fillStyle = accentColor;
    context.beginPath();
    context.arc(240, height / 2 - 30, 20, 0, Math.PI * 2);
    context.fill();

    // Add the brand name and tagline
    context.textAlign = 'left';
    
    // Brand name
    context.font = 'bold 90px Arial';
    context.fillStyle = whiteColor;
    context.fillText('Sound Like Yourself', 340, height / 2 - 40);
    
    // Tagline
    context.font = '40px Arial';
    context.fillStyle = whiteColor;
    context.fillText('AI-generated writing that actually sounds like you', 340, height / 2 + 40);
    
    // Add a call to action
    context.font = 'bold 36px Arial';
    context.fillStyle = accentColor;
    context.fillText('Get Started Today', 340, height / 2 + 120);

    // Add a decorative element (accent bar)
    context.fillStyle = accentColor;
    context.fillRect(80, height - 100, width - 160, 8);

    // Save the canvas as a JPEG image
    const buffer = canvas.toBuffer('image/jpeg', { quality: 0.9 });
    fs.writeFileSync('./public/og-image.jpg', buffer);
    
    console.log('Open Graph image generated successfully at ./public/og-image.jpg');
    return true;
  } catch (error) {
    console.error('Failed to generate Open Graph image:', error);
    return false;
  }
}

// Execute the function
generateOGImage();