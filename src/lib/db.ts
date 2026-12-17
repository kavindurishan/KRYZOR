import { MongoClient, type Db } from "mongodb";
import type {
  Order,
  OrderItem,
  OrderStatus,
  Product,
  StoreSettings,
} from "@/types";

const DB_NAME = "kryzor";

declare global {
  var __kryzorMongoClientPromise: Promise<MongoClient> | undefined;
  var __kryzorSeeded: boolean | undefined;
}

function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not set.");
  }

  if (!global.__kryzorMongoClientPromise) {
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 8000,
      connectTimeoutMS: 8000,
      family: 4,
    });
    global.__kryzorMongoClientPromise = client.connect().catch((err) => {
      global.__kryzorMongoClientPromise = undefined;
      throw err;
    });
  }

  return global.__kryzorMongoClientPromise;
}

async function getDb(): Promise<Db> {
  let client: MongoClient;
  try {
    client = await getClientPromise();
  } catch {
    // Retry once on transient TLS/ECONNRESET hiccups
    global.__kryzorMongoClientPromise = undefined;
    client = await getClientPromise();
  }
  const db = client.db(DB_NAME);

  if (!global.__kryzorSeeded) {
    await seedDatabase(db);
    global.__kryzorSeeded = true;
  }

  return db;
}

