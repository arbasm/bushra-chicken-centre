const JsonDb = require('./utils/jsonDb');
const bcrypt = require('bcryptjs');
const Product = new JsonDb('products');
const Admin = new JsonDb('admins');

const seedProducts = [
    // ... existing products ...
];

async function seed() {
    console.log('Seeding local JSON database...');

    // Seed Products
    await Product.deleteMany({});
    await Product.insertMany([
        {
            name: "Premium Whole Chicken",
            price: 320,
            description: "Freshly cleaned whole chicken, farm raised and halal certified.",
            image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&q=80&w=1000",
            unit: "kg",
            category: "Fresh Chicken",
            isAvailable: true
        },
        {
            name: "Chicken Breast Boneless",
            price: 450,
            description: "Tender and lean boneless breast pieces, perfect for grilling.",
            image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&q=80&w=1000",
            unit: "kg",
            category: "Fresh Chicken",
            isAvailable: true
        },
        {
            name: "Chicken Drumsticks",
            price: 380,
            description: "Juicy chicken drumsticks, cleaned and ready to cook.",
            image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&q=80&w=1000",
            unit: "kg",
            category: "Fresh Chicken",
            isAvailable: true
        },
        {
            name: "Fresh Farm Eggs (12pk)",
            price: 90,
            description: "Large, farm-fresh white eggs.",
            image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&q=80&w=1000",
            unit: "piece",
            category: "Eggs",
            isAvailable: true
        }
    ]);

    // Seed Admin
    await Admin.deleteMany({});
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await Admin.save({
        username: 'admin',
        password: hashedPassword
    });

    console.log('Database seeded successfully (Products + Admin)!');
}

seed();
