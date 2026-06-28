Build a responsive e-commerce website for "The Blend'd," a fresh banana shake  
and juice brand. The brand is family-farm-grown by Nalu Greenfield Ventures based in Chongwe, Zambia, clean-label (no artificial  
sweeteners or preservatives), and uses biodegradable packaging. Target  
audience: health-conscious consumers, gym enthusiasts, and environmentally  
aware buyers, primarily Gen Z and young professionals.

BEGIN WITH THE FRONTEND ONLY. BACKEND LATER

TECH STACK  
\- Frontend: React (functional components, hooks)  
\- Styling: Tailwind CSS  
\- Routing: React Router  
\- State management: React Context or Zustand for cart state  
\- Backend: Node.js \+ Express REST API  
\- Database: PostgreSQL (or SQLite for local dev)  
\- Payments:local Zambian mobile money provider (MTN MoMo,  
and Airtel Money) but begin with WhatsApp checkout for now to whatsapp number \+260570260374  
\- Image handling: /public/images folder for now  
\- hosting via Vercel and Database on Supabase.

Choose a brand color matching the product images in @images folder

PAGES / ROUTES  
1\. Home (/)  
   \- Hero section: brand tagline, CTA button ("Shop Now")  
   \- "Why The Blend'd" section: 3 value props (clean-label, gym-friendly,  
     biodegradable packaging) with icon \+ short text each  
   \- Featured flavors carousel/grid (pull from product data, show 4-6)  
   \- "Our Story" teaser section (farm-to-cup narrative) linking to About page  
   \- Email signup / newsletter capture form  
Use image placeholders. I will provide you with more images later but you can use 2 that are in @images now.

2\. Shop (/shop)  
   \- Grid of all 7 flavors as product cards (image, name, short description,  
     price, "Add to Cart" button)  
   \- Filter/sort controls: by dietary tag (e.g. high-protein, low-sugar) and  
     by price  
   \- Each card links to its Product Detail page

3\. Product Detail (/shop/:productId)  
   \- Large product image, name, full description, ingredient list,  
     nutritional info table, price  
   \- Quantity selector \+ "Add to Cart"  
   \- Related/recommended products section (other flavors)

4\. Cart (/cart)  
   \- List of items with quantity adjusters and remove buttons  
   \- Order subtotal, estimated delivery fee, total  
   \- "Proceed to Checkout" button  
   \- Persist cart in localStorage so it survives a page refresh

5\. Checkout (/checkout)  
   \- Customer info form (name, phone, delivery address, email)  
   \- Delivery method selection (pickup vs. delivery, if applicable)  
   \- Payment step (Stripe test integration; structure payment logic in a  
     separate module so a mobile money provider can be added later)  
   \- Order confirmation page/route (/order-confirmation) showing order  
     summary and a confirmation number

6\. About (/about)  
   \- Farm-to-cup story, family background, sustainability commitments  
     (biodegradable packaging, farm waste reuse)  
   \- Optional team/family photos section (placeholder image slots)

7\. Contact (/contact)  
   \- Simple contact form (name, email, message) that posts to a backend  
     endpoint  
   \- Business location/hours, social media links (placeholder icons/links)

COMPONENTS TO BUILD (reusable)  
\- Navbar (logo, nav links, cart icon with item count badge, mobile hamburger  
  menu)  
\- Footer (nav links, social icons, newsletter signup, copyright)  
\- ProductCard  
\- QuantitySelector  
\- CartItem  
\- Button (primary/secondary variants, using the CSS variable tokens, not  
  hardcoded colors)  
\- Toast/notification component (e.g. "Added to cart" confirmation)  
\- LoadingSpinner  
\- Modal (for things like "quick view" product preview, optional)

BACKEND API ENDPOINTS  
\- GET /api/products — list all products  
\- GET /api/products/:id — single product detail  
\- POST /api/orders — create a new order  
\- GET /api/orders/:id — retrieve order by ID (for confirmation page)  
\- POST /api/contact — handle contact form submissions  
\- POST /api/newsletter — handle email signups

DATA MODEL (products table/seed data)  
Each product should include: id, name, slug, short\_description,  
full\_description, price, image\_url, ingredients (array), dietary\_tags  
(array, e.g. \["high-protein", "no-added-sugar"\]), in\_stock (boolean)

Seed the database with these 7 products:  
1\. Classic Banana — banana, milk, ice  
2\. Banana \+ Peanut Butter  
3\. Banana \+ Honey & Cinnamon  
4\. Banana \+ Oats  
5\. Banana \+ Cocoa  
6\. Banana \+ Avocado  
7\. Banana \+ Coffee

NON-FUNCTIONAL REQUIREMENTS  
\- Fully responsive (mobile-first; most Gen Z traffic will be mobile)  
\- Accessible: semantic HTML, proper alt text on images, keyboard-navigable  
  nav and forms, sufficient contrast handled later once colors are set  
\- Fast initial load: lazy-load images, code-split routes  
\- SEO basics: meta tags, descriptive page titles, Open Graph tags for  
  social sharing  
\- Clean component structure: /src/components, /src/pages, /src/context,  
  /src/api, /src/utils

DELIVERABLE  
A working local dev setup (README with setup/run instructions), seeded  
database, and a fully clickable flow from homepage → product → cart →  
checkout → order confirmation, with all color values isolated to a single  
theme file for later styling.  
Add support for allowing customers choose favors  
