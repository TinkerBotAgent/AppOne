import { NextRequest, NextResponse } from 'next/server';
import { checkReferralRewards, verifyToken } from '../../../../../lib/auth';
import { db, referralRewards, users } from '../../../../../lib/db';
import { eq } from 'drizzle-orm';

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

    // Check referral rewards
    const result = await checkReferralRewards(decoded.userId);

    return NextResponse.json({
      success: true,
      ...result
    });
  } catch (error) {
    console.error('Referral rewards API error:', error);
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
    const { rewardType, rewardValue } = body;

    // Check if user is eligible for referral rewards
    const eligibility = await checkReferralRewards(decoded.userId);
    
    if (!eligibility.eligible) {
      return NextResponse.json(
        { error: 'Not eligible for referral rewards' },
        { status: 400 }
      );
    }

    // Check if reward has already been claimed
    const existingReward = await db
      .select()
      .from(referralRewards)
      .where(eq(referralRewards.userId, decoded.userId))
      .limit(1);

    if (existingReward.length > 0 && existingReward[0].isClaimed) {
      return NextResponse.json(
        { error: 'Referral rewards have already been claimed' },
        { status: 400 }
      );
    }

    // Create referral reward record
    await db
      .insert(referralRewards)
      .values({
        userId: decoded.userId,
        inviteCodeId: '', // Will be filled based on invite code used
        rewardType,
        rewardValue,
        isClaimed: true,
        claimedAt: new Date()
      });

    // Mark user as having claimed referral rewards
    await db
      .update(users)
      .set({ isReferralRewardClaimed: true })
      .where(eq(users.id, decoded.userId));

    return NextResponse.json({
      success: true,
      message: 'Referral rewards claimed successfully',
      reward: {
        type: rewardType,
        value: rewardValue
      }
    });
  } catch (error) {
    console.error('Claim referral rewards API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
