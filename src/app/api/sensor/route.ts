import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  try {
    // Simulate sensor data - in real implementation, this would connect to actual sensors
    // For now, return mock data or "-" if no sensor available
    const sensorData = {
      temperature: Math.floor(Math.random() * 50) + 20, // Random temp between 20-70°C
      humidity: Math.floor(Math.random() * 50) + 30, // Random humidity between 30-80%
      visitors: Math.floor(Math.random() * 20) + 1, // Random visitors between 1-20
    };

    // If you want to return "-" for missing sensors, uncomment below:
    // const sensorData = {
    //   temperature: "-", // or actual sensor value
    //   humidity: "-", // or actual sensor value
    //   visitors: "-", // or actual sensor value
    // };

    return NextResponse.json(sensorData);
  } catch (error) {
    console.error('Error fetching sensor data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch sensor data' },
      { status: 500 }
    );
  }
}
