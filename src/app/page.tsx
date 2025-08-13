'use client';

import { useState } from 'react';
import Image from 'next/image';
import SampleImages from '../components/SampleImages';
import LoadingSkeleton from '../components/LoadingSkeleton';

export default function Home() {
  const [imageUrl, setImageUrl] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState('');
  const [inputMethod, setInputMethod] = useState<'url' | 'upload'>('upload');
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasImage, setHasImage] = useState(false);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Check file type
      if (!file.type.startsWith('image/')) {
        setError('Please select a valid image file');
        return;
      }

      // Check file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        setError('File size must be less than 10MB');
        return;
      }

      setUploadedFile(file);
      setError('');
      setHasImage(true);

      // Create preview URL
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setImagePreview(result);
        // Auto-analyze the image after preview is set
        setTimeout(() => {
          if (result) {
            analyzeImageWithData(result);
          }
        }, 100);
      };
      reader.readAsDataURL(file);
    }
  };

  const convertFileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const analyzeImageWithData = async (imageData: string) => {
    setLoading(true);
    setError('');
    setAnalysis('');

    try {
      console.log('Sending request to analyze image...');
      const response = await fetch('/api/analyze-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          imageUrl: imageData,
        }),
      });

      console.log('Response received:', response.status);
      const data = await response.json();
      console.log('Response data:', data);

      if (!response.ok) {
        throw new Error(data.error || 'Failed to analyze image');
      }

      setAnalysis(data.analysis);
    } catch (err) {
      console.error('Error in analyzeImage:', err);
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const analyzeImage = async () => {
    let finalImageUrl = '';

    if (inputMethod === 'url') {
      if (!imageUrl.trim()) {
        setError('Please enter an image URL');
        return;
      }
      finalImageUrl = imageUrl.trim();
    } else {
      if (!imagePreview) {
        setError('Please select an image file');
        return;
      }
      finalImageUrl = imagePreview;
    }

    await analyzeImageWithData(finalImageUrl);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      analyzeImage();
    }
  };

  const handleMethodChange = (method: 'url' | 'upload') => {
    setInputMethod(method);
    setError('');
    setAnalysis('');
    setHasImage(false);
    if (method === 'url') {
      setUploadedFile(null);
      setImagePreview('');
    } else {
      setImageUrl('');
    }
  };

  const handleUrlChange = (url: string) => {
    setImageUrl(url);
    setHasImage(!!url.trim());
    if (url.trim()) {
      // Auto-analyze URL images
      setTimeout(() => analyzeImageWithData(url.trim()), 100);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-light text-gray-900 mb-3">
            Place Guesser
          </h1>
          <p className="text-gray-600 text-lg">
            Upload a photo to identify the location
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          {/* Sample Images */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <SampleImages onImageSelect={(url) => {
              setInputMethod('url');
              setImageUrl(url);
              setUploadedFile(null);
              setImagePreview('');
              setHasImage(true);
              setTimeout(() => analyzeImageWithData(url), 100);
            }} />
          </div>

          {/* Input Methods */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            {/* Input Method Selection */}
            <div className="mb-6">
              <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
                <button
                  onClick={() => handleMethodChange('upload')}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                    inputMethod === 'upload'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Upload Photo
                </button>
                <button
                  onClick={() => handleMethodChange('url')}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                    inputMethod === 'url'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Image URL
                </button>
              </div>
            </div>

            {/* Image URL Input */}
            {inputMethod === 'url' && (
              <div className="mb-6">
                <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700 mb-2">
                  Image URL
                </label>
                <input
                  id="imageUrl"
                  type="url"
                  value={imageUrl}
                  onChange={(e) => handleUrlChange(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            )}

            {/* File Upload Input */}
            {inputMethod === 'upload' && (
              <div className="mb-6">
                <label htmlFor="fileUpload" className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Photo
                </label>
                <div className="relative">
                  <input
                    id="fileUpload"
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <label
                    htmlFor="fileUpload"
                    className="w-full flex items-center justify-center px-6 py-8 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-gray-400 hover:bg-gray-50 transition-colors"
                  >
                    <div className="text-center">
                      {uploadedFile ? (
                        <>
                          <div className="text-green-500 text-3xl mb-2">✓</div>
                          <p className="text-gray-900 font-medium mb-1">
                            {uploadedFile.name}
                          </p>
                          <p className="text-gray-500 text-sm">
                            Click to change file
                          </p>
                        </>
                      ) : (
                        <>
                          <div className="text-gray-400 text-3xl mb-2">📷</div>
                          <p className="text-gray-900 font-medium mb-1">
                            Drop your photo here or click to browse
                          </p>
                          <p className="text-gray-500 text-sm">
                            PNG, JPG, GIF up to 10MB
                          </p>
                        </>
                      )}
                    </div>
                  </label>
                </div>
              </div>
            )}

            {/* Manual Analyze Button */}
            {hasImage && !loading && !analysis && (
              <div className="text-center">
                <button
                  onClick={analyzeImage}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
                >
                  Analyze Image
                </button>
              </div>
            )}

            {/* Status */}
            {loading && (
              <div className="text-center">
                <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                  <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                  Analyzing image...
                </div>
              </div>
            )}
          </div>

          {/* Image Preview */}
          {(imageUrl || imagePreview) && (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Image</h3>
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src={inputMethod === 'url' ? imageUrl : imagePreview}
                  alt="Preview"
                  className="w-full max-h-96 object-contain"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                  }}
                />
              </div>
            </div>
          )}

          {/* Error Display */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center gap-2">
                <div className="text-red-500">⚠️</div>
                <div className="text-red-700">{error}</div>
              </div>
            </div>
          )}

          {/* Loading Skeleton */}
          {loading && (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>
                <h3 className="text-lg font-medium text-gray-900">Analyzing image...</h3>
              </div>
              <div className="space-y-3">
                <div className="h-3 bg-gray-200 rounded w-full animate-pulse"></div>
                <div className="h-3 bg-gray-200 rounded w-5/6 animate-pulse"></div>
                <div className="h-3 bg-gray-200 rounded w-4/6 animate-pulse"></div>
                <div className="h-3 bg-gray-200 rounded w-3/6 animate-pulse"></div>
              </div>
            </div>
          )}

          {/* Analysis Result */}
          {analysis && !loading && (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Location Analysis
              </h3>
              <div className="prose max-w-none">
                <div className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                  {analysis}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="text-center mt-12 pt-8 border-t border-gray-200">
          <p className="text-gray-500 text-sm">
            Powered by GLM 4.5V via OpenRouter
          </p>
        </footer>
      </div>
    </div>
  );
}
