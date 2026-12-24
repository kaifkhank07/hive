import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import connectToDatabase from "@/lib/mongodb";
import { Hostel, type IHostelDocument } from "@/models/hostel.model";
import { City, type ICityDocument } from "@/models/city.model";
import { Locality, type ILocalityDocument } from "@/models/locality.model";
import { Amenity, type IAmenityDocument } from "@/models/amenity.model";
import { Occupancy, type IOccupancyDocument } from "@/models/occupancy.model";
import { Room, type IRoomDocument } from "@/models/room.model";
import { Service, type IServiceDocument } from "@/models/service.model";
import { Institute, type IInstituteDocument } from "@/models/institute.model";
import {
  RentFrequency,
  type IRentFrequencyDocument,
} from "@/models/rent-frequency.model";
import { authenticateAdmin } from "@/middleware/admin-auth";
import { createBaseSlug, generateUniqueSlug } from "@/lib/slug";
import { apiSuccess, AppError } from "@/lib/api-response";
import {
  createHostelSchema,
  updateHostelSchema,
  hostelQuerySchema,
} from "@/validations/hostel.validation";
import type {
  PaginatedHostelsResult,
  SafeHostel,
  SafeHostelInstitute,
  SafeHostelLocation,
  SafeHostelRent,
} from "@/types/hostel.types";
import type { SafeLocality } from "@/types/locality.types";
import type { SafeAmenity } from "@/types/amenity.types";
import type { SafeOccupancy } from "@/types/occupancy.types";
import type { SafeRoom } from "@/types/room.types";
import type { SafeService } from "@/types/service.types";
import type { SafeInstitute } from "@/types/institute.types";
import { formatSafeCity } from "@/controllers/city.controller";
import { createLogger } from "@/lib/logger";
import {
  parseRequestBody,
  safeDeleteS3File,
  uploadMultipleS3Files,
  uploadS3File,
} from "@/lib/s3";
import { getMediaUrl } from "@/lib/media";
import {
  createErrorHandler,
  escapeRegex,
  resolveIdParam,
} from "@/lib/controller-utils";

const logger = createLogger("HostelController");
const handleError = createErrorHandler(
  "HostelController",
  "A hostel with this slug already exists."
);

const HOSTEL_POPULATE = [
  { path: "location.city" },
  { path: "location.locality" },
  { path: "rent.frequency" },
  { path: "amenities" },
  { path: "occupancy" },
  { path: "room" },
  { path: "services" },
  { path: "institute.institute" },
];

function formatImage(img?: { url?: string; publickey?: string }) {
  if (!img || !img.publickey) return undefined;
  return {
    url: img.url || getMediaUrl(img.publickey) || "",
    publickey: img.publickey,
  };
}

function formatNamedWithImage<
  T extends {
    _id: mongoose.Types.ObjectId;
    name: string;
    image?: { url?: string; publickey?: string };
    isActive?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
  }
>(doc: T) {
  return {
    id: doc._id.toString(),
    name: doc.name,
    image: formatImage(doc.image),
    isActive: doc.isActive ?? true,
    createdAt: doc.createdAt
      ? doc.createdAt.toISOString()
      : new Date().toISOString(),
    updatedAt: doc.updatedAt
      ? doc.updatedAt.toISOString()
      : new Date().toISOString(),
  };
}

