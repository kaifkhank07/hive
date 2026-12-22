import { RentFrequency } from "@/models/rent-frequency.model";
import { Hostel } from "@/models/hostel.model";
import {
  createRentFrequencySchema,
  updateRentFrequencySchema,
  rentFrequencyQuerySchema,
} from "@/validations/rent-frequency.validation";
import { createNamedMasterController } from "@/lib/named-master-controller";

const controller = createNamedMasterController({
  moduleName: "RentFrequencyController",
  entityLabel: "Rent Frequency",
  responseKey: "rentFrequency",
  model: RentFrequency,
  withImage: false,
  createSchema: createRentFrequencySchema,
  updateSchema: updateRentFrequencySchema,
  querySchema: rentFrequencyQuerySchema,
  checkInUse: async (id) => Boolean(await Hostel.exists({ "rent.frequency": id })),
});

export const { list, create, getById, update } = controller;
export const deleteRentFrequency = controller.remove;
