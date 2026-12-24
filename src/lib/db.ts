import { MongoClient, type Db } from "mongodb";
import { DEFAULT_CHAPTERS } from "@/lib/chapters";
import type {
  Chapter,
  ContactMessage,
  Customer,
  DiscountCode,
  LookbookItem,
  NewsletterSubscriber,
  Order,
  OrderItem,
  OrderStatus,
  PaymentMethod,
  PaymentStatus,
  Product,
  ProductCategory,
  ProductType,
  PublicCustomer,
  PublicProduct,
  StoreSettings,
} from "@/types";

const DB_NAME = "noverth";

declare global {
  var __noverthMongoClientPromise: Promise<MongoClient> | undefined;
  var __noverthSeedPromiseV6: Promise<void> | undefined;
  var __noverthReadCache:
    | {
        chapters?: { data: Chapter[]; exp: number };
        publicProducts?: { data: PublicProduct[]; exp: number };
        lookbook?: { data: LookbookItem[]; exp: number };
        settings?: { data: StoreSettings; exp: number };
      }
    | undefined;
}

const READ_CACHE_TTL_MS = 30_000;

function getReadCache() {
  if (!global.__noverthReadCache) {
    global.__noverthReadCache = {};
  }
  return global.__noverthReadCache;
}

function invalidateCache(
  ...keys: Array<"chapters" | "publicProducts" | "lookbook" | "settings">
) {
  const cache = getReadCache();
  for (const k of keys) {
    delete cache[k];
  }
}

function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not set.");
  }

  if (!global.__noverthMongoClientPromise) {
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
      family: 4,
    });
    global.__noverthMongoClientPromise = client.connect().catch((err) => {
      global.__noverthMongoClientPromise = undefined;
      throw err;
    });
  }

  return global.__noverthMongoClientPromise;
}

async function getDb(): Promise<Db> {
  const client = await getClientPromise();
  const db = client.db(DB_NAME);

  if (!global.__noverthSeedPromiseV6) {
    global.__noverthSeedPromiseV6 = ensureCollectionsSeeded(db).catch((err) => {
      global.__noverthSeedPromiseV6 = undefined;
      throw err;
    });
  }
  await global.__noverthSeedPromiseV6;

  return db;
}

function inferProductType(category: ProductCategory): ProductType {
  if (category === "OVERSIZED") return "OVERSIZED_TSHIRT";
  if (category === "HOODIES") return "HOODIE";
  return "REGULAR_TSHIRT";
}

function normalizeProduct(doc: Product): Product {
  return {
    ...doc,
    chapterSlug: doc.chapterSlug || "the-origin",
    chapterName: doc.chapterName || "CHAPTER 01 — THE ORIGIN",
    productType: doc.productType || inferProductType(doc.category),
    status: doc.status || "AVAILABLE",
    includesStoryCard: Boolean(doc.includesStoryCard ?? false),
    isLimitedEdition: Boolean(doc.isLimitedEdition ?? false),
    gsmConfirmed: Boolean(doc.gsmConfirmed ?? false),
    careInstructions: doc.careInstructions?.length
      ? doc.careInstructions
      : [
          "Machine wash cold inside-out with similar colors",
          "Do not bleach or dry clean",
          "Tumble dry low or hang dry in shade",
          "Do not iron directly on print",
        ],
  };
}

export function sanitizeProductForPublic(product: Product): PublicProduct {
  const normalized = normalizeProduct(product);
  const { costPrice: _costPrice, ...publicFields } = normalized;
  void _costPrice;
  return publicFields;
}

function normalizeSettings(doc: StoreSettings): StoreSettings {
  return {
    ...doc,
    announcementEnabled: doc.announcementEnabled ?? true,
    announcementText:
      doc.announcementText ?? "CHAPTER 01 — THE ORIGIN // DROP 001 NOW AVAILABLE",
    announcementLink: doc.announcementLink ?? "/chapters/the-origin",
    heroImage: doc.heroImage ?? "/images/products/evolve-hoodie-black-back.jpg",
    heroHeading: doc.heroHeading ?? "BE YOUR OWN STANDARD.",
    heroSubheading:
      doc.heroSubheading ??
      "Define yourself. Create your own path. Become who you choose to be.",
    bankTransferEnabled: doc.bankTransferEnabled ?? true,
    codEnabled: doc.codEnabled ?? false,
    onlineGatewayEnabled: doc.onlineGatewayEnabled ?? false,
    deliveryEstimate: doc.deliveryEstimate ?? "Islandwide courier dispatch across Sri Lanka",
    contactEmail: doc.contactEmail || "krmgroup.sl@gmail.com",
    contactPhone: doc.contactPhone ?? "",
    studioLocation: doc.studioLocation || "KRM Group, Nugegoda, Sri Lanka",
    instagramUrl: doc.instagramUrl ?? "",
    facebookUrl: doc.facebookUrl ?? "",
    tiktokUrl: doc.tiktokUrl ?? "",
  };
}

async function deduplicateByKey<T>(
  db: Db,
  collectionName: string,
  keyField: keyof T & string
) {
  const col = db.collection(collectionName);
  const docs = await col
    .find({}, { projection: { _id: 1, [keyField]: 1, updatedAt: 1 } })
    .toArray();

  const seen = new Map<string, { _id: unknown; hasUpdatedAt: boolean }>();
  const duplicateIds: unknown[] = [];

  for (const doc of docs) {
    const key = doc[keyField];
    if (typeof key !== "string" || !key) continue;
    const hasUpdatedAt = Boolean(doc.updatedAt);
    const prev = seen.get(key);
    if (!prev) {
      seen.set(key, { _id: doc._id, hasUpdatedAt });
    } else if (!prev.hasUpdatedAt && hasUpdatedAt) {
      duplicateIds.push(prev._id);
      seen.set(key, { _id: doc._id, hasUpdatedAt });
    } else {
      duplicateIds.push(doc._id);
    }
  }

  if (duplicateIds.length > 0) {
    await col.deleteMany({ _id: { $in: duplicateIds as never[] } });
  }
}