function formatSafeHostel(doc: IHostelDocument): SafeHostel {
  const rawCity = doc.location?.city as unknown;
  const formattedCity =
    rawCity && typeof rawCity === "object" && "_id" in rawCity
      ? formatSafeCity(rawCity as ICityDocument)
      : String(rawCity ?? "");

  const rawLocality = doc.location?.locality as unknown;
  const localityList = Array.isArray(rawLocality)
    ? rawLocality
    : rawLocality
      ? [rawLocality]
      : [];

  const formattedLocalities: (string | SafeLocality)[] = localityList.map(
    (item) => {
      if (item && typeof item === "object" && "_id" in item) {
        const loc = item as ILocalityDocument;
        return {
          id: loc._id.toString(),
          name: loc.name,
          slug: loc.slug,
          isActive: loc.isActive ?? true,
          city: loc.city ? String(loc.city) : "",
          createdAt: loc.createdAt
            ? loc.createdAt.toISOString()
            : new Date().toISOString(),
          updatedAt: loc.updatedAt
            ? loc.updatedAt.toISOString()
            : new Date().toISOString(),
        };
      }
      return String(item);
    }
  );

  const location: SafeHostelLocation = {
    city: formattedCity,
    locality: formattedLocalities,
    address: doc.location?.address ?? "",
    mapUrl: doc.location?.mapUrl,
    longitude: doc.location?.longitude,
    latitude: doc.location?.latitude,
  };

  const rawFreq = doc.rent?.frequency as unknown;
  const rent: SafeHostelRent = {
    amount: doc.rent?.amount ?? 0,
    frequency:
      rawFreq && typeof rawFreq === "object" && "_id" in rawFreq
        ? (() => {
            const rf = rawFreq as IRentFrequencyDocument;
            return {
              id: rf._id.toString(),
              name: rf.name,
              isActive: rf.isActive ?? true,
              createdAt: rf.createdAt
                ? rf.createdAt.toISOString()
                : new Date().toISOString(),
              updatedAt: rf.updatedAt
                ? rf.updatedAt.toISOString()
                : new Date().toISOString(),
            };
          })()
        : String(rawFreq ?? ""),
  };

  const amenities: (string | SafeAmenity)[] = (doc.amenities || []).map((item) => {
    const raw = item as unknown;
    return raw && typeof raw === "object" && "_id" in raw
      ? formatNamedWithImage(raw as IAmenityDocument)
      : String(raw);
  });

  const occupancy: (string | SafeOccupancy)[] = (doc.occupancy || []).map(
    (item) => {
      const raw = item as unknown;
      return raw && typeof raw === "object" && "_id" in raw
        ? formatNamedWithImage(raw as IOccupancyDocument)
        : String(raw);
    }
  );

  const room: (string | SafeRoom)[] = (doc.room || []).map((item) => {
    const raw = item as unknown;
    return raw && typeof raw === "object" && "_id" in raw
      ? formatNamedWithImage(raw as IRoomDocument)
      : String(raw);
  });

  const services: (string | SafeService)[] = (doc.services || []).map(
    (item) => {
      const raw = item as unknown;
      return raw && typeof raw === "object" && "_id" in raw
        ? formatNamedWithImage(raw as IServiceDocument)
        : String(raw);
    }
  );

  const institute: SafeHostelInstitute[] = (doc.institute || []).map(
    (entry) => {
      const rawEntry = entry as unknown as {
        institute?: unknown;
        distance?: string;
      };
      const rawInst =
        rawEntry && typeof rawEntry === "object" && "institute" in rawEntry
          ? rawEntry.institute
          : rawEntry;

      let formattedInst: string | SafeInstitute;
      if (rawInst && typeof rawInst === "object" && "_id" in rawInst) {
        const inst = rawInst as IInstituteDocument;
        formattedInst = {
          id: inst._id.toString(),
          name: inst.name,
          slug: inst.slug,
          image: formatImage(inst.image),
          isActive: inst.isActive ?? true,
          city: inst.city ? String(inst.city) : "",
          createdAt: inst.createdAt
            ? inst.createdAt.toISOString()
            : new Date().toISOString(),
          updatedAt: inst.updatedAt
            ? inst.updatedAt.toISOString()
            : new Date().toISOString(),
        };
      } else {
        formattedInst = String(rawInst ?? "");
      }

      return {
        institute: formattedInst,
        ...(rawEntry?.distance ? { distance: rawEntry.distance } : {}),
      };
    }
  );

  return {
    id: doc._id.toString(),
    title: doc.title,
    slug: doc.slug,
    subtitle: doc.subtitle,
    tenantType: doc.tenantType,
    isActive: doc.isActive ?? true,
    frontImage: formatImage(doc.frontImage) || { url: "", publickey: "" },
    galleryImages: (doc.galleryImages || [])
      .map((img) => formatImage(img))
      .filter((img): img is { url: string; publickey: string } => Boolean(img)),
    rent,
    amenities,
    occupancy,
    room,
    services,
    institute,
    rating: {
      star: doc.rating?.star ?? 0,
      userCount: doc.rating?.userCount ?? 0,
    },
    description: doc.description,
    location,
    brochure: formatImage(doc.brochure),
    faqs: (doc.faqs || []).map((f) => ({
      question: f.question,
      answer: f.answer,
    })),
    metadata: doc.metadata
      ? {
          title: doc.metadata.title,
          description: doc.metadata.description,
          keywords: doc.metadata.keywords,
        }
      : undefined,
    createdAt: doc.createdAt
      ? doc.createdAt.toISOString()
      : new Date().toISOString(),
    updatedAt: doc.updatedAt
      ? doc.updatedAt.toISOString()
      : new Date().toISOString(),
  };
}