async function seedDatabase(db: Db) {
  const settingsCol = db.collection<StoreSettings>("store_settings");
  const existingSettings = await settingsCol.findOne({ id: "default" });

  if (!existingSettings) {
    const dropDate = new Date(Date.now() + 9 * 24 * 60 * 60 * 1000).toISOString();
    await settingsCol.insertOne({
      id: "default",
      bankName: "Commercial Bank of Ceylon",
      accountName: "KRYZOR APPAREL (PVT) LTD",
      accountNumber: "8004 2918 4410",
      branchName: "Colombo 03 - Kollupitiya",
      whatsappNumber: "+94 77 450 8890",
      shippingFee: 450,
      freeShippingOver: 15000,
      dropTitle: "DROP 01 // BE YOUR OWN STANDARD",
      dropEndDate: dropDate,
    });
  }

  const productsCol = db.collection<Product>("products");
  const productCount = await productsCol.countDocuments();

  if (productCount === 0) {
    const now = new Date().toISOString();
    const initialProducts: Product[] = [
      {
        id: "prod-01",
        slug: "kryzor-standard-oversized-tee-black",
        name: "KRYZOR STANDARD OVERSIZED TEE",
        category: "OVERSIZED",
        shade: "BLACK",
        price: 5200,
        compareAtPrice: 6000,
        description:
          "Drop-shoulder boxy silhouette crafted from 240 GSM heavyweight combed cotton. Features minimalist chest K-slash emblem and bold full-back 'BE YOUR OWN STANDARD' statement print.",
        fabric: "240 GSM Heavyweight Combed Cotton",
        sizes: ["S", "M", "L", "XL", "2XL"],
        colors: ["Obsidian Black"],
        frontImage: "/images/products/oversized-tee-black-front.jpg",
        backImage: "/images/products/oversized-tee-black-back.jpg",
        isNew: true,
        featured: true,
        stock: 32,
        createdAt: now,
      },
      {
        id: "prod-02",
        slug: "kryzor-apex-hoodie-obsidian",
        name: "KRYZOR APEX HEAVY HOODIE — BLACK",
        category: "HOODIES",
        shade: "BLACK",
        price: 8900,
        compareAtPrice: 10500,
        description:
          "Structured 420 GSM brushed fleece hoodie engineered for cold nights and street presence. Metallic-sheen KRYZOR back typography with front slash chest crest.",
        fabric: "420 GSM Brushed Heavy Fleece",
        sizes: ["S", "M", "L", "XL", "2XL"],
        colors: ["Obsidian Black"],
        frontImage: "/images/products/hoodie-black-front.jpg",
        backImage: "/images/products/hoodie-black-back.jpg",
        isNew: true,
        featured: true,
        stock: 18,
        createdAt: now,
      },
      {
        id: "prod-03",
        slug: "kryzor-apex-hoodie-glacier",
        name: "KRYZOR APEX HEAVY HOODIE — WHITE",
        category: "HOODIES",
        shade: "WHITE",
        price: 8900,
        compareAtPrice: 10500,
        description:
          "Clean glacier-white heavyweight fleece hoodie with stark contrast K-slash front mark and cyber-blue accented KRYZOR back wordmark.",
        fabric: "420 GSM Brushed Heavy Fleece",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Glacier White"],
        frontImage: "/images/products/hoodie-white-front.jpg",
        backImage: "/images/products/hoodie-white-back.jpg",
        isNew: true,
        featured: true,
        stock: 15,
        createdAt: now,
      },
      {
        id: "prod-04",
        slug: "kryzor-spine-performance-tee-black",
        name: "KRYZOR SPINE PERFORMANCE TEE — BLACK",
        category: "T-SHIRTS",
        shade: "BLACK",
        price: 4500,
        compareAtPrice: null,
        description:
          "Breathable 4-way stretch athletic tee built for movement. Minimal front chest wordmark paired with our signature vertical spine stripe and K-mark on the back.",
        fabric: "190 GSM Moisture-Wicking Tech Knit",
        sizes: ["S", "M", "L", "XL", "2XL"],
        colors: ["Stealth Black"],
        frontImage: "/images/products/perf-tee-black-front.jpg",
        backImage: "/images/products/perf-tee-black-back.jpg",
        isNew: true,
        featured: true,
        stock: 40,
        createdAt: now,
      },
      {
        id: "prod-05",
        slug: "kryzor-spine-performance-tee-navy",
        name: "KRYZOR SPINE PERFORMANCE TEE — NAVY",
        category: "T-SHIRTS",
        shade: "NAVY",
        price: 4500,
        compareAtPrice: null,
        description:
          "Deep cobalt-navy athletic cut with reflective-feel white chest logo, woven hem tag, and crisp vertical spine detail.",
        fabric: "190 GSM Moisture-Wicking Tech Knit",
        sizes: ["S", "M", "L", "XL", "2XL"],
        colors: ["Cobalt Navy"],
        frontImage: "/images/products/perf-tee-navy-front.jpg",
        backImage: "/images/products/perf-tee-navy-back.jpg",
        isNew: true,
        featured: true,
        stock: 28,
        createdAt: now,
      },
      {
        id: "prod-06",
        slug: "kryzor-core-performance-tee-white",
        name: "KRYZOR CORE PERFORMANCE TEE — WHITE",
        category: "T-SHIRTS",
        shade: "WHITE",
        price: 4200,
        compareAtPrice: null,
        description:
          "Crisp arctic white performance tee with stealth black chest wordmark and woven K-tab at the hem. Tailored athletic fit.",
        fabric: "190 GSM Moisture-Wicking Tech Knit",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Arctic White"],
        frontImage: "/images/products/perf-tee-white-front.jpg",
        backImage: "/images/products/perf-tee-white-front.jpg",
        isNew: false,
        featured: true,
        stock: 35,
        createdAt: now,
      },
    ];

    await productsCol.insertMany(initialProducts);
  }
}

export async function getAllProducts(filters?: {
  category?: string;
  shade?: string;
  search?: string;
}): Promise<Product[]> {
  const db = await getDb();
  const query: Record<string, unknown> = {};

  if (filters?.category && filters.category !== "ALL") {
    query.category = filters.category;
  }
  if (filters?.shade && filters.shade !== "ALL") {
    query.shade = filters.shade;
  }
  if (filters?.search) {
    query.$or = [
      { name: { $regex: filters.search, $options: "i" } },
      { description: { $regex: filters.search, $options: "i" } },
    ];
  }

  const docs = await db
    .collection<Product>("products")
    .find(query, { projection: { _id: 0 } })
    .sort({ isNew: -1, createdAt: -1 })
    .toArray();

  return docs;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const db = await getDb();
  const doc = await db
    .collection<Product>("products")
    .findOne({ slug }, { projection: { _id: 0 } });
  return doc ?? null;
}