async function ensureCollectionsSeeded(db: Db) {
  // 1. Deduplicate & seed store_settings idempotently
  const settingsCol = db.collection<StoreSettings>("store_settings");
  await deduplicateByKey<StoreSettings>(db, "store_settings", "id");
  const dropDate = new Date(Date.now() + 9 * 24 * 60 * 60 * 1000).toISOString();
  const {
    contactEmail: _defaultEmail,
    studioLocation: _defaultLocation,
    ...defaultSettingsRest
  } = normalizeSettings({
    id: "default",
    bankName: "Configure in Admin Settings",
    accountName: "NOVERTH",
    accountNumber: "Configure in Admin Settings",
    branchName: "Configure in Admin Settings",
    whatsappNumber: "",
    shippingFee: 0,
    freeShippingOver: 0,
    dropTitle: "DROP 001 — THE ORIGIN",
    dropEndDate: dropDate,
  });
  void _defaultEmail;
  void _defaultLocation;

  await settingsCol.updateOne(
    { id: "default" },
    {
      $setOnInsert: defaultSettingsRest,
      $set: {
        contactEmail: "krmgroup.sl@gmail.com",
        studioLocation: "KRM Group, Nugegoda, Sri Lanka",
      },
    },
    { upsert: true }
  );

  // 2. Deduplicate & seed the 7 Permanent Chapters idempotently (3 sub-designs per chapter)
  const chaptersCol = db.collection<Chapter>("chapters");
  await deduplicateByKey<Chapter>(db, "chapters", "slug");
  await Promise.all(
    DEFAULT_CHAPTERS.map((c) =>
      chaptersCol.updateOne({ slug: c.slug }, { $setOnInsert: { ...c } }, { upsert: true })
    )
  );
  // Trim existing chapters in MongoDB to 3 sub-designs if they still have > 3
  const chaptersWithExtra = await chaptersCol
    .find({ "subDesigns.3": { $exists: true } })
    .toArray();
  if (chaptersWithExtra.length > 0) {
    await Promise.all(
      chaptersWithExtra.map((ch) =>
        chaptersCol.updateOne(
          { slug: ch.slug },
          { $set: { subDesigns: ch.subDesigns.slice(0, 3) } }
        )
      )
    );
  }
  // Sync Chapter 01 (The Origin) color palette (Black & White) & sub-designs (BEGIN, BECOME, EVOLVE)
  const originDefault = DEFAULT_CHAPTERS.find((c) => c.slug === "the-origin");
  if (originDefault) {
    await chaptersCol.updateOne(
      { slug: "the-origin" },
      {
        $set: {
          colorDirection: originDefault.colorDirection,
          colorPalette: originDefault.colorPalette,
          coverImage: originDefault.coverImage,
          subDesigns: originDefault.subDesigns,
        },
      }
    );
  }
  await chaptersCol.createIndex({ slug: 1 }, { unique: true }).catch(() => {});

  // 2b. Seed Chapter 01 ORIGIN products if products collection is empty (or add BEGIN Red if only the initial 6 exist)
  const productsCol = db.collection<Product>("products");
  await deduplicateByKey<Product>(db, "products", "id");
  const productCount = await productsCol.countDocuments();
  if (productCount === 0) {
    await Promise.all(
      DEFAULT_PRODUCTS.map((p) =>
        productsCol.updateOne({ id: p.id }, { $setOnInsert: { ...p } }, { upsert: true })
      )
    );
  } else if (productCount === 6) {
    const redBegin = DEFAULT_PRODUCTS.find((p) => p.id === "prod-07");
    if (redBegin) {
      await productsCol.updateOne(
        { id: redBegin.id },
        { $setOnInsert: { ...redBegin } },
        { upsert: true }
      );
    }
  }
  await productsCol.createIndex({ slug: 1 }, { unique: true }).catch(() => {});

  // 3. Deduplicate & seed Lookbook items using existing verified studio photography if empty
  const lookbookCol = db.collection<LookbookItem>("lookbook_items");
  await deduplicateByKey<LookbookItem>(db, "lookbook_items", "id");
  const lookbookCount = await lookbookCol.countDocuments();
  if (lookbookCount === 0) {
    const now = new Date().toISOString();
    const initialLookbook: LookbookItem[] = [
      {
        id: "lb-01",
        title: "BECOME — OVERSIZED SILHOUETTE",
        caption: "Become Who You Choose To Be. Heavyweight boxy drape in Obsidian Black.",
        chapterSlug: "the-origin",
        imageUrl: "/images/products/become-oversized-tee-black-back.jpg",
        featured: true,
        order: 1,
        createdAt: now,
      },
      {
        id: "lb-02",
        title: "BEGIN — VERTICAL SPINE STUDY",
        caption: "Minimal NV chest crest paired with bold vertical NOVERTH spine typography.",
        chapterSlug: "the-origin",
        imageUrl: "/images/products/begin-regular-tee-black-back.jpg",
        featured: true,
        order: 2,
        createdAt: now,
      },
      {
        id: "lb-03",
        title: "EVOLVE — BUILT TO EVOLVE",
        caption: "Structured 420 GSM Obsidian Black fleece hoodie with signature Evolve artwork.",
        chapterSlug: "the-origin",
        imageUrl: "/images/products/evolve-hoodie-black-back.jpg",
        featured: true,
        order: 3,
        createdAt: now,
      },
      {
        id: "lb-04",
        title: "EVOLVE — GLACIER WHITE EDITION",
        caption: "Pure White heavyweight contrast with crimson-accented Evolve back print.",
        chapterSlug: "the-origin",
        imageUrl: "/images/products/evolve-hoodie-white-back.jpg",
        featured: true,
        order: 4,
        createdAt: now,
      },
      {
        id: "lb-05",
        title: "BECOME — GLACIER MONOCHROME",
        caption: "Stark black-on-white oversized silhouette from Chapter 01 — The Origin.",
        chapterSlug: "the-origin",
        imageUrl: "/images/products/become-oversized-tee-white-back.jpg",
        featured: true,
        order: 5,
        createdAt: now,
      },
      {
        id: "lb-06",
        title: "BEGIN — ARCTIC WHITE EDITION",
        caption: "Clean tailored everyday tee in pure white with contrast black spine mark.",
        chapterSlug: "the-origin",
        imageUrl: "/images/products/begin-regular-tee-white-back.jpg",
        featured: true,
        order: 6,
        createdAt: now,
      },
    ];
    await Promise.all(
      initialLookbook.map((item) =>
        lookbookCol.updateOne({ id: item.id }, { $setOnInsert: { ...item } }, { upsert: true })
      )
    );
  }
  await lookbookCol.createIndex({ id: 1 }, { unique: true }).catch(() => {});
}

