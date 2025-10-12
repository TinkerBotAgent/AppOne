import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '../../../../lib/auth';
import { db, userActivities, selfCareActivities } from '../../../../lib/db';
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
    const status = searchParams.get('status');
    const limit = parseInt(searchParams.get('limit') || '50');
    const offset = parseInt(searchParams.get('offset') || '0');

    // Build query
    let query = db
      .select({
        id: userActivities.id,
        userId: userActivities.userId,
        activityId: userActivities.activityId,
        status: userActivities.status,
        scheduledDate: userActivities.scheduledDate,
        completedDate: userActivities.completedDate,
        notes: userActivities.notes,
        rating: userActivities.rating,
        pointsEarned: userActivities.pointsEarned,
        timeSpent: userActivities.timeSpent,
        createdAt: userActivities.createdAt,
        updatedAt: userActivities.updatedAt,
        activity: {
          id: selfCareActivities.id,
          name: selfCareActivities.name,
          description: selfCareActivities.description,
          instructions: selfCareActivities.instructions,
          variations: selfCareActivities.variations,
          category: selfCareActivities.category,
          difficulty: selfCareActivities.difficulty,
          estimatedTime: selfCareActivities.estimatedTime,
          points: selfCareActivities.points,
          tags: selfCareActivities.tags,
          isCustom: selfCareActivities.isCustom,
          createdBy: selfCareActivities.createdBy,
          createdAt: selfCareActivities.createdAt,
          updatedAt: selfCareActivities.updatedAt
        }
      })
      .from(userActivities)
      .leftJoin(selfCareActivities, eq(userActivities.activityId, selfCareActivities.id))
      .where(eq(userActivities.userId, decoded.userId))
      .orderBy(desc(userActivities.createdAt))
      .limit(limit)
      .offset(offset);

    // Add status filter
    if (status) {
      query = query.where(eq(userActivities.status, status));
    }

    const activities = await query;

    return NextResponse.json({
      success: true,
      activities,
      pagination: {
        limit,
        offset,
        total: activities.length
      }
    });
  } catch (error) {
    console.error('Get user activities API error:', error);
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
    const { activityId, scheduledDate, notes } = body;

    // Validate required fields
    if (!activityId) {
      return NextResponse.json(
        { error: 'Activity ID is required' },
        { status: 400 }
      );
    }

    // Create user activity
    const [newUserActivity] = await db
      .insert(userActivities)
      .values({
        userId: decoded.userId,
        activityId,
        status: 'todo',
        scheduledDate: scheduledDate ? new Date(scheduledDate) : null,
        notes: notes || null
      })
      .returning();

    return NextResponse.json({
      success: true,
      userActivity: newUserActivity,
      message: 'Activity added successfully'
    });
  } catch (error) {
    console.error('Create user activity API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
