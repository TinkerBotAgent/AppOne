import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '../../../../../../lib/auth';
import { db, userPets, petInteractions } from '../../../../../../lib/db';
import { eq, and } from 'drizzle-orm';

export async function POST(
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
    const { type, message } = body;

    // Validate required fields
    if (!type || !message) {
      return NextResponse.json(
        { error: 'Type and message are required' },
        { status: 400 }
      );
    }

    // Validate interaction type
    const validTypes = ['encouragement', 'celebration', 'reminder', 'growth', 'evolution'];
    if (!validTypes.includes(type)) {
      return NextResponse.json(
        { error: 'Invalid interaction type' },
        { status: 400 }
      );
    }

    // Verify pet belongs to user
    const pet = await db
      .select()
      .from(userPets)
      .where(
        and(
          eq(userPets.id, params.id),
          eq(userPets.userId, decoded.userId)
        )
      )
      .limit(1);

    if (pet.length === 0) {
      return NextResponse.json(
        { error: 'Pet not found' },
        { status: 404 }
      );
    }

    // Create pet interaction
    const [newInteraction] = await db
      .insert(petInteractions)
      .values({
        petId: params.id,
        type,
        message,
        timestamp: new Date()
      })
      .returning();

    // Update pet stats based on interaction type
    let updates: any = {};
    
    switch (type) {
      case 'encouragement':
        updates.happiness = Math.min(pet[0].happiness + 10, 100);
        break;
      case 'celebration':
        updates.happiness = Math.min(pet[0].happiness + 15, 100);
        updates.experience = pet[0].experience + 25;
        break;
      case 'growth':
        updates.experience = pet[0].experience + 50;
        updates.level = Math.floor(Math.sqrt(pet[0].experience / 100)) + 1;
        break;
      case 'evolution':
        updates.experience = pet[0].experience + 100;
        updates.level = Math.floor(Math.sqrt(pet[0].experience / 100)) + 1;
        updates.happiness = 100;
        break;
    }

    // Update pet if there are changes
    if (Object.keys(updates).length > 0) {
      await db
        .update(userPets)
        .set({
          ...updates,
          updatedAt: new Date()
        })
        .where(eq(userPets.id, params.id));
    }

    return NextResponse.json({
      success: true,
      interaction: newInteraction,
      message: 'Pet interaction recorded successfully'
    });
  } catch (error) {
    console.error('Pet interaction API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
