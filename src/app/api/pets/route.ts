import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '../../../../lib/auth';
import { db, userPets, petTypes } from '../../../../lib/db';
import { eq, and, desc } from 'drizzle-orm';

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

    // Get user's pets
    const pets = await db
      .select({
        id: userPets.id,
        userId: userPets.userId,
        petTypeId: userPets.petTypeId,
        name: userPets.name,
        level: userPets.level,
        experience: userPets.experience,
        happiness: userPets.happiness,
        hunger: userPets.hunger,
        energy: userPets.energy,
        appearance: userPets.appearance,
        stats: userPets.stats,
        unlockedAccessories: userPets.unlockedAccessories,
        isActive: userPets.isActive,
        createdAt: userPets.createdAt,
        updatedAt: userPets.updatedAt,
        petType: {
          id: petTypes.id,
          name: petTypes.name,
          species: petTypes.species,
          description: petTypes.description,
          baseStats: petTypes.baseStats,
          evolutionLevels: petTypes.evolutionLevels,
          rarity: petTypes.rarity,
          eggImage: petTypes.eggImage,
          petImage: petTypes.petImage,
          sounds: petTypes.sounds
        }
      })
      .from(userPets)
      .leftJoin(petTypes, eq(userPets.petTypeId, petTypes.id))
      .where(eq(userPets.userId, decoded.userId))
      .orderBy(desc(userPets.isActive), desc(userPets.createdAt));

    return NextResponse.json({
      success: true,
      pets
    });
  } catch (error) {
    console.error('Get pets API error:', error);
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
    const { petTypeId, name } = body;

    // Validate required fields
    if (!petTypeId || !name) {
      return NextResponse.json(
        { error: 'Pet type ID and name are required' },
        { status: 400 }
      );
    }

    // Get pet type details
    const petType = await db
      .select()
      .from(petTypes)
      .where(eq(petTypes.id, petTypeId))
      .limit(1);

    if (petType.length === 0) {
      return NextResponse.json(
        { error: 'Invalid pet type' },
        { status: 400 }
      );
    }

    // Check if user already has this pet type
    const existingPet = await db
      .select()
      .from(userPets)
      .where(
        and(
          eq(userPets.userId, decoded.userId),
          eq(userPets.petTypeId, petTypeId)
        )
      )
      .limit(1);

    if (existingPet.length > 0) {
      return NextResponse.json(
        { error: 'You already have this pet type' },
        { status: 400 }
      );
    }

    // Create new pet
    const [newPet] = await db
      .insert(userPets)
      .values({
        userId: decoded.userId,
        petTypeId,
        name,
        level: 1,
        experience: 0,
        happiness: 100,
        hunger: 50,
        energy: 100,
        appearance: {
          color: 'default',
          pattern: 'solid',
          accessories: [],
          mood: 'happy'
        },
        stats: petType[0].baseStats,
        unlockedAccessories: [],
        isActive: true
      })
      .returning();

    return NextResponse.json({
      success: true,
      pet: newPet,
      message: 'Pet created successfully'
    });
  } catch (error) {
    console.error('Create pet API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