async function verifyMasterReferences(input: {
  cityId?: string;
  localityIds?: string[];
  frequencyId?: string;
  amenityIds?: string[];
  occupancyIds?: string[];
  roomIds?: string[];
  serviceIds?: string[];
  instituteIds?: string[];
}) {
  if (input.cityId) {
    const cityExists = await City.exists({ _id: input.cityId });
    if (!cityExists) throw new AppError("Selected city does not exist.", 404);
  }

  if (input.localityIds && input.localityIds.length > 0) {
    const count = await Locality.countDocuments({
      _id: { $in: input.localityIds },
    });
    if (count !== input.localityIds.length) {
      throw new AppError("One or more selected localities do not exist.", 400);
    }
  }

  if (input.frequencyId) {
    const freqExists = await RentFrequency.exists({ _id: input.frequencyId });
    if (!freqExists) {
      throw new AppError("Selected rent frequency does not exist.", 404);
    }
  }

  const checkArray = async (
    ids: string[] | undefined,
    model: { countDocuments(filter: Record<string, unknown>): Promise<number> },
    label: string
  ) => {
    if (!ids || ids.length === 0) return;
    const count = await model.countDocuments({ _id: { $in: ids } });
    if (count !== ids.length) {
      throw new AppError(`One or more selected ${label} do not exist.`, 400);
    }
  };

  await Promise.all([
    checkArray(input.amenityIds, Amenity, "amenities"),
    checkArray(input.occupancyIds, Occupancy, "occupancies"),
    checkArray(input.roomIds, Room, "rooms"),
    checkArray(input.serviceIds, Service, "services"),
    checkArray(input.instituteIds, Institute, "institutes"),
  ]);
}

export async function list(request: NextRequest): Promise<NextResponse> {
  const operation = "list";
  try {
    await authenticateAdmin(request);

    const rawQuery = Object.fromEntries(request.nextUrl.searchParams);
    const validated = hostelQuerySchema.parse(rawQuery);

    await connectToDatabase();

    const filter: Record<string, unknown> = {};
    if (validated.isActive !== undefined) filter.isActive = validated.isActive;
    if (validated.tenantType) filter.tenantType = validated.tenantType;
    if (validated.city) filter["location.city"] = validated.city;
    if (validated.locality) filter["location.locality"] = validated.locality;
    if (validated.amenity) filter.amenities = validated.amenity;
    if (validated.occupancy) filter.occupancy = validated.occupancy;
    if (validated.room) filter.room = validated.room;
    if (validated.service) filter.services = validated.service;
    if (validated.institute) filter["institute.institute"] = validated.institute;
    if (validated.rentFrequency) filter["rent.frequency"] = validated.rentFrequency;

    if (validated.minRent !== undefined || validated.maxRent !== undefined) {
      const amountFilter: Record<string, number> = {};
      if (validated.minRent !== undefined) amountFilter.$gte = validated.minRent;
      if (validated.maxRent !== undefined) amountFilter.$lte = validated.maxRent;
      filter["rent.amount"] = amountFilter;
    }

    if (validated.search) {
      const regex = new RegExp(escapeRegex(validated.search), "i");
      filter.$or = [
        { title: regex },
        { subtitle: regex },
        { slug: regex },
        { "location.address": regex },
      ];
    }

    const sortOptions: Record<string, 1 | -1> = {};
    const dir = validated.sortOrderDir === "asc" ? 1 : -1;
    if (validated.sortBy === "rent") sortOptions["rent.amount"] = dir;
    else if (validated.sortBy === "star") sortOptions["rating.star"] = dir;
    else if (validated.sortBy === "title") sortOptions.title = dir;
    else sortOptions.createdAt = dir;

    const skip = (validated.page - 1) * validated.limit;

    const [total, docs] = await Promise.all([
      Hostel.countDocuments(filter),
      Hostel.find(filter)
        .populate(HOSTEL_POPULATE)
        .sort(sortOptions)
        .skip(skip)
        .limit(validated.limit)
        .exec(),
    ]);

    const totalPages = Math.ceil(total / validated.limit) || 1;
    const result: PaginatedHostelsResult = {
      items: docs.map(formatSafeHostel),
      pagination: {
        total,
        page: validated.page,
        limit: validated.limit,
        totalPages,
        hasNextPage: validated.page < totalPages,
        hasPrevPage: validated.page > 1,
      },
    };

    return apiSuccess(result, "Hostels retrieved successfully.");
  } catch (error) {
    return handleError(error, operation);
  }
}

