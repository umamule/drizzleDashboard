import db from "../db/db_connection.js";
import { plant } from "../db/schema.js";
import { eq } from "drizzle-orm";

/**
 * Get all plants with relations (NO joins — only with)
 */
export const getPlants = async () => {
  return db.query.plant.findMany({
    with: {
      
    },
  });
};

/**
 * Get plant by id with relations
 */
export const getPlantById = async (id) => {
  return db.query.plant.findFirst({
    where: eq(plant.id, id),
    with: {
      
    },
  });
};

/**
 * Create plant
 */
export const createPlant = async (data) => {
  return db.insert(plant).values(data).returning();
};

/**
 * Update plant
 */
export const updatePlant = async (id, data) => {
  return db
    .update(plant)
    .set(data)
    .where(eq(plant.id, id))
    .returning();
};

/**
 * Delete plant
 */
export const deletePlant = async (id) => {
  return db.delete(plant).where(eq(plant.id, id));
};