function getDefaultStoreSettings(): StoreSettings {
  const dropDate = new Date(Date.now() + 9 * 24 * 60 * 60 * 1000).toISOString();
  return normalizeSettings({
    id: "default",
    bankName: "Configure in Admin Settings",
    accountName: "NOVERTH",
    accountNumber: "Configure in Admin Settings",
    branchName: "Configure in Admin Settings",
    whatsappNumber: "",
    shippingFee: 0,
    freeShippingOver: 0,
    dropTitle: "DROP 001 — THE ORIGIN",
    dropEndDate: dropDate,
    contactEmail: "krmgroup.sl@gmail.com",
    studioLocation: "KRM Group, Nugegoda, Sri Lanka",
  });
}

function getDefaultLookbookItems(): LookbookItem[] {
  const now = new Date().toISOString();
  return [
    {
      id: "lb-01",
      title: "BECOME — OVERSIZED SILHOUETTE",
      caption: "Become Who You Choose To Be. Heavyweight boxy drape in Obsidian Black.",
      chapterSlug: "the-origin",
      imageUrl: "/images/products/become-oversized-tee-black-back.jpg",
      featured: true,
      order: 1,
      createdAt: now,
    },
    {
      id: "lb-02",
      title: "BEGIN — VERTICAL SPINE STUDY",
      caption: "Minimal NV chest crest paired with bold vertical NOVERTH spine typography.",
      chapterSlug: "the-origin",
      imageUrl: "/images/products/begin-regular-tee-black-back.jpg",
      featured: true,
      order: 2,
      createdAt: now,
    },
    {
      id: "lb-03",
      title: "EVOLVE — BUILT TO EVOLVE",
      caption: "Structured 420 GSM Obsidian Black fleece hoodie with signature Evolve artwork.",
      chapterSlug: "the-origin",
      imageUrl: "/images/products/evolve-hoodie-black-back.jpg",
      featured: true,
      order: 3,
      createdAt: now,
    },
    {
      id: "lb-04",
      title: "EVOLVE — GLACIER WHITE EDITION",
      caption: "Pure White heavyweight contrast with crimson-accented Evolve back print.",
      chapterSlug: "the-origin",
      imageUrl: "/images/products/evolve-hoodie-white-back.jpg",
      featured: true,
      order: 4,
      createdAt: now,
    },
    {
      id: "lb-05",
      title: "BECOME — GLACIER MONOCHROME",
      caption: "Stark black-on-white oversized silhouette from Chapter 01 — The Origin.",
      chapterSlug: "the-origin",
      imageUrl: "/images/products/become-oversized-tee-white-back.jpg",
      featured: true,
      order: 5,
      createdAt: now,
    },
    {
      id: "lb-06",
      title: "BEGIN — ARCTIC WHITE EDITION",
      caption: "Clean tailored everyday tee in pure white with contrast black spine mark.",
      chapterSlug: "the-origin",
      imageUrl: "/images/products/begin-regular-tee-white-back.jpg",
      featured: true,
      order: 6,
      createdAt: now,
    },
  ];
}

const DEFAULT_PRODUCTS: Product[] = [
  {
    id: "prod-01",
    slug: "noverth-begin-regular-tee-black",
    name: "BEGIN REGULAR T-SHIRT — BLACK",
    category: "T-SHIRTS",
    productType: "REGULAR_TSHIRT",
    chapterSlug: "the-origin",
    chapterName: "THE ORIGIN",
    designCode: "OR-01",
    shade: "BLACK",
    price: 4500,
    compareAtPrice: null,
    description:
      "Chapter 01 — The Origin. Tailored regular-fit tee in obsidian black featuring the centered white NV chest crest and bold vertical NOVERTH spine print on the back.",
    fabric: "200 GSM Combed Cotton Jersey",
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: ["Black"],
    frontImage: "/images/products/begin-regular-tee-black-front.jpg",
    backImage: "/images/products/begin-regular-tee-black-back.jpg",
    isNew: true,
    featured: true,
    stock: 35,
    status: "AVAILABLE",
    createdAt: "2026-12-24T10:00:00.000Z",
  },
  {
    id: "prod-02",
    slug: "noverth-begin-regular-tee-white",
    name: "BEGIN REGULAR T-SHIRT — WHITE",
    category: "T-SHIRTS",
    productType: "REGULAR_TSHIRT",
    chapterSlug: "the-origin",
    chapterName: "THE ORIGIN",
    designCode: "OR-01",
    shade: "WHITE",
    price: 4500,
    compareAtPrice: null,
    description:
      "Chapter 01 — The Origin. Crisp arctic-white regular-fit tee with high-contrast black NV center chest emblem and vertical NOVERTH back spine typography.",
    fabric: "200 GSM Combed Cotton Jersey",
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: ["White"],
    frontImage: "/images/products/begin-regular-tee-white-front.jpg",
    backImage: "/images/products/begin-regular-tee-white-back.jpg",
    isNew: true,
    featured: true,
    stock: 35,
    status: "AVAILABLE",
    createdAt: "2026-12-24T10:00:00.000Z",
  },
  {
    id: "prod-07",
    slug: "noverth-begin-regular-tee-red",
    name: "BEGIN REGULAR T-SHIRT — CRIMSON RED",
    category: "T-SHIRTS",
    productType: "REGULAR_TSHIRT",
    chapterSlug: "the-origin",
    chapterName: "THE ORIGIN",
    designCode: "OR-01",
    shade: "RED",
    price: 4500,
    compareAtPrice: null,
    description:
      "Chapter 01 — The Origin. Deep crimson-red regular-fit tee featuring the centered white NV chest crest and bold vertical NOVERTH spine typography on the back.",
    fabric: "200 GSM Combed Cotton Jersey",
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: ["Red"],
    frontImage: "/images/products/begin-regular-tee-red-front.jpg",
    backImage: "/images/products/begin-regular-tee-red-back.jpg",
    isNew: true,
    featured: true,
    stock: 30,
    status: "AVAILABLE",
    createdAt: "2026-12-24T10:00:00.000Z",
  },
  {
    id: "prod-03",
    slug: "noverth-become-oversized-tee-black",
    name: "BECOME OVERSIZED T-SHIRT — BLACK",
    category: "OVERSIZED",
    productType: "OVERSIZED_TSHIRT",
    chapterSlug: "the-origin",
    chapterName: "THE ORIGIN",
    designCode: "OR-02",
    shade: "BLACK",
    price: 5200,
    compareAtPrice: 6000,
    description:
      "Chapter 01 — The Origin. Drop-shoulder boxy silhouette crafted from 240 GSM heavyweight combed cotton. Minimalist white NV chest emblem paired with bold split-back 'BECOME WHO YOU CHOOSE TO BE.' graphic.",
    fabric: "240 GSM Heavyweight Combed Cotton",
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: ["Black"],
    frontImage: "/images/products/become-oversized-tee-black-front.jpg",
    backImage: "/images/products/become-oversized-tee-black-back.jpg",
    isNew: true,
    featured: true,
    stock: 30,
    status: "AVAILABLE",
    createdAt: "2026-12-24T10:00:00.000Z",
  },
  {
    id: "prod-04",
    slug: "noverth-become-oversized-tee-white",
    name: "BECOME OVERSIZED T-SHIRT — WHITE",
    category: "OVERSIZED",
    productType: "OVERSIZED_TSHIRT",
    chapterSlug: "the-origin",
    chapterName: "THE ORIGIN",
    designCode: "OR-02",
    shade: "WHITE",
    price: 5200,
    compareAtPrice: 6000,
    description:
      "Chapter 01 — The Origin. Heavyweight 240 GSM drop-shoulder oversized tee in pure glacier white with stark black NV front crest and full-back 'BECOME WHO YOU CHOOSE TO BE.' statement print.",
    fabric: "240 GSM Heavyweight Combed Cotton",
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: ["White"],
    frontImage: "/images/products/become-oversized-tee-white-front.jpg",
    backImage: "/images/products/become-oversized-tee-white-back.jpg",
    isNew: true,
    featured: true,
    stock: 30,
    status: "AVAILABLE",
    createdAt: "2026-12-24T10:00:00.000Z",
  },
  {
    id: "prod-05",
    slug: "noverth-evolve-hoodie-black",
    name: "EVOLVE HEAVY HOODIE — BLACK",
    category: "HOODIES",
    productType: "HOODIE",
    chapterSlug: "the-origin",
    chapterName: "THE ORIGIN",
    designCode: "OR-03",
    shade: "BLACK",
    price: 8900,
    compareAtPrice: 10500,
    description:
      "Chapter 01 — The Origin. Structured 420 GSM brushed fleece hoodie engineered for cold nights and commanding presence. Features white NV chest crest and crimson-slashed 'BUILT TO EVOLVE.' back artwork.",
    fabric: "420 GSM Brushed Heavy Fleece",
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: ["Black"],
    frontImage: "/images/products/evolve-hoodie-black-front.jpg",
    backImage: "/images/products/evolve-hoodie-black-back.jpg",
    isNew: true,
    featured: true,
    stock: 20,
    status: "AVAILABLE",
    createdAt: "2026-12-24T10:00:00.000Z",
  },
  {
    id: "prod-06",
    slug: "noverth-evolve-hoodie-white",
    name: "EVOLVE HEAVY HOODIE — WHITE",
    category: "HOODIES",
    productType: "HOODIE",
    chapterSlug: "the-origin",
    chapterName: "THE ORIGIN",
    designCode: "OR-03",
    shade: "WHITE",
    price: 8900,
    compareAtPrice: 10500,
    description:
      "Chapter 01 — The Origin. Glacier-white 420 GSM heavyweight brushed fleece hoodie with stark black NV front crest and detailed monochrome-and-crimson 'BUILT TO EVOLVE.' back graphic.",
    fabric: "420 GSM Brushed Heavy Fleece",
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: ["White"],
    frontImage: "/images/products/evolve-hoodie-white-front.jpg",
    backImage: "/images/products/evolve-hoodie-white-back.jpg",
    isNew: true,
    featured: true,
    stock: 20,
    status: "AVAILABLE",
    createdAt: "2026-12-24T10:00:00.000Z",
  },
];

