# FutureBlink Shopify Announcement App

## Overview

This project is a **Shopify Embedded Application** built as part of the FutureBlink Shopify Developer Assignment using the **MERN stack (MongoDB, Express.js, React, and Node.js)** together with the **Shopify App Framework**.

The objective was to build a complete end-to-end system where announcement data flows through the following pipeline:

```
Shopify Admin
      │
      ▼
React Dashboard
      │
      ▼
Node.js Backend
      │
      ├────────► MongoDB Atlas (Audit History)
      │
      ▼
Shopify Admin GraphQL API
      │
      ▼
Shop Metafield
      │
      ▼
Theme App Extension (App Embed)
      │
      ▼
Live Storefront
```

The application enables merchants to manage a storefront announcement directly from the Shopify Admin panel.

Whenever an announcement is updated:

* it is stored permanently in MongoDB,
* synchronized to Shopify using the Admin GraphQL API,
* and automatically displayed on the storefront using a Theme App Extension.

---

# Problem Statement

Merchants frequently need to display temporary announcements such as:

* Summer Sale – 50% OFF
* Free Shipping Above ₹999
* Store Closed on Sunday
* New Collection Available

Normally this requires editing theme code.

This application removes that requirement by allowing announcements to be updated from a simple Shopify Admin dashboard.

---

# Features

* Embedded Shopify Admin Application
* React-based Announcement Dashboard
* Save announcements to MongoDB Atlas
* Complete audit history with timestamps
* Shopify Admin GraphQL API integration
* Shop Metafields synchronization
* Theme App Extension (App Embed)
* Dynamic storefront banner
* No ScriptTags (uses Shopify recommended approach)
* Fully deployed and working on Render

---

# Tech Stack

## Frontend

* React
* Shopify Polaris Web Components
* React Router

## Backend

* Node.js
* Express (Shopify App Backend)

## Database

* MongoDB Atlas
* Mongoose

## Shopify

* Shopify App Bridge
* Shopify Admin GraphQL API
* Shop Metafields
* Theme App Extension
* Liquid

## Deployment

* Render

---

# How the Application Works

## Step 1 – Merchant Opens the Embedded App

The application appears inside the Shopify Admin.

The merchant sees:

* Announcement text input
* Save button

Example:

```
Summer Sale 50% OFF
```

---

## Step 2 – Save to MongoDB

When Save is clicked:

The backend first stores the announcement inside MongoDB.

Example document:

```json
{
  "text": "Summer Sale 50% OFF",
  "createdAt": "2026-06-28T09:45:00Z"
}
```

A new document is created for every announcement instead of overwriting the previous one.

This maintains a complete audit history.

---

## Step 3 – Synchronize with Shopify

After MongoDB storage succeeds, the backend immediately updates Shopify using the Admin GraphQL API.

The application executes the `metafieldsSet` mutation to update a Shop Metafield.

Namespace

```
my_app
```

Key

```
announcement
```

Result

```
my_app.announcement
=
Summer Sale 50% OFF
```

This metafield becomes the bridge between the backend and the storefront.

---

## Step 4 – Display on the Storefront

The project includes a Theme App Extension configured as an **App Embed Block**.

The Liquid code retrieves the latest announcement directly from the Shop Metafield.

```liquid
{{ shop.metafields.my_app.announcement }}
```

Once enabled inside the theme editor, the announcement automatically appears across the storefront.

No theme files need to be modified.

---

# Application Flow

```
Merchant
    │
    ▼
Shopify Admin
    │
    ▼
React Dashboard
    │
    ▼
Node.js Backend
    │
    ├────────────► MongoDB Atlas
    │                 │
    │                 ▼
    │          Audit History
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
```

---

# Why MongoDB?

MongoDB stores every announcement that has ever been created.

Although Shopify only requires the latest announcement inside the metafield, MongoDB provides:

* Complete audit history
* Historical tracking
* Future rollback capability
* Persistent storage independent of Shopify

---

# Why Shop Metafields?

Instead of fetching announcements directly from MongoDB on every page load, Shopify Metafields were used because they:

* Follow Shopify best practices
* Are available directly in Liquid
* Require no additional API requests
* Improve storefront performance
* Integrate naturally with Theme App Extensions

---

# Project Structure

```
app/
│
├── components/
│   └── AnnouncementForm.tsx
│
├── routes/
│   └── app._index.tsx
│
├── lib/
│   └── mongodb.server.ts
│
├── models/
│   └── Announcement.ts
│
└── shopify.server.ts

extensions/
└── announcement-banner/
    ├── blocks/
    ├── assets/
    ├── locales/
    └── snippets/
```

---

# Running the Project

## 1. Clone the repository

```bash
git clone <repository-url>
cd future-blink
```

## 2. Install dependencies

```bash
npm install
```

## 3. Configure Environment Variables

Create a `.env` file containing:

```env
SHOPIFY_API_KEY=API_KEY
SHOPIFY_API_SECRET=API_SECRET
SHOPIFY_APP_URL=APP_URL
SCOPES=write_products,write_metaobjects,write_metaobject_definitions
MONGODB_URI=MONGODB_CONNECTION_STRING
```

> **Note:** Sensitive credentials are intentionally not committed to this repository.

## 4. Start the application

```bash
shopify app dev
```

The Shopify CLI will:

* Start the development server
* Create a secure development tunnel
* Install the app into the development store
* Launch the embedded application

---

# Deployment

The application has been deployed on **Render**.

As this is a Shopify Embedded App, it requires authentication through a Shopify store before it can be accessed.

---

# Assignment Requirements Covered

* ✅ Shopify Partner Account
* ✅ Development Store
* ✅ Embedded Shopify App
* ✅ React Admin Dashboard
* ✅ Node.js Backend
* ✅ MongoDB Atlas Integration
* ✅ Audit History
* ✅ Shopify Admin GraphQL API
* ✅ Shop Metafields
* ✅ Theme App Extension
* ✅ App Embed Block
* ✅ Liquid Rendering
* ✅ MERN Stack
* ✅ Public GitHub Repository
* ✅ Render Deployment
* ✅ Video Demonstration

---

# Author

**Pulkit Saxena**

Thank you for reviewing my submission. I appreciate your time and look forward to your feedback.