export async function create(request: NextRequest): Promise<NextResponse> {
  const operation = "create";
  try {
    await authenticateAdmin(request);

    const body = await parseRequestBody(request);
    if (!body || Object.keys(body).length === 0) {
      throw new AppError("Request body is required.", 400);
    }

    const hostelId = new mongoose.Types.ObjectId();
    const hostelFolder = `hostels/${hostelId.toString()}`;

    if (body.frontImage) {
      body.frontImage = await uploadS3File(body.frontImage, hostelFolder);
    }
    if (body.galleryImages) {
      body.galleryImages = await uploadMultipleS3Files(
        body.galleryImages,
        hostelFolder
      );
    }
    if (body.brochure) {
      body.brochure = await uploadS3File(body.brochure, hostelFolder);
    }

    const validated = createHostelSchema.parse(body);

    await connectToDatabase();

    await verifyMasterReferences({
      cityId: validated.location.city,
      localityIds: validated.location.locality,
      frequencyId: validated.rent.frequency,
      amenityIds: validated.amenities,
      occupancyIds: validated.occupancy,
      roomIds: validated.room,
      serviceIds: validated.services,
      instituteIds: validated.institute?.map((item) => item.institute),
    });

    const slugSource = validated.slug?.trim() || validated.title.trim();
    const slug = await generateUniqueSlug(Hostel, slugSource);

    const created = new Hostel({
      _id: hostelId,
      title: validated.title.trim(),
      slug,
      subtitle: validated.subtitle?.trim(),
      tenantType: validated.tenantType,
      isActive: validated.isActive ?? true,
      frontImage: validated.frontImage,
      galleryImages: validated.galleryImages ?? [],
      rent: validated.rent,
      amenities: validated.amenities ?? [],
      occupancy: validated.occupancy ?? [],
      room: validated.room ?? [],
      services: validated.services ?? [],
      institute: (validated.institute ?? []).map((item) => ({
        institute: new mongoose.Types.ObjectId(item.institute),
        ...(item.distance ? { distance: item.distance } : {}),
      })),
      rating: validated.rating ?? { star: 0, userCount: 0 },
      description: validated.description.trim(),
      location: validated.location,
      brochure: validated.brochure,
      faqs: validated.faqs ?? [],
      metadata: validated.metadata ?? {},
    });

    await created.save();
    await created.populate(HOSTEL_POPULATE);

    logger.info("Hostel created", {
      operation,
      id: created._id.toString(),
      slug,
    });
    return apiSuccess(
      { hostel: formatSafeHostel(created) },
      "Hostel created successfully.",
      201
    );
  } catch (error) {
    return handleError(error, operation);
  }
}

