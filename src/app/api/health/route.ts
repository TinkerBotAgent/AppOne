import { NextResponse } from 'next/server';
import { getDatabaseHealth } from '../../../../lib/db';

export async function GET() {
  try {
    const dbHealth = await getDatabaseHealth();
    
    const health = {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
      version: '1.0.0',
      services: {
        database: dbHealth,
        api: {
          status: 'operational',
          timestamp: new Date().toISOString()
        }
      }
    };

    return NextResponse.json(health);
  } catch (error) {
    console.error('Health check error:', error);
    
    return NextResponse.json(
      {
        status: 'unhealthy',
        timestamp: new Date().toISOString(),
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