function getFallbackPublicProducts(filters?: {
  category?: string;
  productType?: string;
  shade?: string;
  chapterSlug?: string;
  search?: string;
}): PublicProduct[] {
  return DEFAULT_PRODUCTS.map(sanitizeProductForPublic).filter((p) => {
    if (filters?.category && filters.category !== "ALL" && p.category !== filters.category) {
      return false;
    }
    if (filters?.productType && filters.productType !== "ALL" && p.productType !== filters.productType) {
      return false;
    }
    if (filters?.shade && filters.shade !== "ALL" && p.shade !== filters.shade) {
      return false;
    }
    if (filters?.chapterSlug && filters.chapterSlug !== "ALL" && p.chapterSlug !== filters.chapterSlug) {
      return false;
    }
    if (filters?.search) {
      const q = filters.search.toLowerCase();
      if (!p.name.toLowerCase().includes(q) && !p.description.toLowerCase().includes(q)) {
        return false;
      }
    }
    return true;
  });
}

// ==================== CHAPTERS ====================

export async function getAllChapters(): Promise<Chapter[]> {
  const cache = getReadCache();
  if (cache.chapters && cache.chapters.exp > Date.now()) {
    return cache.chapters.data;
  }
  try {
    const db = await getDb();
    const docs = await db
      .collection<Chapter>("chapters")
      .find({}, { projection: { _id: 0 } })
      .sort({ order: 1 })
      .toArray();
    const result =
      docs.length === 0
        ? DEFAULT_CHAPTERS
        : Array.from(new Map(docs.map((doc) => [doc.slug, doc])).values());
    cache.chapters = { data: result, exp: Date.now() + READ_CACHE_TTL_MS };
    return result;
  } catch (err) {
    console.error("[NOVERTH DB] getAllChapters fallback:", err);
    return DEFAULT_CHAPTERS;
  }
}

export async function getChapterBySlug(slug: string): Promise<Chapter | null> {
  const chapters = await getAllChapters();
  return chapters.find((c) => c.slug === slug) ?? null;
}

export async function updateChapter(
  slug: string,
  updates: Partial<Omit<Chapter, "id" | "order">>
): Promise<Chapter | null> {
  const db = await getDb();
  const cleaned = Object.fromEntries(
    Object.entries(updates).filter(([, v]) => v !== undefined)
  );
  const res = await db
    .collection<Chapter>("chapters")
    .findOneAndUpdate(
      { slug },
      { $set: { ...cleaned, updatedAt: new Date().toISOString() } },
      { returnDocument: "after", projection: { _id: 0 } }
    );
  invalidateCache("chapters");
  return res ?? null;
}

// ==================== PRODUCTS ====================

