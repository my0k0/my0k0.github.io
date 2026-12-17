---
title: Keeping data-heavy admin tables fast in React
date: 2026-12-10
description: The techniques I rely on when an inventory dashboard has thousands of rows and needs to feel instant.
tags: react, performance, typescript
---

Admin dashboards love big tables. Inventory, purchase orders, supplier catalogues: they all start small
and then, one day, a page has 5,000 rows and typing in the search box lags.

Here's the checklist I go through when a table starts to feel slow.

## 1. Don't load everything: paginate on the server

The fastest row is the one you never send. If users only ever look at one page at a time, let the API do
the filtering, sorting and paging:

```ts
const { data } = useQuery({
  queryKey: ["stock", page, search, sort],
  queryFn: () => api.get("/stock", { params: { page, pageSize: 50, search, sort } }),
  placeholderData: (prev) => prev, // keep old rows visible while the next page loads
});
```

## 2. Virtualize long lists

When you really do need a long scrollable list, render only what's on screen. Libraries like
`@tanstack/react-virtual` keep the DOM to a few dozen rows no matter how big the data is.

| Rows rendered | Without virtualization | With virtualization |
| ------------- | ---------------------- | ------------------- |
| 100           | 100                    | ~30                 |
| 10,000        | 10,000                 | ~30                 |

## 3. Stop unnecessary re-renders

- Wrap row components in `React.memo`.
- Keep callbacks stable with `useCallback` so memoized rows don't re-render.
- With a global store like Zustand, **select only the slice you need**:

```ts
// Re-renders only when this item's quantity changes
const qty = useStockStore((s) => s.items[id].quantity);
```

## 4. Split the bundle

Heavy pages (charts, export tools, editors) don't need to be in the first download. `React.lazy` with
route-based code splitting keeps the first load small.

## Wrapping up

None of these are new ideas, but together they turn a sluggish dashboard into one that feels instant.
Start with server-side pagination, measure with the React Profiler, and only reach for the rest when the numbers say so.
