# Homigo: pending kaam (A to Z)

UI (design) almost poora ban chuka hai. Neeche sab kuch hai jo abhi baaki hai, order mein.
Har page ke upar code mein bhi comment hai ki wahan kya functionality lagani hai (`UI only` / `TODO` search karo).

---

## 0. Sabse pehle: last changes check karo (test nahi hue)

Yeh aakhri changes ke baad page browser mein nahi khole gaye:

- [ ] `/notifications`: naya page
- [ ] `/city/pune`, `/city/mumbai`, `/city/xyz` (xyz pe 404 aana chahiye)
- [ ] `/compare`: naya page
- [ ] Navbar ka bell icon (desktop, login karke). (`npx tsc --noEmit` ab chal gaya, clean hai; sirf browser mein dekhna baaki)
- [ ] Saare buttons ab `CustomButton` hain: har page pe ek nazar daal lo ki look same hai
- [ ] Toast ka naya design: login pe galat password daal ke dekho
- [ ] Form errors ka naya style (laal border + "!" icon): signup khali submit karo
- [ ] Share image: `/opengraph-image` aur `/properties/1/opengraph-image` browser mein kholo
- [ ] Phone OTP page aur saare modals (gallery, share, delete confirm) ek baar click karke dekho

---

## 1. Git commit ✅ Complete

- [x] Kaam commit ho chuka hai (`stage` branch pe 5 commits). Aage bhi har step pe commit karte raho.

---

## 2. Database tables (Drizzle schema + migration)

- [x] `properties`: title, listingType (sale/rent), category, city, locality, address, pincode, bedrooms, bathrooms, area, floor, facing, furnishing, amenities, description, price, availableFrom, negotiable, status (active/rented/sold/draft/hidden), ownerId, views ✅ Complete
- [x] `property_images`: propertyId, url, order (pehli photo = cover) ✅ Complete
- [x] `favorites`: userId, propertyId (saved homes) ✅ Complete (`(user_id, property_id)` unique index + `property_id` index, migration `0003`)
- [x] `enquiries`: propertyId, userId, name, phone, message, isRead ✅ Complete (`is_read` default false, `user_id` + `property_id` indexes, migration `0003`)
- [x] `notifications`: userId, kind, title, href, isRead ✅ Complete (`(user_id, created_at)` index, migration `0003`)
- [x] Teeno `db/schemas/index.ts` se export ✅ Complete
- [ ] `reports`: propertyId, reportedBy, reason, status
- [ ] `users` mein `verified` column (owner verified badge ke liye)
- [x] Image upload service choose karo (Cloudinary / UploadThing / S3). DB mein sirf URL jaayega. ✅ Complete (Cloudinary, signed upload)

---

## 3. Auth (bacha hua)

- [ ] **Country code dropdown** (signup, profile, OTP): abhi sirf UI hai. Form mein register karo aur `createAccountAction` mein hardcoded `+91` hatao.
- [ ] **Reset password** (`/reset-password`): URL se `token` lo aur `auth.api.resetPassword` call karo
- [ ] **Email verification** (`/verify-email`): Better Auth mein `requireEmailVerification` + email bhejne ki service (jaise Resend). Signup ke baad `/verify-email` pe bhejo. 🟡 Partial: `requireEmailVerification` + emailOTP plugin + OTP modal (signup/login) ho gaya; OTP abhi sirf console mein print hota hai, Resend baaki hai. `/verify-email` page abhi UI only.
- [ ] **Phone OTP** (`/login/phone`): Better Auth `phoneNumber` plugin + SMS provider (jaise Twilio / MSG91)
- [ ] **Profile**: details update, change password, delete account (confirm modal UI ready hai)
- [ ] **Google login** (optional): Better Auth `socialProviders` config
- [ ] Login pe rate limiting enable karo

---

## 4. Route protection

- [x] `app/owner/layout.tsx`: sirf `owner` role (TODO likha hai) ✅ Complete (`app/(protectedPages)/owner/layout.tsx`)
- [x] `app/admin/layout.tsx`: sirf `admin` role ✅ Complete (non-admin → `/`)
- [x] Login zaroori: `/saved`, `/profile`, `/enquiries`, `/notifications`, `/post-properties`, `/compare` ✅ Complete (sab `(protectedPages)` group mein)
  - [x] Logged-out user ab `/login` pe redirect hota hai ✅ Complete
  - [x] `/post-properties` owner-only (non-owner → `/profile#become-owner`) ✅ Complete