export async function getAllProducts(filters?: {
  category?: string;
  productType?: string;
  shade?: string;
  chapterSlug?: string;
  search?: string;
  includeUnpublished?: boolean;
}): Promise<Product[]> {
  const db = await getDb();
  const query: Record<string, unknown> = {};

  if (filters?.category && filters.category !== "ALL") {
    query.category = filters.category;
  }
  if (filters?.productType && filters.productType !== "ALL") {
    query.productType = filters.productType;
  }
  if (filters?.shade && filters.shade !== "ALL") {
    query.shade = filters.shade;
  }
  if (filters?.chapterSlug && filters.chapterSlug !== "ALL") {
    query.$or = [
      { chapterSlug: filters.chapterSlug },
      ...(filters.chapterSlug === "the-origin" ? [{ chapterSlug: { $exists: false } }] : []),
    ];
  }
  if (filters?.search) {
    const searchOr = [
      { name: { $regex: filters.search, $options: "i" } },
      { description: { $regex: filters.search, $options: "i" } },
      { designCode: { $regex: filters.search, $options: "i" } },
    ];
    if (query.$or) {
      query.$and = [{ $or: query.$or }, { $or: searchOr }];
      delete query.$or;
    } else {
      query.$or = searchOr;
    }
  }

  const docs = await db
    .collection<Product>("products")
    .find(query, { projection: { _id: 0 } })
    .sort({ featured: -1, isNew: -1, createdAt: -1 })
    .toArray();

  const normalized = docs.map(normalizeProduct);
  if (filters?.includeUnpublished) {
    return normalized;
  }
  return normalized.filter((p) => p.status !== "DRAFT" && p.status !== "ARCHIVED");
}

export async function getPublicProducts(filters?: {
  category?: string;
  productType?: string;
  shade?: string;
  chapterSlug?: string;
  search?: string;
}): Promise<PublicProduct[]> {
  const hasFilters = Boolean(
    filters &&
      (filters.category ||
        filters.productType ||
        filters.shade ||
        filters.chapterSlug ||
        filters.search)
  );
  try {
    if (!hasFilters) {
      const cache = getReadCache();
      if (cache.publicProducts && cache.publicProducts.exp > Date.now()) {
        return cache.publicProducts.data;
      }
      const products = await getAllProducts({ includeUnpublished: false });
      const sanitized = products.map(sanitizeProductForPublic);
      cache.publicProducts = { data: sanitized, exp: Date.now() + READ_CACHE_TTL_MS };
      return sanitized;
    }
    const products = await getAllProducts({ ...filters, includeUnpublished: false });
    return products.map(sanitizeProductForPublic);
  } catch (err) {
    console.error("[NOVERTH DB] getPublicProducts fallback:", err);
    return getFallbackPublicProducts(filters);
  }
}

export async function getProductBySlug(
  slug: string,
  includeCost = false
): Promise<Product | PublicProduct | null> {
  if (!includeCost) {
    const allPublic = await getPublicProducts();
    const cached = allPublic.find((p) => p.slug === slug);
    if (cached) return cached;
  }
  try {
    const db = await getDb();
    const doc = await db
      .collection<Product>("products")
      .findOne({ slug }, { projection: { _id: 0 } });
    if (!doc) return null;
    return includeCost ? normalizeProduct(doc) : sanitizeProductForPublic(doc);
  } catch (err) {
    console.error("[NOVERTH DB] getProductBySlug fallback:", err);
    const fallback = DEFAULT_PRODUCTS.find((p) => p.slug === slug);
    if (!fallback) return null;
    return includeCost ? normalizeProduct(fallback) : sanitizeProductForPublic(fallback);
  }
}

export async function getProductById(id: string): Promise<Product | null> {
  const db = await getDb();
  const doc = await db
    .collection<Product>("products")
    .findOne({ id }, { projection: { _id: 0 } });
  return doc ? normalizeProduct(doc) : null;
}

export async function createProduct(
  input: Omit<Product, "id" | "createdAt">
): Promise<Product> {
  const db = await getDb();
  const now = new Date().toISOString();
  const product: Product = normalizeProduct({
    ...input,
    id: `prod-${Date.now()}`,
    createdAt: now,
    updatedAt: now,
  });

  await db.collection<Product>("products").insertOne({ ...product });
  invalidateCache("publicProducts");
  return product;
}

export async function updateProduct(
  id: string,
  updates: Partial<Omit<Product, "id" | "createdAt">>
): Promise<Product | null> {
  const db = await getDb();
  const cleaned = Object.fromEntries(
    Object.entries(updates).filter(([, v]) => v !== undefined)
  );
  const res = await db
    .collection<Product>("products")
    .findOneAndUpdate(
      { id },
      { $set: { ...cleaned, updatedAt: new Date().toISOString() } },
      { returnDocument: "after", projection: { _id: 0 } }
    );
  invalidateCache("publicProducts");
  return res ? normalizeProduct(res) : null;
}

export async function deleteProduct(id: string): Promise<boolean> {
  const db = await getDb();
  const res = await db.collection<Product>("products").deleteOne({ id });
  invalidateCache("publicProducts");
  return res.deletedCount > 0;
}

// ==================== STORE SETTINGS ====================

export async function getStoreSettings(): Promise<StoreSettings> {
  const cache = getReadCache();
  if (cache.settings && cache.settings.exp > Date.now()) {
    return cache.settings.data;
  }
  try {
    const db = await getDb();
    const doc = await db
      .collection<StoreSettings>("store_settings")
      .findOne({ id: "default" }, { projection: { _id: 0 } });

    const normalized = doc ? normalizeSettings(doc) : getDefaultStoreSettings();
    cache.settings = { data: normalized, exp: Date.now() + READ_CACHE_TTL_MS };
    return normalized;
  } catch (err) {
    console.error("[NOVERTH DB] getStoreSettings fallback:", err);
    return getDefaultStoreSettings();
  }
}

export async function updateStoreSettings(
  data: Partial<Omit<StoreSettings, "id">>
): Promise<StoreSettings> {
  const db = await getDb();
  const current = await getStoreSettings();
  const cleaned = Object.fromEntries(
    Object.entries(data).filter(([, v]) => v !== undefined)
  );
  const updated: StoreSettings = normalizeSettings({ ...current, ...cleaned });

  await db
    .collection<StoreSettings>("store_settings")
    .updateOne({ id: "default" }, { $set: updated }, { upsert: true });

  invalidateCache("settings");
  return updated;
}

// ==================== DISCOUNT CODES ====================

export async function getAllDiscountCodes(): Promise<DiscountCode[]> {
  const db = await getDb();
  return db
    .collection<DiscountCode>("discount_codes")
    .find({}, { projection: { _id: 0 } })
    .sort({ createdAt: -1 })
    .toArray();
}

