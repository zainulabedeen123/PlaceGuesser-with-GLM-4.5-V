# Place Guesser - AI Location Identifier

A stunning Next.js application that uses the GLM 4.5V vision model to instantly identify locations from photos. Simply upload any image and watch as AI analyzes visual clues to determine exactly where the photo was taken with incredible accuracy.

## Features

- 🌍 **Instant Location Detection**: Upload any photo and get immediate location identification
- 📁 **Dual Input Methods**: Support for both file uploads and image URLs
- 🤖 **GLM 4.5V Integration**: Powered by the latest GLM 4.5V vision model
- 📸 **Sample Images**: Try pre-loaded images of famous landmarks
- 🎯 **Detailed Analysis**: Get specific location details, confidence levels, and reasoning
- 🎨 **Clean Design**: Minimalistic, clean interface focused on functionality
- ⚡ **Auto-Analysis**: Automatic analysis as soon as images are uploaded
- 🛡️ **Smart Validation**: Automatic file type and size validation
- 📱 **Fully Responsive**: Perfect experience on all devices

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- OpenRouter API key

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd glm-vision
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory and add your OpenRouter API key:
```
OPENROUTER_API_KEY=your_openrouter_api_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Usage

### Input Methods

**Option 1: Upload File**
1. Click the "📁 Upload File" tab
2. Click the upload area or drag and drop an image file
3. Supported formats: PNG, JPG, GIF (max 10MB)

**Option 2: Image URL**
1. Click the "🔗 Image URL" tab
2. Paste any publicly accessible image URL

**Option 3: Sample Images**
1. Click on any of the provided sample images to automatically load them

### Analysis Process
1. **Ask Questions**: Optionally add a specific question about the image
2. **Analyze**: Click the "Analyze Image" button to get AI insights

### Example Questions

- "Where is this location?"
- "What objects do you see in this image?"
- "What time of day was this photo taken?"
- "What's the architectural style of this building?"
- "What activities are happening in this scene?"

## API Integration

The app uses the GLM 4.5V model through OpenRouter API. The model identifier is `z-ai/glm-4.5v`.

### API Endpoint

- `POST /api/analyze-image`: Analyzes an image with optional question

## Technologies Used

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **OpenAI SDK**: For API communication
- **GLM 4.5V**: Advanced vision-language model

## Project Structure

```
src/
├── app/
│   ├── api/analyze-image/route.ts  # API endpoint for image analysis
│   ├── layout.tsx                  # Root layout
│   └── page.tsx                    # Main application page
├── components/
│   └── SampleImages.tsx           # Sample images component
└── ...
```

## Deployment

### Netlify Deployment

1. **Push to GitHub**: Make sure your code is pushed to a GitHub repository

2. **Connect to Netlify**:
   - Go to [Netlify](https://netlify.com)
   - Click "New site from Git"
   - Connect your GitHub repository

3. **Configure Build Settings**:
   - Build command: `npm run build`
   - Publish directory: `.next`

4. **Set Environment Variables**:
   - Go to Site settings → Environment variables
   - Add: `OPENROUTER_API_KEY` with your OpenRouter API key

5. **Deploy**: Click "Deploy site"

### Vercel Deployment

1. **Install Vercel CLI**: `npm i -g vercel`
2. **Deploy**: `vercel --prod`
3. **Set Environment Variables**: Add `OPENROUTER_API_KEY` in Vercel dashboard

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Acknowledgments

- GLM 4.5V model by Zhipu AI
- OpenRouter for API access
- Next.js team for the amazing framework
