import express from "express";

const app = express();
const PORT = 4000;

app.use(express.json());

const groceryItems = [
  {
    id: 1,
    name: "Basmati Rice",
    category: "Grains",
    unit: "1 kg",
    price: 120,
    stock: 50
  },
  {
    id: 2,
    name: "Toor Dal",
    category: "Pulses",
    unit: "1 kg",
    price: 160,
    stock: 5
  },
  {
    id: 3,
    name: "Butter",
    category: "Dairy",
    unit: "100 g",
    price: 56,
    stock: 30
  }
];

function isMissingString(value) {
  return typeof value !== "string" || value.trim() === "";
}

function isValidPositiveNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

// Q1. HTML responses
app.get("/", (req, res) => {
  res
    .status(200)
    .send("<h1>Welcome to Neighbourhood Grocery Store</h1><p>Fresh groceries available daily.</p>");
});

app.get("/timings", (req, res) => {
  res
    .status(200)
    .send("<h1>Neighbourhood Grocery Store</h1><p>Opening Hours: Monday to Sunday, 7:00 AM - 10:00 PM</p>");
});

// Q2. JSON responses
app.get("/items", (req, res) => {
  res.status(200).json(groceryItems);
});

app.get("/items/low-stock", (req, res) => {
  const lowStockItems = groceryItems.filter((item) => item.stock < 10);
  res.status(200).json(lowStockItems);
});

app.get("/items/:id", (req, res) => {
  const itemId = Number(req.params.id);
  const item = groceryItems.find((entry) => entry.id === itemId);

  if (!item) {
    return res.status(404).json({ message: "Item not found" });
  }

  res.status(200).json(item);
});

// Q3. Add, update and delete items
app.post("/items", (req, res) => {
  const { id, name, category, unit, price, stock } = req.body ?? {};

  if (
    id === undefined ||
    id === null ||
    isMissingString(name) ||
    isMissingString(category) ||
    isMissingString(unit) ||
    price === undefined ||
    price === null ||
    stock === undefined ||
    stock === null
  ) {
    return res.status(400).json({ message: "All item fields are required" });
  }

  if (!isValidPositiveNumber(price)) {
    return res.status(400).json({ message: "Price must be a positive number" });
  }

  const existingItem = groceryItems.find((entry) => entry.id === id);
  if (existingItem) {
    return res.status(409).json({ message: "Item with this id already exists" });
  }

  const newItem = {
    id,
    name: name.trim(),
    category: category.trim(),
    unit: unit.trim(),
    price,
    stock
  };

  groceryItems.push(newItem);
  res.status(201).json({
    message: "Item added successfully",
    item: newItem
  });
});

app.put("/items/:id", (req, res) => {
  const itemId = Number(req.params.id);
  const item = groceryItems.find((entry) => entry.id === itemId);

  if (!item) {
    return res.status(404).json({ message: "Item not found" });
  }

  const { name, category, unit, price, stock } = req.body ?? {};

  if (price !== undefined && !isValidPositiveNumber(price)) {
    return res.status(400).json({ message: "Price must be a positive number" });
  }

  if (name !== undefined) {
    if (isMissingString(name)) {
      return res.status(400).json({ message: "Name must be a non-empty string" });
    }
    item.name = name.trim();
  }

  if (category !== undefined) {
    if (isMissingString(category)) {
      return res.status(400).json({ message: "Category must be a non-empty string" });
    }
    item.category = category.trim();
  }

  if (unit !== undefined) {
    if (isMissingString(unit)) {
      return res.status(400).json({ message: "Unit must be a non-empty string" });
    }
    item.unit = unit.trim();
  }

  if (price !== undefined) {
    item.price = price;
  }

  if (stock !== undefined) {
    item.stock = stock;
  }

  res.status(200).json({
    message: "Item updated successfully",
    item
  });
});

app.delete("/items/:id", (req, res) => {
  const itemId = Number(req.params.id);
  const itemIndex = groceryItems.findIndex((entry) => entry.id === itemId);

  if (itemIndex === -1) {
    return res.status(404).json({ message: "Item not found" });
  }

  const [deletedItem] = groceryItems.splice(itemIndex, 1);
  res.status(200).json({
    message: "Item deleted successfully",
    item: deletedItem
  });
});

// Q4. Error handling
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }

  res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