export async function createDiscountCode(
  input: Omit<DiscountCode, "id" | "usedCount" | "createdAt">
): Promise<DiscountCode> {
  const db = await getDb();
  const codeUpper = input.code.trim().toUpperCase();
  const existing = await db.collection<DiscountCode>("discount_codes").findOne({ code: codeUpper });
  if (existing) {
    throw new Error(`Discount code "${codeUpper}" already exists.`);
  }
  const doc: DiscountCode = {
    ...input,
    id: `disc-${Date.now()}`,
    code: codeUpper,
    usedCount: 0,
    createdAt: new Date().toISOString(),
  };
  await db.collection<DiscountCode>("discount_codes").insertOne({ ...doc });
  return doc;
}

export async function updateDiscountCode(
  id: string,
  updates: Partial<Omit<DiscountCode, "id" | "createdAt">>
): Promise<DiscountCode | null> {
  const db = await getDb();
  const cleaned = Object.fromEntries(
    Object.entries(updates).filter(([, v]) => v !== undefined)
  );
  const res = await db
    .collection<DiscountCode>("discount_codes")
    .findOneAndUpdate(
      { id },
      { $set: cleaned },
      { returnDocument: "after", projection: { _id: 0 } }
    );
  return res ?? null;
}

export async function deleteDiscountCode(id: string): Promise<boolean> {
  const db = await getDb();
  const res = await db.collection<DiscountCode>("discount_codes").deleteOne({ id });
  return res.deletedCount > 0;
}

export async function validateDiscountCode(
  code: string,
  subtotal: number
): Promise<{ valid: boolean; discountAmount: number; message: string; discount?: DiscountCode }> {
  const db = await getDb();
  const normalized = code.trim().toUpperCase();
  if (!normalized) {
    return { valid: false, discountAmount: 0, message: "Enter a discount code." };
  }
  const doc = await db
    .collection<DiscountCode>("discount_codes")
    .findOne({ code: normalized }, { projection: { _id: 0 } });

  if (!doc || !doc.active) {
    return { valid: false, discountAmount: 0, message: "Invalid or inactive discount code." };
  }
  if (doc.expiresAt && new Date(doc.expiresAt).getTime() < Date.now()) {
    return { valid: false, discountAmount: 0, message: "This discount code has expired." };
  }
  if (doc.maxUses !== null && doc.usedCount >= doc.maxUses) {
    return { valid: false, discountAmount: 0, message: "This discount code has reached its usage limit." };
  }
  if (subtotal < doc.minOrderAmount) {
    return {
      valid: false,
      discountAmount: 0,
      message: `Minimum order of LKR ${doc.minOrderAmount.toLocaleString()} required for this code.`,
    };
  }

  const rawDiscount =
    doc.type === "PERCENTAGE" ? Math.round((subtotal * doc.value) / 100) : doc.value;
  const discountAmount = Math.min(rawDiscount, subtotal);

  return {
    valid: true,
    discountAmount,
    message:
      doc.type === "PERCENTAGE"
        ? `${doc.value}% discount applied (-LKR ${discountAmount.toLocaleString()})`
        : `LKR ${discountAmount.toLocaleString()} discount applied`,
    discount: doc,
  };
}

// ==================== ORDERS (SERVER-SIDE PRICING & STOCK VALIDATION) ====================

export async function createOrder(input: {
  idempotencyKey?: string;
  customerId?: string | null;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryAddress: string;
  district?: string;
  city: string;
  notes?: string;
  paymentMethod?: PaymentMethod;
  slipUrl?: string;
  bankReference?: string;
  discountCode?: string;
  items: {
    productId: string;
    size: string;
    color: string;
    quantity: number;
  }[];
}): Promise<Order> {
  const db = await getDb();

  // Duplicate order protection via idempotency key
  if (input.idempotencyKey) {
    const existingOrder = await db
      .collection<Order>("orders")
      .findOne({ idempotencyKey: input.idempotencyKey }, { projection: { _id: 0 } });
    if (existingOrder) {
      return existingOrder;
    }
  }

  const settings = await getStoreSettings();
  const paymentMethod: PaymentMethod = input.paymentMethod || "BANK_TRANSFER";

  if (paymentMethod === "BANK_TRANSFER" && !settings.bankTransferEnabled) {
    throw new Error("Bank Transfer is currently disabled.");
  }
  if (paymentMethod === "COD" && !settings.codEnabled) {
    throw new Error("Cash on Delivery is not currently enabled.");
  }
  if (paymentMethod === "ONLINE_GATEWAY" && !settings.onlineGatewayEnabled) {
    throw new Error("Online Payment Gateway is not currently enabled.");
  }
  if (paymentMethod === "BANK_TRANSFER" && !input.slipUrl) {
    throw new Error("Payment slip upload is required for Bank Transfer orders.");
  }

  const chapters = await getAllChapters();
  const chapterMap = new Map(chapters.map((c) => [c.slug, c]));

  // Server-side verification of every product, release status, price, and stock
  const verifiedItems: Omit<OrderItem, "id" | "orderId">[] = [];
  const stockDeductions: { productId: string; size: string; color: string; quantity: number }[] = [];

  for (const reqItem of input.items) {
    const qty = Math.floor(Number(reqItem.quantity));
    if (!Number.isFinite(qty) || qty <= 0) {
      throw new Error("Invalid item quantity.");
    }

    const product = await getProductById(reqItem.productId);
    if (!product) {
      throw new Error(`Product not found: ${reqItem.productId}`);
    }
    if (product.status !== "AVAILABLE") {
      throw new Error(`"${product.name}" is not currently available for purchase.`);
    }
    const chapter = product.chapterSlug ? chapterMap.get(product.chapterSlug) : undefined;
    if (chapter && chapter.status !== "AVAILABLE") {
      throw new Error(`"${product.name}" belongs to an unreleased chapter and cannot be purchased.`);
    }

    // Check variant-level stock if variants are defined, otherwise product-level stock
    if (product.variants && product.variants.length > 0) {
      const variant = product.variants.find(
        (v) =>
          v.size.toLowerCase() === reqItem.size.toLowerCase() &&
          v.color.toLowerCase() === reqItem.color.toLowerCase()
      );
      if (variant && variant.stock < qty) {
        throw new Error(
          `Insufficient stock for ${product.name} (${reqItem.size} / ${reqItem.color}). Available: ${variant.stock}.`
        );
      }
    }
    if (product.stock < qty) {
      throw new Error(`Insufficient stock for ${product.name}. Available: ${product.stock}.`);
    }

    verifiedItems.push({
      productId: product.id,
      productSlug: product.slug,
      designCode: product.designCode,
      productName: product.name,
      productImage: product.frontImage,
      size: reqItem.size,
      color: reqItem.color,
      quantity: qty,
      unitPrice: product.price, // Always use authoritative server-side price
    });
    stockDeductions.push({
      productId: product.id,
      size: reqItem.size,
      color: reqItem.color,
      quantity: qty,
    });
  }

  const subtotal = verifiedItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  let discountAmount = 0;
  let appliedDiscountCode = "";
  if (input.discountCode?.trim()) {
    const check = await validateDiscountCode(input.discountCode, subtotal);
    if (!check.valid) {
      throw new Error(check.message);
    }
    discountAmount = check.discountAmount;
    appliedDiscountCode = check.discount!.code;
  }

  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const shippingFee =
    settings.freeShippingOver > 0 && discountedSubtotal >= settings.freeShippingOver
      ? 0
      : settings.shippingFee;
  const totalAmount = discountedSubtotal + shippingFee;

  // Atomically deduct stock to prevent overselling
  for (const ded of stockDeductions) {
    const res = await db.collection<Product>("products").updateOne(
      { id: ded.productId, stock: { $gte: ded.quantity } },
      { $inc: { stock: -ded.quantity } }
    );
    if (res.modifiedCount === 0) {
      throw new Error("Stock changed during checkout. Please refresh your bag and try again.");
    }
    // Also decrement matching variant stock if present
    await db.collection<Product>("products").updateOne(
      {
        id: ded.productId,
        "variants.size": ded.size,
        "variants.color": ded.color,
      },
      { $inc: { "variants.$.stock": -ded.quantity } }
    );
  }

  if (appliedDiscountCode) {
    await db
      .collection<DiscountCode>("discount_codes")
      .updateOne({ code: appliedDiscountCode }, { $inc: { usedCount: 1 } });
  }

  const randomCode = Math.floor(1000 + Math.random() * 9000);
  const orderId = `NVT-${new Date().getFullYear()}-${randomCode}`;
  const now = new Date().toISOString();

  const items: OrderItem[] = verifiedItems.map((item, idx) => ({
    ...item,
    id: `${orderId}-item-${idx + 1}`,
    orderId,
  }));

  const paymentStatus: PaymentStatus =
    paymentMethod === "COD" ? "COD_PENDING" : "PENDING_VERIFICATION";
  const orderStatus: OrderStatus = paymentMethod === "COD" ? "PENDING" : "PENDING";

  const order: Order = {
    id: orderId,
    idempotencyKey: input.idempotencyKey || undefined,
    customerId: input.customerId ?? null,
    customerName: input.customerName.trim(),
    customerEmail: input.customerEmail.trim().toLowerCase(),
    customerPhone: input.customerPhone.trim(),
    deliveryAddress: input.deliveryAddress.trim(),
    district: input.district?.trim() || "",
    city: input.city.trim(),
    notes: (input.notes ?? "").trim(),
    subtotal,
    discountCode: appliedDiscountCode || undefined,
    discountAmount,
    shippingFee,
    totalAmount,
    paymentMethod,
    paymentStatus,
    orderStatus,
    slipUrl: input.slipUrl ?? "",
    bankReference: (input.bankReference ?? "").trim(),
    courierName: "",
    waybillNumber: "",
    trackingLink: "",
    adminNote: "",
    verifiedAt: null,
    createdAt: now,
    updatedAt: now,
    items,
  };

  await db.collection<Order>("orders").insertOne({ ...order });
  invalidateCache("publicProducts");
  return order;
}

