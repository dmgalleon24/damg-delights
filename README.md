# DAM'G Delights

### A little more frosting, a little less spreadsheet.

DAM'G Delights is a bakery dashboard for keeping the sweet side of the business
organized. It brings the daily overview and custom cake orders together in one
friendly place, from the first flavor choice to pickup day.

## Take a look around

- **Dashboard:** A quick view of sales, orders, and shop activity. The initial
  dashboard uses sample data, so it is ready to explore right away.
- **Cake Builder:** Choose a cake or treat, flavor, filling, icing, add-ons, and
  dedication. The live illustration changes as you customize, and the order
  summary includes pricing and pickup details.
- **Shop tools:** Browse orders, products, customers, analytics, finances,
  invoices, discounts, chats, and email from the sidebar.

The cake preview is an illustration to help visualize a design; it is not a
photorealistic rendering of the finished cake.

## Get it running

There is no build step or package install. Open `index.html` in a modern browser,
or run a small local web server from the project folder:

```sh
python -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

## Save shop data online

The app works as a static demo without a database. To add Supabase sign-in and
cloud data storage, follow the [Supabase setup guide](./SUPABASE_SETUP.md).
Keep the Supabase `service_role` key out of browser code; the app only needs the
public anon/publishable key.

## A peek under the icing

- `index.html` - app shell and page structure
- `styles.css` - the warm bakery look and responsive layout
- `app.js` - dashboard views, cake builder, pricing, and interactions
- `database.js` - optional Supabase authentication and data access
- `supabase/schema.sql` - database table and row-level security setup