export async function getById(
  request: NextRequest,
  context: { params: Promise<{ id: string }> | { id: string } }
): Promise<NextResponse> {
  const operation = "getById";
  try {
    await authenticateAdmin(request);
    const targetId = await resolveIdParam(context.params, "Hostel");

    await connectToDatabase();
    const doc = await Hostel.findById(targetId).populate(HOSTEL_POPULATE);
    if (!doc) throw new AppError("Hostel not found.", 404);

    return apiSuccess(
      { hostel: formatSafeHostel(doc) },
      "Hostel retrieved successfully."
    );
  } catch (error) {
    return handleError(error, operation);
  }
}

export async function update(
  request: NextRequest,
  context: { params: Promise<{ id: string }> | { id: string } }
): Promise<NextResponse> {
  const operation = "update";
  try {
    await authenticateAdmin(request);
    const targetId = await resolveIdParam(context.params, "Hostel");

    const body = await parseRequestBody(request);
    if (!body || Object.keys(body).length === 0) {
      throw new AppError("Request body is required.", 400);
    }

    const hostelFolder = `hostels/${targetId}`;

    if (body.frontImage) {
      body.frontImage = await uploadS3File(body.frontImage, hostelFolder);
    }
    if (body.galleryImages) {
      body.galleryImages = await uploadMultipleS3Files(
        body.galleryImages,
        hostelFolder
      );
    }
    if (body.brochure !== undefined && body.brochure !== null) {
      body.brochure = await uploadS3File(body.brochure, hostelFolder);
    }

    const validated = updateHostelSchema.parse(body);

    await connectToDatabase();
    const hostel = await Hostel.findById(targetId);
    if (!hostel) throw new AppError("Hostel not found.", 404);

    await verifyMasterReferences({
      cityId: validated.location?.city,
      localityIds: validated.location?.locality,
      frequencyId: validated.rent?.frequency,
      amenityIds: validated.amenities,
      occupancyIds: validated.occupancy,
      roomIds: validated.room,
      serviceIds: validated.services,
      instituteIds: validated.institute?.map((item) => item.institute),
    });

    const oldFrontKey = hostel.frontImage?.publickey;
    const oldBrochureKey = hostel.brochure?.publickey;
    const oldGalleryKeys = (hostel.galleryImages || []).map((g) => g.publickey);

    if (validated.slug !== undefined && validated.slug.trim()) {
      const requestedSlug = createBaseSlug(validated.slug.trim());
      if (requestedSlug !== hostel.slug) {
        hostel.slug = await generateUniqueSlug(Hostel, requestedSlug, targetId);
      }
    } else if (validated.title !== undefined) {
      const nextTitle = validated.title.trim();
      if (nextTitle.toLowerCase() !== hostel.title.toLowerCase()) {
        hostel.slug = await generateUniqueSlug(Hostel, nextTitle, targetId);
      }
    }

    if (validated.title !== undefined) hostel.title = validated.title.trim();
    if (validated.subtitle !== undefined) {
      hostel.subtitle = validated.subtitle.trim();
    }
    if (validated.tenantType !== undefined) {
      hostel.tenantType = validated.tenantType;
    }
    if (validated.isActive !== undefined) hostel.isActive = validated.isActive;
    if (validated.frontImage !== undefined) {
      hostel.frontImage = validated.frontImage;
    }
    if (validated.galleryImages !== undefined) {
      hostel.galleryImages = validated.galleryImages;
    }
    if (validated.rent !== undefined) {
      hostel.rent = {
        amount: validated.rent.amount ?? hostel.rent.amount,
        frequency: validated.rent.frequency
          ? new mongoose.Types.ObjectId(validated.rent.frequency)
          : hostel.rent.frequency,
      };
    }
    if (validated.amenities !== undefined) {
      hostel.amenities = validated.amenities.map(
        (id) => new mongoose.Types.ObjectId(id)
      );
    }
    if (validated.occupancy !== undefined) {
      hostel.occupancy = validated.occupancy.map(
        (id) => new mongoose.Types.ObjectId(id)
      );
    }
    if (validated.room !== undefined) {
      hostel.room = validated.room.map((id) => new mongoose.Types.ObjectId(id));
    }
    if (validated.services !== undefined) {
      hostel.services = validated.services.map(
        (id) => new mongoose.Types.ObjectId(id)
      );
    }
    if (validated.institute !== undefined) {
      hostel.institute = validated.institute.map((item) => ({
        institute: new mongoose.Types.ObjectId(item.institute),
        ...(item.distance ? { distance: item.distance } : {}),
      }));
    }
    if (validated.rating !== undefined) {
      hostel.rating = {
        star: validated.rating.star ?? hostel.rating.star,
        userCount: validated.rating.userCount ?? hostel.rating.userCount,
      };
    }
    if (validated.description !== undefined) {
      hostel.description = validated.description.trim();
    }
    if (validated.location !== undefined) {
      hostel.location = {
        city: validated.location.city
          ? new mongoose.Types.ObjectId(validated.location.city)
          : hostel.location.city,
        locality: validated.location.locality
          ? validated.location.locality.map(
              (id) => new mongoose.Types.ObjectId(id)
            )
          : hostel.location.locality,
        address: validated.location.address ?? hostel.location.address,
        mapUrl:
          validated.location.mapUrl !== undefined
            ? validated.location.mapUrl
            : hostel.location.mapUrl,
        longitude:
          validated.location.longitude !== undefined
            ? validated.location.longitude
            : hostel.location.longitude,
        latitude:
          validated.location.latitude !== undefined
            ? validated.location.latitude
            : hostel.location.latitude,
      };
    }
    if (validated.brochure !== undefined) {
      hostel.brochure = validated.brochure ?? undefined;
    }
    if (validated.faqs !== undefined) {
      hostel.faqs = validated.faqs;
    }
    if (validated.metadata !== undefined) hostel.metadata = validated.metadata;

    await hostel.save();
    await hostel.populate(HOSTEL_POPULATE);

    // Clean up replaced S3 files
    const keysToDelete: string[] = [];
    if (
      validated.frontImage &&
      oldFrontKey &&
      oldFrontKey !== validated.frontImage.publickey
    ) {
      keysToDelete.push(oldFrontKey);
    }
    if (
      validated.brochure !== undefined &&
      oldBrochureKey &&
      oldBrochureKey !== hostel.brochure?.publickey
    ) {
      keysToDelete.push(oldBrochureKey);
    }
    if (validated.galleryImages !== undefined) {
      const nextGalleryKeys = new Set(
        (hostel.galleryImages || []).map((g) => g.publickey)
      );
      for (const oldKey of oldGalleryKeys) {
        if (oldKey && !nextGalleryKeys.has(oldKey)) {
          keysToDelete.push(oldKey);
        }
      }
    }

    for (const key of keysToDelete) {
      safeDeleteS3File(key, targetId).catch((err) => {
        logger.warn("Failed to delete replaced hostel S3 file", {
          operation,
          key,
          error: String(err),
        });
      });
    }

    logger.info("Hostel updated", { operation, id: targetId });
    return apiSuccess(
      { hostel: formatSafeHostel(hostel) },
      "Hostel updated successfully."
    );
  } catch (error) {
    return handleError(error, operation);
  }
}

