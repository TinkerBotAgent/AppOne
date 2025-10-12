import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '../../../../lib/auth';
import { db, selfCareActivities, userActivities, users } from '../../../../lib/db';
import { eq, and, desc, asc } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    // Get access token from cookies
    const accessToken = request.cookies.get('accessToken')?.value;

    if (!accessToken) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    // Verify token
    const decoded = verifyToken(accessToken);
    if (!decoded) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const difficulty = searchParams.get('difficulty');
    const isPublic = searchParams.get('public') === 'true';

    // Build query
    let query = db
      .select()
      .from(selfCareActivities)
      .where(eq(selfCareActivities.isPublic, true));

    // Add category filter
    if (category) {
      query = query.where(eq(selfCareActivities.category, category));
    }

    // Add difficulty filter
    if (difficulty) {
      query = query.where(eq(selfCareActivities.difficulty, difficulty));
    }

    // Add user's custom activities
    if (!isPublic) {
      const customQuery = db
        .select()
        .from(selfCareActivities)
        .where(
          and(
            eq(selfCareActivities.createdBy, decoded.userId),
            eq(selfCareActivities.isCustom, true)
          )
        );
      
      const customActivities = await customQuery;
      const publicActivities = await query;
      
      return NextResponse.json({
        success: true,
        activities: [...publicActivities, ...customActivities]
      });
    }

    const activities = await query;

    return NextResponse.json({
      success: true,
      activities
    });
  } catch (error) {
    console.error('Get activities API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // Get access token from cookies
    const accessToken = request.cookies.get('accessToken')?.value;

    if (!accessToken) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    // Verify token
    const decoded = verifyToken(accessToken);
    if (!decoded) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { name, description, instructions, variations, category, difficulty, estimatedTime, tags, isPublic } = body;

    // Validate required fields
    if (!name || !description || !instructions || !category || !difficulty || !estimatedTime) {
      return NextResponse.json(
        { error: 'All required fields must be provided' },
        { status: 400 }
      );
    }

    // Calculate points based on difficulty
    const points = {
      easy: 10,
      medium: 25,
      hard: 50,
      expert: 100
    }[difficulty] || 10;

    // Create custom activity
    const [newActivity] = await db
      .insert(selfCareActivities)
      .values({
        name,
        description,
        instructions,
        variations: variations || [],
        category,
        difficulty,
        estimatedTime,
        points,
        tags: tags || [],
        isCustom: true,
        createdBy: decoded.userId,
        isPublic: isPublic || false
      })
      .returning();

    return NextResponse.json({
      success: true,
      activity: newActivity,
      message: 'Activity created successfully'
    });
  } catch (error) {
    console.error('Create activity API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
