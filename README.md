FutureBlink Shopify Announcement App
Overview

This project is a Shopify embedded application built as part of a Shopify developer assignment using the MERN stack (MongoDB, Express.js, React, and Node.js).

The objective was to build a complete end-to-end system where data flows from:

Shopify Admin → MongoDB → Shopify Admin API → Storefront

The application allows a merchant to update an announcement from the Shopify Admin dashboard. Every announcement is stored in MongoDB for audit purposes, synchronized to Shopify as a Shop Metafield using the Shopify Admin GraphQL API, and then displayed on every storefront page using a Theme App Extension (App Embed).

Problem Statement

Merchants often need to display announcements such as:

Summer Sale 50% OFF
Free Shipping on Orders Above ₹999
Store Closed on Sunday

Instead of modifying the Shopify theme every time, this application provides a simple admin dashboard where the merchant can update the announcement in one place, and the storefront updates automatically.

Tech Stack
Frontend
React
Shopify Polaris Web Components
Backend
Node.js
Express (Shopify App Backend)
Database
MongoDB Atlas
Shopify
Shopify Admin GraphQL API
Shop Metafields
Theme App Extension (App Embed)
Liquid
How the Application Works
Step 1 — Merchant opens the Shopify App

The application is embedded inside the Shopify Admin.

The merchant is presented with a simple dashboard containing:

Announcement text input
Save button

Example:

Summer Sale 50% OFF
Step 2 — Save to MongoDB

When the merchant clicks Save, the request reaches the backend.

The backend first stores the announcement inside MongoDB.

Example document:

{
    "text": "Summer Sale 50% OFF",
    "createdAt": "2026-06-28T09:45:00Z"
}

Instead of updating the previous record, a new document is created every time.

This creates an audit history, allowing every previous announcement to be retained.

Step 3 — Sync with Shopify

After successfully saving the announcement in MongoDB, the backend immediately calls the Shopify Admin GraphQL API.

Using the metafieldsSet mutation, the latest announcement is stored as a Shop Metafield.

Namespace:

my_app

Key:

announcement

So Shopify stores something similar to:

my_app.announcement
=
Summer Sale 50% OFF

This metafield acts as the bridge between the backend and the storefront.

Step 4 — Display on Storefront

The project also includes a Theme App Extension.

The extension is configured as an App Embed Block, allowing it to be enabled once and displayed across the storefront.

Inside the Liquid file, the announcement is retrieved using:

{{ shop.metafields.my_app.announcement }}

Whenever the merchant updates the announcement, the storefront automatically reflects the latest value stored in the Shop Metafield.

No theme code needs to be modified.

Application Flow
Merchant
    │
    ▼
Shopify Admin Dashboard
    │
    ▼
React Form
    │
    ▼
Node.js Backend
    │
    ├────────────► MongoDB
    │               │
    │               ▼
    │        Audit History
    │
    ▼
Shopify Admin GraphQL API
    │
    ▼
Shop Metafield
(my_app.announcement)
    │
    ▼
Theme App Extension
(App Embed)
    │
    ▼
Storefront Banner
Features
Embedded Shopify Admin application
React-based announcement dashboard
Save announcements to MongoDB
Timestamp-based audit history
Sync latest announcement to Shopify
Uses Shopify Admin GraphQL API
Uses Shop Metafields
Theme App Extension (App Embed)
Dynamic storefront banner
No ScriptTags used
Why MongoDB?

MongoDB is used to maintain an audit history.

Even though Shopify only stores the latest announcement in the metafield, MongoDB keeps every announcement that has ever been created.

This makes it possible to:

Track previous announcements
Restore older announcements if needed
Maintain historical records
Why Shop Metafields?

Instead of reading data directly from MongoDB on the storefront, Shopify Metafields are used because:

They are the recommended Shopify approach.
They are available directly inside Liquid.
No additional API calls are required from the storefront.
The Theme App Extension remains lightweight and fast.
Project Structure
app/
│
├── components/
│      AnnouncementForm.tsx
│
├── routes/
│      app._index.tsx
│
├── lib/
│      mongodb.server.ts
│
└── models/
       Announcement.ts

extensions/
└── announcement-banner/
       blocks/
       assets/
       snippets/
Running the Project

Install dependencies

npm install

Create a .env file

MONGODB_URI=<your_mongodb_connection_string>

Run the application

shopify app dev

The Shopify CLI starts the application, connects it to the development store, and opens the embedded app preview.

Assignment Requirements Covered

✅ Shopify Partner Account

✅ Development Store

✅ Embedded Shopify Admin App

✅ React Dashboard

✅ MongoDB Storage

✅ Audit History

✅ Shopify Admin GraphQL API

✅ Shop Metafields

✅ Theme App Extension

✅ App Embed Block

✅ Liquid Metafield Rendering

✅ MERN Stack

✅ Public GitHub Repository

Author

Pulkit Saxena