export async function deleteHostel(
  request: NextRequest,
  context: { params: Promise<{ id: string }> | { id: string } }
): Promise<NextResponse> {
  const operation = "delete";
  try {
    await authenticateAdmin(request);
    const targetId = await resolveIdParam(context.params, "Hostel");

    await connectToDatabase();
    const hostel = await Hostel.findById(targetId);
    if (!hostel) throw new AppError("Hostel not found.", 404);

    const keysToClean = [
      hostel.frontImage?.publickey,
      hostel.brochure?.publickey,
      ...(hostel.galleryImages || []).map((g) => g.publickey),
    ].filter((k): k is string => Boolean(k));

    await Hostel.findByIdAndDelete(targetId);

    for (const key of keysToClean) {
      safeDeleteS3File(key, targetId).catch((err) => {
        logger.warn("Failed to delete hostel S3 file", {
          operation,
          key,
          error: String(err),
        });
      });
    }

    logger.info("Hostel deleted", { operation, id: targetId });
    return apiSuccess({ id: targetId }, "Hostel deleted successfully.");
  } catch (error) {
    return handleError(error, operation);
  }
}

export async function listPublic(request: NextRequest): Promise<NextResponse> {
  const operation = "listPublic";
  try {
    const searchParams = request.nextUrl.searchParams;
    const search = searchParams.get("search")?.trim();
    const cityId = searchParams.get("cityId")?.trim();
    const tenantType = searchParams.get("tenantType")?.trim();
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10) || 1);
    const limit = Math.min(
      100,
      Math.max(1, parseInt(searchParams.get("limit") || "20", 10) || 20)
    );

    await connectToDatabase();

    const filter: Record<string, unknown> = { isActive: true };
    if (cityId) filter["location.city"] = cityId;
    if (tenantType) filter.tenantType = tenantType;
    if (search) {
      const regex = new RegExp(escapeRegex(search), "i");
      filter.$or = [
        { title: regex },
        { subtitle: regex },
        { "location.address": regex },
      ];
    }

    const skip = (page - 1) * limit;

    const [total, docs] = await Promise.all([
      Hostel.countDocuments(filter),
      Hostel.find(filter)
        .populate(HOSTEL_POPULATE)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .exec(),
    ]);

    const items = docs.map(formatSafeHostel);
    const totalPages = Math.ceil(total / limit) || 1;

    return apiSuccess(
      { items, total, page, limit, totalPages },
      "Hostels retrieved successfully."
    );
  } catch (error) {
    return handleError(error, operation);
  }
}

