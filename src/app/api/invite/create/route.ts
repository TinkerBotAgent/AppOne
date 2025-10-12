import { NextRequest, NextResponse } from 'next/server';
import { createInviteCode, verifyToken } from '../../../../../lib/auth';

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
    const { expiresInDays = 30 } = body;

    // Create invite code
    const result = await createInviteCode(decoded.userId, expiresInDays);

    if ('error' in result) {
      return NextResponse.json(
        { error: result.error },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      inviteCode: result.code,
      message: 'Invite code created successfully'
    });
  } catch (error) {
    console.error('Create invite API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