export async function createProduct(
  input: Omit<Product, "id" | "createdAt">
): Promise<Product> {
  const db = await getDb();
  const product: Product = {
    ...input,
    id: `prod-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };

  await db.collection<Product>("products").insertOne({ ...product });
  return product;
}

export async function deleteProduct(id: string): Promise<boolean> {
  const db = await getDb();
  const res = await db.collection<Product>("products").deleteOne({ id });
  return res.deletedCount > 0;
}

export async function getStoreSettings(): Promise<StoreSettings> {
  const db = await getDb();
  const doc = await db
    .collection<StoreSettings>("store_settings")
    .findOne({ id: "default" }, { projection: { _id: 0 } });

  if (!doc) {
    throw new Error("Store settings not initialized");
  }
  return doc;
}

export async function updateStoreSettings(
  data: Partial<Omit<StoreSettings, "id">>
): Promise<StoreSettings> {
  const db = await getDb();
  const current = await getStoreSettings();
  const cleaned = Object.fromEntries(
    Object.entries(data).filter(([, v]) => v !== undefined)
  );
  const updated: StoreSettings = { ...current, ...cleaned };

  await db
    .collection<StoreSettings>("store_settings")
    .updateOne({ id: "default" }, { $set: updated }, { upsert: true });

  return updated;
}

export async function createOrder(input: {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryAddress: string;
  city: string;
  notes?: string;
  slipUrl: string;
  bankReference?: string;
  items: Omit<OrderItem, "id" | "orderId">[];
}): Promise<Order> {
  const db = await getDb();
  const settings = await getStoreSettings();
  const subtotal = input.items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const shippingFee = subtotal >= settings.freeShippingOver ? 0 : settings.shippingFee;
  const totalAmount = subtotal + shippingFee;

  const randomCode = Math.floor(1000 + Math.random() * 9000);
  const orderId = `KRZ-${new Date().getFullYear()}-${randomCode}`;
  const now = new Date().toISOString();

  const items: OrderItem[] = input.items.map((item, idx) => ({
    ...item,
    id: `${orderId}-item-${idx + 1}`,
    orderId,
  }));

  const order: Order = {
    id: orderId,
    customerName: input.customerName,
    customerEmail: input.customerEmail,
    customerPhone: input.customerPhone,
    deliveryAddress: input.deliveryAddress,
    city: input.city,
    notes: input.notes ?? "",
    subtotal,
    shippingFee,
    totalAmount,
    paymentMethod: "BANK_TRANSFER",
    paymentStatus: "PENDING_VERIFICATION",
    orderStatus: "PAYMENT_PENDING",
    slipUrl: input.slipUrl,
    bankReference: input.bankReference ?? "",
    adminNote: "",
    verifiedAt: null,
    createdAt: now,
    updatedAt: now,
    items,
  };

  await db.collection<Order>("orders").insertOne({ ...order });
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

export async function updateOrderVerification(
  id: string,
  action: "VERIFY" | "REJECT" | "UPDATE_STATUS",
  payload?: { orderStatus?: OrderStatus; adminNote?: string }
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
      adminNote: payload?.adminNote ?? "Bank slip verified by admin.",
      verifiedAt: now,
    };
  } else if (action === "REJECT") {
    updates = {
      ...updates,
      paymentStatus: "REJECTED",
      orderStatus: "CANCELLED",
      adminNote: payload?.adminNote ?? "Payment slip could not be verified.",
    };
  } else if (action === "UPDATE_STATUS" && payload?.orderStatus) {
    if (
      existing.paymentStatus !== "VERIFIED" &&
      ["CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED"].includes(payload.orderStatus)
    ) {
      throw new Error("Cannot confirm or process order before payment slip is verified.");
    }
    updates = {
      ...updates,
      orderStatus: payload.orderStatus,
      ...(payload.adminNote !== undefined ? { adminNote: payload.adminNote } : {}),
    };
  }

  await db.collection<Order>("orders").updateOne({ id }, { $set: updates });
  return getOrderById(id);
}