- [ ] **Har Server Action ke andar bhi check lagao** (role + ownership). Layout sirf page bachata hai, action ko nahi. 🟡 Partial: `createPropertyAction`, `sendOwnerOtpAction`, `verifyOwnerOtpAction`, `becomeOwnerAction` ✅. Aage ke naye actions (update/delete property, favorites, enquiry, admin) mein bhi lagana hai.
  - [x] `getUploadSignature` mein owner-only check + form mein `success` check ✅ Complete
  - [ ] `becomeOwnerAction` bina OTP ke owner bana deta hai, to OTP flow bekaar hai. Ek flow choose karo.
  - [ ] (Optional) `lib/session.ts` mein `requireUser()` / `requireRole()` helper, taaki har action mein same 3 lines na likhni padein

---

## 5. Pages ki functionality

### Home (`/`)
- [ ] Search card form → `action="/properties"` + field names (q, budget, type)
- [x] Category bar buttons → `/properties?category=...` ✅ Complete (ab Links hain; `/properties` pe `category` param padhna abhi baaki hai, woh Search wale point mein hai)
- [x] Featured listings → DB se ✅ Complete (`getProperties()` + cover photo `leftJoin` se)
  - [ ] `featured-listings.tsx` mein `getProperties({ limit: 6 })` karo (abhi default 12 aa rahi hain)

### Shared (card + helpers) ✅ bana
- [x] `lib/services/propertyService.ts`: `getProperties(filters)` (conditions array pattern) + `getPropertiesById(id)` (owner join + saari images) ✅
- [x] `lib/helper/formatPrice.ts` (₹ Cr / L / commas) ✅
- [x] `lib/helper/getPropertyDisplay.ts` (tag, price, per, art, bg, ink, verified) ✅
- [x] `PropertyCover` (`components/property/propertyImage.tsx`): photo, nahi to illustration fallback ✅
- [x] `next.config.ts` mein Cloudinary `remotePatterns` ✅
- [x] `PropertyCard` DB type (`PropertyListItem`) pe chal raha hai ✅
  - [x] Card ab `tag`, `price`, `per` bhi `getPropertyDisplay` se leta hai ✅ Complete
- Decisions: URL sirf `id` se (slug nahi), pagination backend (DB) pe, EMI numbers `lib/constants.ts` mein (admin setting nahi)

### Search (`/properties`)
- [ ] URL params padho → DB query 🟡 Partial: `type` (rent/sale) aur `q` (city/locality, `ilike`) lag gaye ✅; baaki `category` (`inArray`), `beds`, `budget`, `sort` baaki
  - [ ] Abhi `getProperties({ limit: 6 })` hai, search page pe 12 rakho
  - [x] `categories` ab `lib/constants.ts` mein ✅ Complete
- [ ] Pagination (`limit` + `offset` + `count()`) + sort kaam karein

### Property detail (`/properties/[id]`)
- [x] `getListing` ko DB query se badlo ✅ Complete (`getPropertiesById`: title, price, facts, description, amenities, badge, owner naam, cover photo)
- [x] EMI: sirf sale pe, numbers `EMI_DEFAULTS` (`lib/constants.ts`) se ✅
- [x] URL id ka uuid check ✅ Complete (`getPropertiesById` galat id pe `null` deta hai, page `notFound()` karta hai)
- [ ] Gallery ke "Living room / Kitchen / Bedroom" boxes mein `images[1]`, `[2]`, `[3]` ke saath `PropertyCover`
- [x] `PhotoGallery moreCount` mein `Math.max(0, images.length - 4)` ✅ Complete
- [x] `amenityIcons` (aur `amenityOptions`, `countryCodes`) ab `lib/constants.ts` mein ✅ Complete
- [ ] `opengraph-image.tsx` abhi bhi dummy `listings` se hai → `getPropertiesById`
- [ ] (Optional) `generateMetadata` + page dono `getPropertiesById` call karte hain → React `cache()` se ek query
- [ ] Save (favorites), Share (`navigator.share` / copy link), Enquiry form (react-hook-form + zod + action)
- [ ] Map (Google Maps / Leaflet)
- [ ] Views count badhao