export async function getOrderById(id: string): Promise<Order | null> {
  const db = await getDb();
  const doc = await db
    .collection<Order>("orders")
    .findOne({ id }, { projection: { _id: 0 } });
  return doc ?? null;
}

export async function getAllOrders(): Promise<Order[]> {
  const db = await getDb();
  return db
    .collection<Order>("orders")
    .find({}, { projection: { _id: 0 } })
    .sort({ createdAt: -1 })
    .toArray();
}

export async function getOrdersByCustomer(customerId: string, email: string): Promise<Order[]> {
  const db = await getDb();
  return db
    .collection<Order>("orders")
    .find(
      {
        $or: [{ customerId }, { customerEmail: email.toLowerCase() }],
      },
      { projection: { _id: 0 } }
    )
    .sort({ createdAt: -1 })
    .toArray();
}

export async function updateOrderVerification(
  id: string,
  action: "VERIFY" | "REJECT" | "UPDATE_STATUS" | "UPDATE_LOGISTICS",
  payload?: {
    orderStatus?: OrderStatus;
    paymentStatus?: PaymentStatus;
    adminNote?: string;
    courierName?: string;
    waybillNumber?: string;
    trackingLink?: string;
  }
): Promise<Order | null> {
  const db = await getDb();
  const existing = await getOrderById(id);
  if (!existing) return null;

  const now = new Date().toISOString();
  let updates: Partial<Order> = { updatedAt: now };

  if (action === "VERIFY") {
    updates = {
      ...updates,
      paymentStatus: "VERIFIED",
      orderStatus: "CONFIRMED",
      adminNote: payload?.adminNote ?? "Payment verified by admin.",
      verifiedAt: now,
    };
  } else if (action === "REJECT") {
    updates = {
      ...updates,
      paymentStatus: "REJECTED",
      orderStatus: "CANCELLED",
      adminNote: payload?.adminNote ?? "Payment slip could not be verified.",
    };
    // Restore stock when rejecting a pending order
    if (existing.orderStatus !== "CANCELLED") {
      for (const item of existing.items) {
        await db
          .collection<Product>("products")
          .updateOne({ id: item.productId }, { $inc: { stock: item.quantity } });
      }
    }
  } else if (action === "UPDATE_STATUS" && payload?.orderStatus) {
    if (
      existing.paymentMethod === "BANK_TRANSFER" &&
      existing.paymentStatus !== "VERIFIED" &&
      ["CONFIRMED", "PROCESSING", "PACKED", "DISPATCHED", "SHIPPED", "DELIVERED"].includes(
        payload.orderStatus
      )
    ) {
      throw new Error("Cannot confirm or process a Bank Transfer order before payment is verified.");
    }
    updates = {
      ...updates,
      orderStatus: payload.orderStatus,
      ...(payload.paymentStatus ? { paymentStatus: payload.paymentStatus } : {}),
      ...(payload.adminNote !== undefined ? { adminNote: payload.adminNote } : {}),
    };
  } else if (action === "UPDATE_LOGISTICS") {
    updates = {
      ...updates,
      ...(payload?.courierName !== undefined ? { courierName: payload.courierName } : {}),
      ...(payload?.waybillNumber !== undefined ? { waybillNumber: payload.waybillNumber } : {}),
      ...(payload?.trackingLink !== undefined ? { trackingLink: payload.trackingLink } : {}),
      ...(payload?.adminNote !== undefined ? { adminNote: payload.adminNote } : {}),
      ...(payload?.paymentStatus !== undefined ? { paymentStatus: payload.paymentStatus } : {}),
      ...(payload?.orderStatus !== undefined ? { orderStatus: payload.orderStatus } : {}),
    };
  }

  await db.collection<Order>("orders").updateOne({ id }, { $set: updates });
  return getOrderById(id);
}

