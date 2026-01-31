import Dexie, { Table } from 'dexie';
import { Airline, Item, Trip, TripItem } from '@/models/types';
import { INITIAL_AIRLINES, INITIAL_ITEMS } from '@/models/constants';

export class PackWiseDB extends Dexie {
  airlines!: Table<Airline, string>;
  items!: Table<Item, number>;
  trips!: Table<Trip, number>;
  tripItems!: Table<TripItem, number>;

  constructor() {
    super('PackWiseDB');
    this.version(1).stores({
      airlines: 'code',
      items: '++id, name, category',
      trips: '++id, createdAt',
      tripItems: '++id, tripId, itemId'
    });
  }
}

export const db = new PackWiseDB();

// Initialize database with seed data
export async function initializeDatabase() {
  try {
    console.log('💾 [DATABASE] Checking if database needs initialization...');
    
    const airlineCount = await db.airlines.count();
    console.log(`💾 [DATABASE] Airlines in DB: ${airlineCount}`);
    if (airlineCount === 0) {
      console.log('💾 [DATABASE] Seeding airlines...');
      await db.airlines.bulkPut(INITIAL_AIRLINES);
      console.log(`✅ [DATABASE] ${INITIAL_AIRLINES.length} airlines seeded`);
    }

    const itemCount = await db.items.count();
    console.log(`💾 [DATABASE] Items in DB: ${itemCount}`);
    if (itemCount === 0) {
      console.log('💾 [DATABASE] Seeding items...');
      await db.items.bulkPut(INITIAL_ITEMS);
      console.log(`✅ [DATABASE] ${INITIAL_ITEMS.length} items seeded`);
    }
    
    console.log('✅ [DATABASE] Database initialization complete');
  } catch (error) {
    console.error('❌ [DATABASE] Error initializing database:', error);
    throw error;
  }
}

// Airline operations
export async function getAirlines(): Promise<Airline[]> {
  console.log('💾 [DATABASE] Fetching all airlines...');
  const airlines = await db.airlines.toArray();
  console.log(`✅ [DATABASE] Retrieved ${airlines.length} airlines`);
  return airlines;
}

export async function getAirline(code: string): Promise<Airline | undefined> {
  console.log(`💾 [DATABASE] Fetching airline: ${code}`);
  const airline = await db.airlines.get(code);
  if (airline) {
    console.log(`✅ [DATABASE] Found airline:`, airline);
  } else {
    console.warn(`⚠️ [DATABASE] Airline not found: ${code}`);
  }
  return airline;
}

// Item operations
export async function getItems(): Promise<Item[]> {
  return await db.items.toArray();
}

export async function getItem(id: number): Promise<Item | undefined> {
  return await db.items.get(id);
}

export async function addItem(item: Omit<Item, 'id'>): Promise<number> {
  return await db.items.add(item as Item);
}

export async function searchItems(query: string): Promise<Item[]> {
  const lowerQuery = query.toLowerCase();
  return await db.items
    .filter(item => item.name.toLowerCase().includes(lowerQuery))
    .toArray();
}

export async function getItemsByCategory(category: string): Promise<Item[]> {
  return await db.items.where('category').equals(category).toArray();
}

// Trip operations
export async function createTrip(trip: Trip): Promise<number> {
  return await db.trips.add(trip);
}

export async function getTrip(id: number): Promise<Trip | undefined> {
  return await db.trips.get(id);
}

export async function getAllTrips(): Promise<Trip[]> {
  return await db.trips.toArray();
}

export async function updateTrip(id: number, trip: Partial<Trip>): Promise<number> {
  return await db.trips.update(id, trip);
}

export async function deleteTrip(id: number): Promise<void> {
  await db.trips.delete(id);
  // Also delete associated trip items
  await db.tripItems.where('tripId').equals(id).delete();
}

// Trip Item operations
export async function addTripItem(tripItem: TripItem): Promise<number> {
  return await db.tripItems.add(tripItem);
}

export async function getTripItems(tripId: number): Promise<TripItem[]> {
  return await db.tripItems.where('tripId').equals(tripId).toArray();
}

export async function updateTripItem(id: number, tripItem: Partial<TripItem>): Promise<number> {
  return await db.tripItems.update(id, tripItem);
}

export async function deleteTripItem(id: number): Promise<void> {
  await db.tripItems.delete(id);
}

export async function deleteTripItemsByTrip(tripId: number): Promise<void> {
  await db.tripItems.where('tripId').equals(tripId).delete();
}

// Bulk operations
export async function addTripItemsBulk(tripItems: TripItem[]): Promise<void> {
  await db.tripItems.bulkAdd(tripItems);
}
