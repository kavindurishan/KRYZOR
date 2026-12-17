import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import type {
  Order,
  OrderItem,
  OrderStatus,
  PaymentStatus,
  Product,
  ProductCategory,
  ProductShade,
  StoreSettings,
} from "@/types";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "kryzor.db");

declare global {
  var __kryzorDb: DatabaseSync | undefined;
}

function getDb(): DatabaseSync {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!global.__kryzorDb) {
    const db = new DatabaseSync(DB_PATH);
    initSchema(db);
    seedDatabase(db);
    global.__kryzorDb = db;
  }

  return global.__kryzorDb;
}

function initSchema(db: DatabaseSync) {
  db.exec(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      shade TEXT NOT NULL,
      price INTEGER NOT NULL,
      compareAtPrice INTEGER,
      description TEXT NOT NULL,
      fabric TEXT NOT NULL,
      sizes TEXT NOT NULL,
      colors TEXT NOT NULL,
      frontImage TEXT NOT NULL,
      backImage TEXT NOT NULL,
      isNew INTEGER NOT NULL DEFAULT 1,
      featured INTEGER NOT NULL DEFAULT 0,
      stock INTEGER NOT NULL DEFAULT 25,
      createdAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      customerName TEXT NOT NULL,
      customerEmail TEXT NOT NULL,
      customerPhone TEXT NOT NULL,
      deliveryAddress TEXT NOT NULL,
      city TEXT NOT NULL,
      notes TEXT NOT NULL DEFAULT '',
      subtotal INTEGER NOT NULL,
      shippingFee INTEGER NOT NULL,
      totalAmount INTEGER NOT NULL,
      paymentMethod TEXT NOT NULL DEFAULT 'BANK_TRANSFER',
      paymentStatus TEXT NOT NULL DEFAULT 'PENDING_VERIFICATION',
      orderStatus TEXT NOT NULL DEFAULT 'PAYMENT_PENDING',
      slipUrl TEXT NOT NULL,
      bankReference TEXT NOT NULL DEFAULT '',
      adminNote TEXT NOT NULL DEFAULT '',
      verifiedAt TEXT,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id TEXT PRIMARY KEY,
      orderId TEXT NOT NULL,
      productId TEXT NOT NULL,
      productName TEXT NOT NULL,
      productImage TEXT NOT NULL,
      size TEXT NOT NULL,
      color TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      unitPrice INTEGER NOT NULL,
      FOREIGN KEY (orderId) REFERENCES orders(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS store_settings (
      id TEXT PRIMARY KEY,
      bankName TEXT NOT NULL,
      accountName TEXT NOT NULL,
      accountNumber TEXT NOT NULL,
      branchName TEXT NOT NULL,
      whatsappNumber TEXT NOT NULL,
      shippingFee INTEGER NOT NULL,
      freeShippingOver INTEGER NOT NULL,
      dropTitle TEXT NOT NULL,
      dropEndDate TEXT NOT NULL
    );
  `);
}

function seedDatabase(db: DatabaseSync) {
  const settingsCount = db.prepare("SELECT COUNT(*) as count FROM store_settings").get() as {
    count: number;
  };
  if (settingsCount.count === 0) {
    const dropDate = new Date(Date.now() + 9 * 24 * 60 * 60 * 1000).toISOString();
    db.prepare(`
      INSERT INTO store_settings (
        id, bankName, accountName, accountNumber, branchName,
        whatsappNumber, shippingFee, freeShippingOver, dropTitle, dropEndDate
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      "default",
      "Commercial Bank of Ceylon",
      "KRYZOR APPAREL (PVT) LTD",
      "8004 2918 4410",
      "Colombo 03 - Kollupitiya",
      "+94 77 450 8890",
      450,
      15000,
      "DROP 01 // BE YOUR OWN STANDARD",
      dropDate
    );
  }

  const productCount = db.prepare("SELECT COUNT(*) as count FROM products").get() as {
    count: number;
  };
  if (productCount.count === 0) {
    const now = new Date().toISOString();
    const initialProducts = [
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
        isNew: 1,
        featured: 1,
        stock: 32,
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
        isNew: 1,
        featured: 1,
        stock: 18,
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
        isNew: 1,
        featured: 1,
        stock: 15,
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
        isNew: 1,
        featured: 1,
        stock: 40,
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
        isNew: 1,
        featured: 1,
        stock: 28,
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
        isNew: 0,
        featured: 1,
        stock: 35,
      },
    ];

    const stmt = db.prepare(`
      INSERT INTO products (
        id, slug, name, category, shade, price, compareAtPrice,
        description, fabric, sizes, colors, frontImage, backImage,
        isNew, featured, stock, createdAt
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const p of initialProducts) {
      stmt.run(
        p.id,
        p.slug,
        p.name,
        p.category,
        p.shade,
        p.price,
        p.compareAtPrice,
        p.description,
        p.fabric,
        JSON.stringify(p.sizes),
        JSON.stringify(p.colors),
        p.frontImage,
        p.backImage,
        p.isNew,
        p.featured,
        p.stock,
        now
      );
    }
  }
}

function mapProduct(row: Record<string, unknown>): Product {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    category: String(row.category) as ProductCategory,
    shade: String(row.shade) as ProductShade,
    price: Number(row.price),
    compareAtPrice: row.compareAtPrice !== null && row.compareAtPrice !== undefined ? Number(row.compareAtPrice) : null,
    description: String(row.description),
    fabric: String(row.fabric),
    sizes: JSON.parse(String(row.sizes)) as string[],
    colors: JSON.parse(String(row.colors)) as string[],
    frontImage: String(row.frontImage),
    backImage: String(row.backImage),
    isNew: Boolean(row.isNew),
    featured: Boolean(row.featured),
    stock: Number(row.stock),
    createdAt: String(row.createdAt),
  };
}

export function getAllProducts(filters?: { category?: string; shade?: string; search?: string }): Product[] {
  const db = getDb();
  let query = "SELECT * FROM products WHERE 1=1";
  const params: unknown[] = [];

  if (filters?.category && filters.category !== "ALL") {
    query += " AND category = ?";
    params.push(filters.category);
  }
  if (filters?.shade && filters.shade !== "ALL") {
    query += " AND shade = ?";
    params.push(filters.shade);
  }
  if (filters?.search) {
    query += " AND (LOWER(name) LIKE ? OR LOWER(description) LIKE ?)";
    const term = `%${filters.search.toLowerCase()}%`;
    params.push(term, term);
  }

  query += " ORDER BY isNew DESC, createdAt DESC";
  const rows = db.prepare(query).all(...params);
  return rows.map(mapProduct);
}

export function getProductBySlug(slug: string): Product | null {
  const db = getDb();
  const row = db.prepare("SELECT * FROM products WHERE slug = ?").get(slug);
  return row ? mapProduct(row) : null;
}

export function createProduct(input: Omit<Product, "id" | "createdAt">): Product {
  const db = getDb();
  const id = `prod-${Date.now()}`;
  const createdAt = new Date().toISOString();

  db.prepare(`
    INSERT INTO products (
      id, slug, name, category, shade, price, compareAtPrice,
      description, fabric, sizes, colors, frontImage, backImage,
      isNew, featured, stock, createdAt
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    input.slug,
    input.name,
    input.category,
    input.shade,
    input.price,
    input.compareAtPrice,
    input.description,
    input.fabric,
    JSON.stringify(input.sizes),
    JSON.stringify(input.colors),
    input.frontImage,
    input.backImage,
    input.isNew ? 1 : 0,
    input.featured ? 1 : 0,
    input.stock,
    createdAt
  );

  return getProductBySlug(input.slug)!;
}

export function deleteProduct(id: string): boolean {
  const db = getDb();
  const res = db.prepare("DELETE FROM products WHERE id = ?").run(id);
  return Number(res.changes) > 0;
}

export function getStoreSettings(): StoreSettings {
  const db = getDb();
  const row = db.prepare("SELECT * FROM store_settings WHERE id = 'default'").get();
  if (!row) {
    throw new Error("Store settings not initialized");
  }
  return {
    id: String(row.id),
    bankName: String(row.bankName),
    accountName: String(row.accountName),
    accountNumber: String(row.accountNumber),
    branchName: String(row.branchName),
    whatsappNumber: String(row.whatsappNumber),
    shippingFee: Number(row.shippingFee),
    freeShippingOver: Number(row.freeShippingOver),
    dropTitle: String(row.dropTitle),
    dropEndDate: String(row.dropEndDate),
  };
}

export function updateStoreSettings(data: Partial<Omit<StoreSettings, "id">>): StoreSettings {
  const db = getDb();
  const current = getStoreSettings();
  const updated = { ...current, ...data };

  db.prepare(`
    UPDATE store_settings SET
      bankName = ?,
      accountName = ?,
      accountNumber = ?,
      branchName = ?,
      whatsappNumber = ?,
      shippingFee = ?,
      freeShippingOver = ?,
      dropTitle = ?,
      dropEndDate = ?
    WHERE id = 'default'
  `).run(
    updated.bankName,
    updated.accountName,
    updated.accountNumber,
    updated.branchName,
    updated.whatsappNumber,
    updated.shippingFee,
    updated.freeShippingOver,
    updated.dropTitle,
    updated.dropEndDate
  );

  return getStoreSettings();
}

function mapOrder(row: Record<string, unknown>, items: OrderItem[]): Order {
  return {
    id: String(row.id),
    customerName: String(row.customerName),
    customerEmail: String(row.customerEmail),
    customerPhone: String(row.customerPhone),
    deliveryAddress: String(row.deliveryAddress),
    city: String(row.city),
    notes: String(row.notes ?? ""),
    subtotal: Number(row.subtotal),
    shippingFee: Number(row.shippingFee),
    totalAmount: Number(row.totalAmount),
    paymentMethod: String(row.paymentMethod),
    paymentStatus: String(row.paymentStatus) as PaymentStatus,
    orderStatus: String(row.orderStatus) as OrderStatus,
    slipUrl: String(row.slipUrl),
    bankReference: String(row.bankReference ?? ""),
    adminNote: String(row.adminNote ?? ""),
    verifiedAt: row.verifiedAt ? String(row.verifiedAt) : null,
    createdAt: String(row.createdAt),
    updatedAt: String(row.updatedAt),
    items,
  };
}

function getOrderItems(db: DatabaseSync, orderId: string): OrderItem[] {
  const rows = db.prepare("SELECT * FROM order_items WHERE orderId = ?").all(orderId);
  return rows.map((r) => ({
    id: String(r.id),
    orderId: String(r.orderId),
    productId: String(r.productId),
    productName: String(r.productName),
    productImage: String(r.productImage),
    size: String(r.size),
    color: String(r.color),
    quantity: Number(r.quantity),
    unitPrice: Number(r.unitPrice),
  }));
}

export function createOrder(input: {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryAddress: string;
  city: string;
  notes?: string;
  slipUrl: string;
  bankReference?: string;
  items: {
    productId: string;
    productName: string;
    productImage: string;
    size: string;
    color: string;
    quantity: number;
    unitPrice: number;
  }[];
}): Order {
  const db = getDb();
  const settings = getStoreSettings();
  const subtotal = input.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const shippingFee = subtotal >= settings.freeShippingOver ? 0 : settings.shippingFee;
  const totalAmount = subtotal + shippingFee;

  const randomCode = Math.floor(1000 + Math.random() * 9000);
  const orderId = `KRZ-${new Date().getFullYear()}-${randomCode}`;
  const now = new Date().toISOString();

  db.prepare(`
    INSERT INTO orders (
      id, customerName, customerEmail, customerPhone, deliveryAddress, city, notes,
      subtotal, shippingFee, totalAmount, paymentMethod, paymentStatus, orderStatus,
      slipUrl, bankReference, adminNote, verifiedAt, createdAt, updatedAt
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'BANK_TRANSFER', 'PENDING_VERIFICATION', 'PAYMENT_PENDING', ?, ?, '', NULL, ?, ?)
  `).run(
    orderId,
    input.customerName,
    input.customerEmail,
    input.customerPhone,
    input.deliveryAddress,
    input.city,
    input.notes ?? "",
    subtotal,
    shippingFee,
    totalAmount,
    input.slipUrl,
    input.bankReference ?? "",
    now,
    now
  );

  const itemStmt = db.prepare(`
    INSERT INTO order_items (
      id, orderId, productId, productName, productImage, size, color, quantity, unitPrice
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (let i = 0; i < input.items.length; i++) {
    const item = input.items[i];
    itemStmt.run(
      `${orderId}-item-${i + 1}`,
      orderId,
      item.productId,
      item.productName,
      item.productImage,
      item.size,
      item.color,
      item.quantity,
      item.unitPrice
    );
  }

  return getOrderById(orderId)!;
}

export function getOrderById(id: string): Order | null {
  const db = getDb();
  const row = db.prepare("SELECT * FROM orders WHERE id = ?").get(id);
  if (!row) return null;
  const items = getOrderItems(db, id);
  return mapOrder(row, items);
}

export function getAllOrders(): Order[] {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM orders ORDER BY createdAt DESC").all();
  return rows.map((row) => mapOrder(row, getOrderItems(db, String(row.id))));
}

export function updateOrderVerification(
  id: string,
  action: "VERIFY" | "REJECT" | "UPDATE_STATUS",
  payload?: { orderStatus?: OrderStatus; adminNote?: string }
): Order | null {
  const db = getDb();
  const existing = getOrderById(id);
  if (!existing) return null;

  const now = new Date().toISOString();

  if (action === "VERIFY") {
    db.prepare(`
      UPDATE orders SET
        paymentStatus = 'VERIFIED',
        orderStatus = 'CONFIRMED',
        adminNote = ?,
        verifiedAt = ?,
        updatedAt = ?
      WHERE id = ?
    `).run(payload?.adminNote ?? "Bank slip verified by admin.", now, now, id);
  } else if (action === "REJECT") {
    db.prepare(`
      UPDATE orders SET
        paymentStatus = 'REJECTED',
        orderStatus = 'CANCELLED',
        adminNote = ?,
        updatedAt = ?
      WHERE id = ?
    `).run(payload?.adminNote ?? "Payment slip could not be verified.", now, id);
  } else if (action === "UPDATE_STATUS" && payload?.orderStatus) {
    // Prevent confirming/processing an order if payment is not verified
    if (
      existing.paymentStatus !== "VERIFIED" &&
      ["CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED"].includes(payload.orderStatus)
    ) {
      throw new Error("Cannot confirm or process order before payment slip is verified.");
    }
    db.prepare(`
      UPDATE orders SET
        orderStatus = ?,
        adminNote = COALESCE(?, adminNote),
        updatedAt = ?
      WHERE id = ?
    `).run(payload.orderStatus, payload.adminNote ?? null, now, id);
  }

  return getOrderById(id);
}
