import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '../../../../../lib/auth';
import { db, userPets, petTypes } from '../../../../../lib/db';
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
    const { name, happiness, hunger, energy, experience, level, appearance, stats, unlockedAccessories } = body;

    // Get current pet
    const currentPet = await db
      .select()
      .from(userPets)
      .where(
        and(
          eq(userPets.id, params.id),
          eq(userPets.userId, decoded.userId)
        )
      )
      .limit(1);

    if (currentPet.length === 0) {
      return NextResponse.json(
        { error: 'Pet not found' },
        { status: 404 }
      );
    }

    // Update pet
    const [updatedPet] = await db
      .update(userPets)
      .set({
        name: name || currentPet[0].name,
        happiness: happiness !== undefined ? happiness : currentPet[0].happiness,
        hunger: hunger !== undefined ? hunger : currentPet[0].hunger,
        energy: energy !== undefined ? energy : currentPet[0].energy,
        experience: experience !== undefined ? experience : currentPet[0].experience,
        level: level !== undefined ? level : currentPet[0].level,
        appearance: appearance || currentPet[0].appearance,
        stats: stats || currentPet[0].stats,
        unlockedAccessories: unlockedAccessories || currentPet[0].unlockedAccessories,
        updatedAt: new Date()
      })
      .where(
        and(
          eq(userPets.id, params.id),
          eq(userPets.userId, decoded.userId)
        )
      )
      .returning();

    return NextResponse.json({
      success: true,
      pet: updatedPet,
      message: 'Pet updated successfully'
    });
  } catch (error) {
    console.error('Update pet API error:', error);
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

    // Delete pet
    const deletedPet = await db
      .delete(userPets)
      .where(
        and(
          eq(userPets.id, params.id),
          eq(userPets.userId, decoded.userId)
        )
      )
      .returning();

    if (deletedPet.length === 0) {
      return NextResponse.json(
        { error: 'Pet not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Pet deleted successfully'
    });
  } catch (error) {
    console.error('Delete pet API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