// ==================== NEWSLETTER ====================

export async function subscribeNewsletter(
  email: string,
  consent: boolean,
  chapterInterest?: string
): Promise<NewsletterSubscriber> {
  const db = await getDb();
  const normalizedEmail = email.trim().toLowerCase();
  const existing = await db
    .collection<NewsletterSubscriber>("newsletter_subscribers")
    .findOne({ email: normalizedEmail }, { projection: { _id: 0 } });

  if (existing) {
    if (chapterInterest && chapterInterest !== existing.chapterInterest) {
      await db
        .collection<NewsletterSubscriber>("newsletter_subscribers")
        .updateOne({ email: normalizedEmail }, { $set: { chapterInterest } });
      return { ...existing, chapterInterest };
    }
    return existing;
  }

  const doc: NewsletterSubscriber = {
    id: `sub-${Date.now()}`,
    email: normalizedEmail,
    chapterInterest: chapterInterest || "ALL",
    consent,
    subscribedAt: new Date().toISOString(),
  };
  await db.collection<NewsletterSubscriber>("newsletter_subscribers").insertOne({ ...doc });
  return doc;
}

export async function getAllNewsletterSubscribers(): Promise<NewsletterSubscriber[]> {
  const db = await getDb();
  return db
    .collection<NewsletterSubscriber>("newsletter_subscribers")
    .find({}, { projection: { _id: 0 } })
    .sort({ subscribedAt: -1 })
    .toArray();
}

// ==================== LOOKBOOK ====================

export async function getAllLookbookItems(): Promise<LookbookItem[]> {
  const cache = getReadCache();
  if (cache.lookbook && cache.lookbook.exp > Date.now()) {
    return cache.lookbook.data;
  }
  try {
    const db = await getDb();
    const docs = await db
      .collection<LookbookItem>("lookbook_items")
      .find({}, { projection: { _id: 0 } })
      .sort({ order: 1, createdAt: -1 })
      .toArray();
    const unique = new Map<string, LookbookItem>();
    for (const doc of docs) {
      if (!unique.has(doc.id)) {
        unique.set(doc.id, doc);
      }
    }
    const result = unique.size > 0 ? Array.from(unique.values()) : getDefaultLookbookItems();
    cache.lookbook = { data: result, exp: Date.now() + READ_CACHE_TTL_MS };
    return result;
  } catch (err) {
    console.error("[NOVERTH DB] getAllLookbookItems fallback:", err);
    return getDefaultLookbookItems();
  }
}

export async function createLookbookItem(
  input: Omit<LookbookItem, "id" | "createdAt">
): Promise<LookbookItem> {
  const db = await getDb();
  const doc: LookbookItem = {
    ...input,
    id: `lb-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  await db.collection<LookbookItem>("lookbook_items").insertOne({ ...doc });
  invalidateCache("lookbook");
  return doc;
}

export async function deleteLookbookItem(id: string): Promise<boolean> {
  const db = await getDb();
  const res = await db.collection<LookbookItem>("lookbook_items").deleteOne({ id });
  invalidateCache("lookbook");
  return res.deletedCount > 0;
}

// ==================== CUSTOMERS ====================

export async function createCustomer(
  input: Omit<Customer, "id" | "createdAt">
): Promise<PublicCustomer> {
  const db = await getDb();
  const email = input.email.trim().toLowerCase();
  const existing = await db.collection<Customer>("customers").findOne({ email });
  if (existing) {
    throw new Error("An account with this email already exists.");
  }
  const customer: Customer = {
    ...input,
    id: `cust-${Date.now()}`,
    email,
    createdAt: new Date().toISOString(),
  };
  await db.collection<Customer>("customers").insertOne({ ...customer });
  const { passwordHash: _ph, ...pub } = customer;
  void _ph;
  return pub;
}

export async function findCustomerByEmail(email: string): Promise<Customer | null> {
  const db = await getDb();
  return (
    (await db
      .collection<Customer>("customers")
      .findOne({ email: email.trim().toLowerCase() }, { projection: { _id: 0 } })) ?? null
  );
}

export async function findCustomerById(id: string): Promise<PublicCustomer | null> {
  const db = await getDb();
  const doc = await db
    .collection<Customer>("customers")
    .findOne({ id }, { projection: { _id: 0, passwordHash: 0 } });
  return (doc as PublicCustomer | null) ?? null;
}

export async function updateCustomerProfile(
  id: string,
  updates: Partial<Pick<Customer, "name" | "phone" | "district" | "city" | "address">>
): Promise<PublicCustomer | null> {
  const db = await getDb();
  const cleaned = Object.fromEntries(
    Object.entries(updates).filter(([, v]) => v !== undefined)
  );
  const res = await db
    .collection<Customer>("customers")
    .findOneAndUpdate(
      { id },
      { $set: cleaned },
      { returnDocument: "after", projection: { _id: 0, passwordHash: 0 } }
    );
  return (res as PublicCustomer | null) ?? null;
}

export async function getAllCustomers(): Promise<PublicCustomer[]> {
  const db = await getDb();
  return db
    .collection<PublicCustomer>("customers")
    .find({}, { projection: { _id: 0, passwordHash: 0 } })
    .sort({ createdAt: -1 })
    .toArray();
}

// ==================== CONTACT MESSAGES ====================

export async function createContactMessage(
  input: Omit<ContactMessage, "id" | "status" | "createdAt">
): Promise<ContactMessage> {
  const db = await getDb();
  const doc: ContactMessage = {
    ...input,
    id: `msg-${Date.now()}`,
    status: "NEW",
    createdAt: new Date().toISOString(),
  };
  await db.collection<ContactMessage>("contact_messages").insertOne({ ...doc });
  return doc;
}

export async function getAllContactMessages(): Promise<ContactMessage[]> {
  const db = await getDb();
  return db
    .collection<ContactMessage>("contact_messages")
    .find({}, { projection: { _id: 0 } })
    .sort({ createdAt: -1 })
    .toArray();
}
