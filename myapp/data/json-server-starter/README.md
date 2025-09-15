
# JSON Server Starter (Users, Businesses, Categories)

This is a ready-to-run JSON Server that models:
- **users** (supports suspended users and top users)
- **businesses** (supports editors' choice, just listed, and recommended)
- **categories** (retrieve businesses by category `id` or `slug`)

## Quick Start

```bash
# 1) Install deps
npm i

# 2) Run the server
npm run start
# Serves at: http://localhost:4000
```

## Useful Endpoints

### Users
- All users: `/users`
- Suspended users: `/suspendedUsers` or `/users?suspended=true`
- Top users: `/topUsers` or `/users?isTop=true&_sort=score&_order=desc`

### Businesses
- All businesses: `/businesses`
- Editors' Choice: `/businesses/editors_choice`
- Just Listed: `/businesses/just_listed`
- Recommended: `/businesses/recommended`

### Categories & Category-based Queries
- All categories: `/categories`
- Businesses by category **id**: `/categories/:id/businesses`
  - Example: `/categories/1/businesses`
- Businesses by category **slug**: `/categories/:slug/businesses`
  - Example: `/categories/restaurants/businesses`

### Expanding & Embedding (json-server sugar)
- Expand a `business` with its `category` inline:
  - `/businesses?_expand=category`  ← requires `categoryId` in each business
- Embed businesses inside a category:
  - `/categories/1?_embed=businesses`

### Common Query Params
- Pagination: `?_page=1&_limit=10`
- Sorting: `?_sort=createdAt&_order=desc`
- Full-text search: `?q=searchTerm`

## Notes
- Flags like `editorsChoice`, `isJustListed`, and `recommended` are boolean on each business.
- We also store `categorySlug` to make SEO-ish routes easy (e.g., `/categories/health/businesses`).
- Each business has `createdAt` and `rating` so you can sort newness and quality.
