import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '../../../../../lib/auth';
import { db, userActivities, selfCareActivities } from '../../../../../lib/db';
import { eq, and } from 'drizzle-orm';

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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
    const { status, notes, rating, timeSpent } = body;

    // Validate status
    const validStatuses = ['todo', 'in_progress', 'completed', 'skipped'];
    if (status && !validStatuses.includes(status)) {
      return NextResponse.json(
        { error: 'Invalid status' },
        { status: 400 }
      );
    }

    // Validate rating
    if (rating && (rating < 1 || rating > 5)) {
      return NextResponse.json(
        { error: 'Rating must be between 1 and 5' },
        { status: 400 }
      );
    }

    // Get current user activity
    const currentActivity = await db
      .select()
      .from(userActivities)
      .where(
        and(
          eq(userActivities.id, params.id),
          eq(userActivities.userId, decoded.userId)
        )
      )
      .limit(1);

    if (currentActivity.length === 0) {
      return NextResponse.json(
        { error: 'Activity not found' },
        { status: 404 }
      );
    }

    // Calculate points earned if completing activity
    let pointsEarned = currentActivity[0].pointsEarned;
    if (status === 'completed' && currentActivity[0].status !== 'completed') {
      // Get activity details for point calculation
      const activityDetails = await db
        .select()
        .from(selfCareActivities)
        .where(eq(selfCareActivities.id, currentActivity[0].activityId))
        .limit(1);

      if (activityDetails.length > 0) {
        const basePoints = activityDetails[0].points;
        const timeMultiplier = timeSpent ? Math.min(timeSpent / 30, 2) : 1;
        pointsEarned = Math.round(basePoints * timeMultiplier);
      }
    }

    // Update user activity
    const [updatedActivity] = await db
      .update(userActivities)
      .set({
        status: status || currentActivity[0].status,
        notes: notes !== undefined ? notes : currentActivity[0].notes,
        rating: rating !== undefined ? rating : currentActivity[0].rating,
        timeSpent: timeSpent !== undefined ? timeSpent : currentActivity[0].timeSpent,
        pointsEarned,
        completedDate: status === 'completed' ? new Date() : currentActivity[0].completedDate,
        updatedAt: new Date()
      })
      .where(
        and(
          eq(userActivities.id, params.id),
          eq(userActivities.userId, decoded.userId)
        )
      )
      .returning();

    return NextResponse.json({
      success: true,
      userActivity: updatedActivity,
      message: 'Activity updated successfully'
    });
  } catch (error) {
    console.error('Update user activity API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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

    // Delete user activity
    const deletedActivity = await db
      .delete(userActivities)
      .where(
        and(
          eq(userActivities.id, params.id),
          eq(userActivities.userId, decoded.userId)
        )
      )
      .returning();

    if (deletedActivity.length === 0) {
      return NextResponse.json(
        { error: 'Activity not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Activity deleted successfully'
    });
  } catch (error) {
    console.error('Delete user activity API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