export async function getPublicBySlug(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> | { slug: string } }
): Promise<NextResponse> {
  const operation = "getPublicBySlug";
  try {
    const resolved = await Promise.resolve(context.params);
    const slug = decodeURIComponent(resolved.slug || "").trim();
    if (!slug) {
      throw new AppError("Hostel slug is required.", 400);
    }

    await connectToDatabase();

    const doc = await Hostel.findOne({ slug, isActive: true })
      .populate(HOSTEL_POPULATE)
      .exec();

    if (!doc) {
      throw new AppError("Hostel not found.", 404);
    }

    return apiSuccess(
      { hostel: formatSafeHostel(doc) },
      "Hostel retrieved successfully."
    );
  } catch (error) {
    return handleError(error, operation);
  }
}

export async function listRelatedPublic(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> | { slug: string } }
): Promise<NextResponse> {
  const operation = "listRelatedPublic";
  try {
    const resolved = await Promise.resolve(context.params);
    const slug = decodeURIComponent(resolved.slug || "").trim();
    if (!slug) {
      throw new AppError("Hostel slug is required.", 400);
    }

    const limit = Math.min(
      12,
      Math.max(1, parseInt(request.nextUrl.searchParams.get("limit") || "3", 10) || 3)
    );

    await connectToDatabase();

    const current = await Hostel.findOne({ slug, isActive: true }).exec();
    if (!current) {
      throw new AppError("Hostel not found.", 404);
    }

    const sameCityDocs = current.location?.city
      ? await Hostel.find({
          _id: { $ne: current._id },
          isActive: true,
          "location.city": current.location.city,
        })
          .populate(HOSTEL_POPULATE)
          .sort({ createdAt: -1 })
          .limit(limit)
          .exec()
      : [];

    const remaining = limit - sameCityDocs.length;
    let fallbackDocs: typeof sameCityDocs = [];
    if (remaining > 0) {
      const excludedIds = [current._id, ...sameCityDocs.map((d) => d._id)];
      fallbackDocs = await Hostel.find({
        _id: { $nin: excludedIds },
        isActive: true,
      })
        .populate(HOSTEL_POPULATE)
        .sort({ createdAt: -1 })
        .limit(remaining)
        .exec();
    }

    const items = [...sameCityDocs, ...fallbackDocs].map(formatSafeHostel);

    return apiSuccess({ items }, "Related hostels retrieved successfully.");
  } catch (error) {
    return handleError(error, operation);
  }
}