### Owner
- [ ] Post property + Edit property (`PropertyForm`): react-hook-form + zod + create/update action, photo upload 🟡 Partial: Post property (form + zod + `createPropertyAction` + Cloudinary upload) ho gaya; Edit/update action baaki hai
- [ ] Edit page pe check karo ki property isi owner ki hai
- [ ] Dashboard: Publish / Mark sold / Mark rented / Delete actions 🟡 Partial: listings + enquiry count DB se aa rahe hain (`getOwnerProperties`); actions baaki
- [ ] Enquiries: owner ki properties ki enquiries, "Mark as read", property filter

### User
- [ ] Saved homes 🟡 Partial: list DB se aa rahi hai (`getSavedProperties`); save/unsave action (wishlist button) baaki
- [ ] My enquiries (user ki bheji hui)
- [ ] Compare: ids URL se (`?ids=1,3,6`), remove button
- [ ] Notifications: events pe banao (nayi enquiry, price drop...), mark read, navbar bell ka dot sirf unread hone pe dikhe
- [ ] City pages 🟡 Partial: listings DB se (`getProperties({ city })`); localities abhi dummy `cityDetails` se

### Admin
- [ ] Owner verify / reject, listing hide / delete, user ban, filters + search
- [ ] Reports list DB se

### Baaki
- [ ] Contact form → action (DB mein save ya email)
- [ ] About, Contact, Privacy, Terms ka text 🟡 Partial: `[PLACEHOLDER]` ki jagah dummy text daal diya (support@homigo.in, +91 98765 43210, Baner address, story). Live se pehle asli details daalo
- [ ] Privacy aur Terms ka final text kisi lawyer se review karwao

---

## 6. Design mein jo chhota bacha hai

- [x] Empty states: owner dashboard (koi listing nahi), owner enquiries, my enquiries, notifications, admin queues ✅ Complete (`components/ui/empty-state.tsx`; saved aur compare pe bhi laga)
- [ ] Dark mode: baad mein
- [x] `components/ui/customButton.tsx` khali component hai. Ya to banao, ya delete karo. ✅ Complete (ban gaya, saare 61 buttons ab isi se bane hain)

---

## 7. Cleanup

- [ ] `lib/dummy-data.ts`: DB lagne ke baad hatao
- [x] `lib/services/authService.ts`: unused imports (`CreateAccountTypes`, `hash`, `or`) aur comment kiya hua `createUsers` ✅ Complete
- [x] `components/type/formTypes.ts`: `CreateAccountTypes` ab use nahi hota ✅ Complete
- [x] Khali `db/schemas/saved-schema.ts` delete ✅ Complete (`favorites-schema.ts` uski jagah hai)
- [x] `lib/services/propertyService.ts`: `aborted` import hat gaya ✅ Complete
- [ ] `lib/services/propertyService.ts`: comment kiya hua `getSingleCityData` hatao
- [ ] `components/type/propertyTypes.ts`: haath se likha `PropertyFormValues` duplicate hai; `Partial<PropertyFormInput>` use karo
- [ ] Note: `loading.tsx` ki wajah se `notFound()` wale pages 404 ki jagah 200 status dete hain, lekin page 404 wala hi dikhta hai (Next.js streaming ka normal behaviour)

---

## 8. Deployment se pehle

- [ ] `npm run build` bina error ke chale (`npx tsc --noEmit` abhi clean hai)
- [ ] Neon mein production database alag + uspe migrations
- [ ] Env: `DATABASE_URL`, naya `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL` = live domain, `NEXT_PUBLIC_SITE_URL` = live domain (share images ke liye), image storage keys, email/SMS keys
- [ ] Vercel pe deploy, phir live site pe poora flow test: signup → login → post property → search → save → enquiry → logout

---

## 9. Baad mein (mobile app)

- [ ] `app/api/v1/...` routes jo `lib/services` ke functions reuse karein
- [ ] Mobile ke liye Bearer token auth (Better Auth Expo plugin)
