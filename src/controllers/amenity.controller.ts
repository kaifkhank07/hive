import { Amenity } from "@/models/amenity.model";
import { Hostel } from "@/models/hostel.model";
import {
  createAmenitySchema,
  updateAmenitySchema,
  amenityQuerySchema,
} from "@/validations/amenity.validation";
import { createNamedMasterController } from "@/lib/named-master-controller";

const controller = createNamedMasterController({
  moduleName: "AmenityController",
  entityLabel: "Amenity",
  responseKey: "amenity",
  model: Amenity,
  s3Folder: "amenities",
  withImage: true,
  createSchema: createAmenitySchema,
  updateSchema: updateAmenitySchema,
  querySchema: amenityQuerySchema,
  checkInUse: async (id) => Boolean(await Hostel.exists({ amenities: id })),
});

export const { list, create, getById, update } = controller;
export const deleteAmenity = controller.remove;
