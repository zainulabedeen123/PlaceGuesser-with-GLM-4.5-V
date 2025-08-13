import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    console.log('API endpoint called');
    const { imageUrl } = await request.json();
    console.log('Image URL received, length:', imageUrl?.length);

    if (!imageUrl) {
      console.log('No image URL provided');
      return NextResponse.json(
        { error: 'Image URL is required' },
        { status: 400 }
      );
    }

    console.log('Making request to GLM 4.5V...');
    console.log('API Key available:', !!process.env.OPENROUTER_API_KEY);

    const completion = await client.chat.completions.create(
      {
        model: "z-ai/glm-4.5v",
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: "You are a world-class geography expert and place identification specialist. Analyze this image and identify the specific location. Provide your response in the following format:\n\n🎯 **LOCATION GUESS**: [Your best guess of the specific place/landmark]\n\n📍 **DETAILS**:\n- Country: [Country name]\n- City/Region: [City or region if identifiable]\n- Landmark/Place: [Specific landmark, building, or notable location]\n- Confidence Level: [High/Medium/Low]\n\n🔍 **REASONING**:\n[Explain the visual clues that led to your identification - architecture, landscape, signs, cultural elements, etc.]\n\n💡 **ADDITIONAL INFO**:\n[Any interesting facts about this location, historical significance, or notable features]\n\nIf you cannot identify a specific location, explain what type of place it appears to be and what region/country it might be in based on visual clues."
              },
              {
                type: "image_url",
                image_url: {
                  url: imageUrl
                }
              }
            ]
          }
        ],
        max_tokens: 1200,
        temperature: 0.3,
      },
      {
        headers: {
          "HTTP-Referer": "https://glm-vision-app.vercel.app",
          "X-Title": "GLM Vision Place Guesser",
        }
      }
    );

    const response = completion.choices[0]?.message?.content;
    console.log('GLM response received, length:', response?.length);

    return NextResponse.json({
      analysis: response,
      success: true
    });

  } catch (error) {
    console.error('Error analyzing image:', error);
    return NextResponse.json(
      { error: 'Failed to analyze image', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
