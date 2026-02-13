import db from "../db/db_connection.js";
import { costCenter } from "../db/schema.js";
import { eq } from "drizzle-orm";

/**
 * Get all cost centers with relations
 */
export const getCostCenters = async () => {
  return db.query.costCenter.findMany({
    with: {
      plant: true,
      department: true,
     
    },
  });
};

/**
 * Get cost center by id with relations
 */
export const getCostCenterById = async (id) => {
  return db.query.costCenter.findFirst({
    where: eq(costCenter.id, id),
    with: {
      plant: true,
      department: true,
      
    },
  });
};

/**
 * Create cost center
 */
export const createCostCenter = async (data) => {
  return db.insert(costCenter).values(data).returning();
};

/**
 * Update cost center
 */
export const updateCostCenter = async (id, data) => {
  return db
    .update(costCenter)
    .set(data)
    .where(eq(costCenter.id, id))
    .returning();
};

/**
 * Delete cost center
 */
export const deleteCostCenter = async (id) => {
  return db.delete(costCenter).where(eq(costCenter.id, id));
};
