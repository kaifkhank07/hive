import { Service } from "@/models/service.model";
import { Hostel } from "@/models/hostel.model";
import {
  createServiceSchema,
  updateServiceSchema,
  serviceQuerySchema,
} from "@/validations/service.validation";
import { createNamedMasterController } from "@/lib/named-master-controller";

const controller = createNamedMasterController({
  moduleName: "ServiceController",
  entityLabel: "Service",
  responseKey: "service",
  model: Service,
  s3Folder: "services",
  withImage: true,
  createSchema: createServiceSchema,
  updateSchema: updateServiceSchema,
  querySchema: serviceQuerySchema,
  checkInUse: async (id) => Boolean(await Hostel.exists({ services: id })),
});

export const { list, create, getById, update } = controller;
export const deleteService = controller.remove;
