// Simple test script to verify the API endpoint
const testImageUrl = "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Gfp-wisconsin-madison-the-nature-boardwalk.jpg/2560px-Gfp-wisconsin-madison-the-nature-boardwalk.jpg";

async function testAPI() {
  try {
    console.log('Testing GLM Vision API...');
    
    const response = await fetch('http://localhost:3000/api/analyze-image', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        imageUrl: testImageUrl,
        question: "What do you see in this image?"
      }),
    });

    const data = await response.json();
    
    if (response.ok) {
      console.log('✅ API Test Successful!');
      console.log('Analysis:', data.analysis);
    } else {
      console.log('❌ API Test Failed:', data.error);
    }
  } catch (error) {
    console.log('❌ API Test Error:', error.message);
  }
}

// Run the test if this file is executed directly
if (typeof window === 'undefined') {
  testAPI();
}
