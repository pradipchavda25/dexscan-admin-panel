# DEXScan Admin Panel - Tailwind Template Adaptation Guide

## Context

We have a paid Tailwind admin panel template that we want to adapt for DEXScan monetization tracking.

**IMPORTANT RULES:**
1. ✅ KEEP all existing UI components, colors, layouts from the template
2. ✅ REUSE template components (tables, cards, modals, forms, etc.)
3. ✅ REMOVE only unnecessary template features we don't need
4. ❌ DO NOT redesign or change the template's styling
5. ❌ DO NOT modify colors, spacing, or component design
6. ✅ FOCUS on adapting content and data structure only

---

## What This Admin Panel Does

**Purpose:** Internal tracking dashboard for DEXScan monetization services.

**Key Point:** This is a READ-ONLY tracking panel. All data comes from marketplace purchases automatically. We don't manually add data - we only view, monitor, and manage status.

### Three Services We Track:

1. **Token Boosts** ($50-$1,500)
   - Featured positions (1-10) in DEXScan rankings
   - Duration: 24h, 7d, 30d
   - Track: position, start/end dates, time remaining, status

2. **Trending Bar Ads** ($75-$1,200)
   - Ad slots in trending bar (3 per network)
   - Networks: Ethereum, Base, Arbitrum
   - Track: slot, network, impressions, clicks, CTR

3. **Enhanced Token Info** ($99 one-time)
   - Verified badge + complete token profile
   - Workflow: Pending → In Review → Completed → Live
   - Track: status, processing time, contact info

**See:** `DEXSCAN_MONETIZATION_MODEL.md` for full details

---

## Required Pages (Adapt Template Pages)

### 1. Login Page
**Use:** Template's login page as-is

**Changes needed:**
- Title: "DEXScan Monetization Dashboard"
- Subtitle: "Internal Admin Panel"
- Keep template's styling completely

---

### 2. Dashboard (Main Overview)

**Use:** Template's dashboard page with stat cards

**Adapt to show:**

**4 Stat Cards (use template's card component):**
1. Active Token Boosts (number + trend)
2. Active Trending Ads (number + trend)
3. Enhanced Info Total (number + this month count)
4. Monthly Revenue (amount + growth %)

**Expiring Soon Section (use template's table component):**
- Show items expiring in next 7 days
- Columns: Service Type | Token | Plan Details | Expires In | Urgency | Contact | Action
- **CRITICAL:** Each row must clearly show if it's Boost/Ad/Enhanced with badge

**Recent Activity Feed (use template's list/timeline component):**
- Last 15 purchases from marketplace
- Format: "[Service Icon] Token Name purchased Service Type - 2 hours ago - $600"
- Service icons: Rocket (Boost), Megaphone (Ad), Star (Enhanced)

---

### 3. Token Boosts Page

**Use:** Template's table page with filters

**Table Columns:**
1. Token (logo + name + symbol)
2. Boost Type (badge: Featured/Top Trending/Promoted)
3. Position (number 1-10 in circle)
4. Duration (start date → end date)
5. Time Remaining (progress bar + countdown "2d 14h 30m")
6. Status (badge: Active/Scheduled/Expired)
7. Payment (amount + method icon)
8. Actions (dropdown: View Details, Analytics, Copy Info)

**Filters (use template's filter pills):**
- Search by token name/address
- Status: All | Active | Scheduled | Expired
- Duration: All | 24h | 7d | 30d
- Position: All | 1-3 | 4-7 | 8-10
- Sort dropdown

**View Details Modal (use template's modal component):**
- **Tab 1:** Overview (token info, boost details, payment)
- **Tab 2:** Timeline (visual timeline of purchase → activated → expires)
- **Tab 3:** Notes (internal notes, editable)

---

### 4. Trending Ads Page

**Use:** Same table structure as Boosts page

**Additional Columns:**
- Network (chain logo + name)
- Ad Slot (number 1-3)
- Performance (impressions, clicks, CTR %)
- Preview (button to see ad preview)

**Filters:**
- Same as Boosts + Network filter (Ethereum/Base/Arbitrum)

**Ad Preview Modal (use template's modal):**
- Shows how ad appears in trending bar
- Token logo + name + price display

---

### 5. Enhanced Token Info Page

**Use:** Template's table with status workflow

**Status Workflow Visual (at top, use template's stepper component if available):**
```
Pending → In Review → Completed → Live
```
- Click each step to filter table by that status

**Table Columns:**
1. Token (logo + name + network badge)
2. Service Type (always "Enhanced Info" badge)
3. Contact (email with icon)
4. Purchase Date (date + "X days ago")
5. Current Status (workflow badge)
6. Processing Time (hours since purchase)
7. Features (checkmarks: ✓ Logo, ✓ Description, ✓ Socials, ✓ Badge)
8. Payment ($99 + method + status)
9. Actions (View Details, Update Status)

**View Details Modal (use template's large modal with tabs):**
- **Tab 1:** Token Details (logo preview, name, address, network)
- **Tab 2:** Social Links (Twitter, Telegram, Discord, Website, Docs)
- **Tab 3:** Description (short + long description, tags)
- **Tab 4:** Market Cap Settings (locked wallets list)
- **Tab 5:** Status & Timeline (status dropdown, processing notes, email log)
- **Tab 6:** Payment (payment details, tx hash, refund option)

**Bottom Actions:**
- Close, Save Changes, Mark as Live (if applicable)

---

### 6. Analytics Page

**Use:** Template's analytics/charts page

**Top Revenue Cards (4 cards):**
1. Total Revenue (All Time)
2. This Month (with vs last month %)
3. This Week (with vs last week %)
4. Average Order Value

**Charts (use template's chart components):**

1. **Revenue Trend Chart (Line/Area):**
   - Time range selector: 30d | 60d | 90d | All Time
   - Series: Total, Boosts, Ads, Enhanced (toggleable)
   - Export button (PNG/CSV)

2. **Service Breakdown (Donut Chart):**
   - Segments: Boosts %, Ads %, Enhanced %
   - Center shows total revenue

3. **Network Distribution (Bar Chart):**
   - Revenue by network (Ethereum, Base, Arbitrum)

**Tables (use template's table component):**
- Top Performing Tokens (top 10 by spend)
- Recent Transactions (last 20 purchases)

**Export Section (use template's form components):**
- Date range picker
- Service type checkboxes
- Format selector: CSV | Excel | PDF
- Generate Report button

---

### 7. Settings Page

**Use:** Template's settings page with tabs

**Tab 1: Admin Account**
- Profile (avatar, name, email - editable)
- Change password (expandable section)
- Session timeout selector

**Tab 2: Service Pricing**
- Pricing tables (editable):
  - Boost pricing by duration × position
  - Ad pricing by duration × network
  - Enhanced info base price ($99)
- Service limits (inputs):
  - Max concurrent boosts per token
  - Max ad slots per network

**Tab 3: Notifications**
- Toggle switches:
  - New purchase notification
  - Expiration warnings (7d, 3d, 1d)
  - Daily summary
  - Weekly analytics

**Tab 4: Data & Export**
- Export all data (JSON)
- Import data (file upload)
- Danger zone: Clear old records

---

## Data Structure (JavaScript Objects)

### Boost Object
```javascript
/**
 * @typedef {Object} Boost
 * @property {string} id - Unique boost ID
 * @property {string} tokenAddress - Token contract address
 * @property {string} tokenName - Token name
 * @property {string} tokenSymbol - Token symbol
 * @property {string} tokenLogo - URL to token logo
 * @property {('ethereum'|'base'|'arbitrum')} network - Blockchain network
 * @property {('featured'|'top-trending'|'promoted')} boostType - Type of boost
 * @property {number} position - Position 1-10
 * @property {string} startDate - ISO date string
 * @property {string} endDate - ISO date string
 * @property {('active'|'expired'|'scheduled')} status - Boost status
 * @property {number} paymentAmount - Payment amount in USD
 * @property {('crypto'|'card')} paymentMethod - Payment method
 * @property {string} [paymentTxHash] - Transaction hash (optional)
 * @property {string} [notes] - Internal notes (optional)
 * @property {string} createdAt - ISO date string
 * @property {string} updatedAt - ISO date string
 */

// Example boost object:
const exampleBoost = {
  id: 'boost_123',
  tokenAddress: '0x1234...',
  tokenName: 'Example Token',
  tokenSymbol: 'EXT',
  tokenLogo: 'https://example.com/logo.png',
  network: 'ethereum',
  boostType: 'top-trending',
  position: 1,
  startDate: '2025-01-20T00:00:00Z',
  endDate: '2025-01-27T00:00:00Z',
  status: 'active',
  paymentAmount: 600,
  paymentMethod: 'crypto',
  paymentTxHash: '0xtxhash...',
  notes: 'VIP customer',
  createdAt: '2025-01-15T10:00:00Z',
  updatedAt: '2025-01-15T10:00:00Z'
}
```

### Trending Ad Object
```javascript
/**
 * @typedef {Object} TrendingAd
 * @property {string} id - Unique ad ID
 * @property {string} tokenAddress - Token contract address
 * @property {string} tokenName - Token name
 * @property {string} tokenSymbol - Token symbol
 * @property {string} tokenLogo - URL to token logo
 * @property {('ethereum'|'base'|'arbitrum')} network - Blockchain network
 * @property {number} adSlot - Ad slot number (1, 2, or 3)
 * @property {string} startDate - ISO date string
 * @property {string} endDate - ISO date string
 * @property {('active'|'expired'|'scheduled')} status - Ad status
 * @property {number} [impressions] - View count (optional)
 * @property {number} [clicks] - Click count (optional)
 * @property {number} paymentAmount - Payment amount in USD
 * @property {('crypto'|'card')} paymentMethod - Payment method
 * @property {string} [adCreativeUrl] - Banner image URL (optional)
 * @property {string} [targetUrl] - Click destination URL (optional)
 * @property {string} createdAt - ISO date string
 * @property {string} updatedAt - ISO date string
 */

// Example ad object:
const exampleAd = {
  id: 'ad_456',
  tokenAddress: '0x5678...',
  tokenName: 'Ad Token',
  tokenSymbol: 'ADT',
  tokenLogo: 'https://example.com/ad-logo.png',
  network: 'base',
  adSlot: 1,
  startDate: '2025-01-20T00:00:00Z',
  endDate: '2025-01-27T00:00:00Z',
  status: 'active',
  impressions: 15420,
  clicks: 892,
  paymentAmount: 400,
  paymentMethod: 'card',
  adCreativeUrl: 'https://example.com/banner.png',
  targetUrl: '/dexscan/base/0x5678...',
  createdAt: '2025-01-15T11:00:00Z',
  updatedAt: '2025-01-15T11:00:00Z'
}
```

### Enhanced Token Info Object
```javascript
/**
 * @typedef {Object} EnhancedTokenInfo
 * @property {string} id - Unique enhanced info ID
 * @property {string} tokenAddress - Token contract address
 * @property {string} tokenName - Token name
 * @property {string} tokenSymbol - Token symbol
 * @property {string} tokenLogo - URL to token logo
 * @property {string} network - Blockchain network
 * @property {string} contactEmail - Contact email
 * @property {string} [contactName] - Contact name (optional)
 * @property {string} purchaseDate - ISO date string
 * @property {('pending'|'in-review'|'completed'|'live')} status - Processing status
 * @property {Object} socialLinks - Social media links
 * @property {string} [socialLinks.twitter] - Twitter URL
 * @property {string} [socialLinks.telegram] - Telegram URL
 * @property {string} [socialLinks.discord] - Discord URL
 * @property {string} [socialLinks.website] - Website URL
 * @property {string} [socialLinks.docs] - Documentation URL
 * @property {Object} description - Token description
 * @property {string} description.short - Short description (280 chars)
 * @property {string} description.long - Long description (HTML)
 * @property {string[]} description.tags - Tags array
 * @property {string[]} lockedWallets - Array of locked wallet addresses
 * @property {number} paymentAmount - Payment amount ($99)
 * @property {('paid'|'pending'|'refunded')} paymentStatus - Payment status
 * @property {('crypto'|'card')} paymentMethod - Payment method
 * @property {string} [processingNotes] - Internal processing notes
 * @property {Array<Object>} statusHistory - Status change history
 * @property {string} [completedDate] - ISO date string (optional)
 * @property {string} [liveDate] - ISO date string (optional)
 * @property {string} createdAt - ISO date string
 * @property {string} updatedAt - ISO date string
 */

// Example enhanced info object:
const exampleEnhanced = {
  id: 'enhanced_789',
  tokenAddress: '0x9abc...',
  tokenName: 'Enhanced Token',
  tokenSymbol: 'ENH',
  tokenLogo: 'https://example.com/enh-logo.png',
  network: 'ethereum',
  contactEmail: 'team@enhanced.com',
  contactName: 'John Doe',
  purchaseDate: '2025-01-15T10:00:00Z',
  status: 'live',
  socialLinks: {
    twitter: 'https://twitter.com/enhanced',
    telegram: 'https://t.me/enhanced',
    discord: 'https://discord.gg/enhanced',
    website: 'https://enhanced.com',
    docs: 'https://docs.enhanced.com'
  },
  description: {
    short: 'A revolutionary DeFi protocol',
    long: '<p>Full HTML description...</p>',
    tags: ['DeFi', 'Staking', 'Verified']
  },
  lockedWallets: ['0xdead...', '0x0000...'],
  paymentAmount: 99,
  paymentStatus: 'paid',
  paymentMethod: 'crypto',
  processingNotes: 'Verified quickly, great communication',
  statusHistory: [
    { status: 'pending', timestamp: '2025-01-15T10:00:00Z', note: 'Order received' },
    { status: 'in-review', timestamp: '2025-01-15T10:30:00Z', note: 'Started review' },
    { status: 'completed', timestamp: '2025-01-15T11:00:00Z', note: 'All info added' },
    { status: 'live', timestamp: '2025-01-15T11:30:00Z', note: 'Published to DEXScan' }
  ],
  completedDate: '2025-01-15T11:00:00Z',
  liveDate: '2025-01-15T11:30:00Z',
  createdAt: '2025-01-15T10:00:00Z',
  updatedAt: '2025-01-15T11:30:00Z'
}
```

**See:** `DEXSCAN_BACKEND_API_REQUIREMENTS.md` for full API endpoints

---

## Features to Remove from Template

**Remove if template has:**
- User management pages (we only need admin login)
- E-commerce features (products, orders if not applicable)
- Calendar/scheduling pages
- Chat/messaging features
- Email templates pages
- File manager
- Any pages not listed in "Required Pages" above

**Keep from template:**
- All UI components (buttons, inputs, tables, cards, modals)
- All styling and colors
- Charts/graphs components
- Form components
- Navigation components (sidebar/topbar)
- Authentication flow

---

## Implementation Steps

### Step 1: Clean Up Template
1. Remove unnecessary pages (keep only: Dashboard, Tables, Charts, Settings, Login)
2. Keep all component files (buttons, cards, tables, modals, etc.)
3. Keep all utility files (hooks, helpers, etc.)

### Step 2: Adapt Navigation
Update sidebar navigation to:
- Dashboard
- Token Boosts
- Trending Ads
- Enhanced Token Info
- Analytics
- Settings

Remove template's other nav items.

### Step 3: Adapt Dashboard Page
1. Use template's dashboard layout
2. Replace stat cards data with our 4 metrics
3. Add "Expiring Soon" section using template's table component
4. Add "Recent Activity" using template's list/timeline component

### Step 4: Create Service Pages (Reuse Template Tables)
1. **Boosts Page:** Use template's data table page, swap columns
2. **Ads Page:** Copy Boosts page, add network/performance columns
3. **Enhanced Page:** Use table page + add status workflow at top

### Step 5: Adapt Analytics Page
1. Use template's charts page
2. Update chart data to our revenue metrics
3. Keep chart components as-is
4. Add our specific tables (top tokens, recent transactions)

### Step 6: Adapt Settings Page
1. Use template's settings page structure
2. Replace sections with our 4 tabs
3. Keep all form components styling

### Step 7: Create Modals (Reuse Template Modals)
1. View Details Modal (for boosts/ads)
2. Enhanced Info Modal (large with tabs)
3. Ad Preview Modal
4. Confirmation modals (delete, status change, etc.)

### Step 8: Add Mock Data (Initial)
Create sample data files:
- `mock-boosts.js` - 20-30 sample boost records
- `mock-ads.js` - 15-20 sample ad records
- `mock-enhanced.js` - 30-40 sample enhanced info records

Example mock data structure:
```javascript
// mock-boosts.js
export const mockBoosts = [
  {
    id: 'boost_1',
    tokenAddress: '0x1234...',
    tokenName: 'Ethereum',
    tokenSymbol: 'ETH',
    tokenLogo: 'https://example.com/eth.png',
    network: 'ethereum',
    boostType: 'top-trending',
    position: 1,
    startDate: '2025-01-20T00:00:00Z',
    endDate: '2025-01-27T00:00:00Z',
    status: 'active',
    paymentAmount: 1500,
    paymentMethod: 'crypto',
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2025-01-15T10:00:00Z'
  },
  // ... more records
]
```

Use for development, easy to swap with real API later.

### Step 9: Connect Data to Components
1. Use template's data fetching patterns
2. Map our data structure to table columns
3. Add filters and sorting using template's methods

### Step 10: Test All Interactions
1. Test all template components work with our data
2. Test filters, sorting, pagination
3. Test modals open/close
4. Test form submissions
5. Test responsive design

---

## Key Principles

### DO:
✅ Reuse ALL template components
✅ Keep template's colors, spacing, design
✅ Use template's utility classes
✅ Follow template's code patterns
✅ Use template's state management approach
✅ Adapt only the content and data structure
✅ Remove only pages we don't need

### DON'T:
❌ Redesign any components
❌ Change colors or styling
❌ Create new component variants
❌ Modify spacing or layout patterns
❌ Change the template's architecture
❌ Add custom CSS unless absolutely necessary

---

## Success Criteria

✅ All 7 pages working (Login, Dashboard, Boosts, Ads, Enhanced, Analytics, Settings)
✅ Navigation between pages works
✅ Tables display data correctly
✅ Filters and sorting work
✅ Modals open/close properly
✅ Forms are functional
✅ Charts display revenue data
✅ Responsive on all devices
✅ Template's design is intact
✅ Only content is adapted, not design

---

## Quick Reference

**For detailed specifications, see:**
- `DEXSCAN_ADMIN_PANEL_FINAL.md` - Full UI/UX requirements and page details
- `DEXSCAN_MONETIZATION_MODEL.md` - Business context and service details
- `DEXSCAN_BACKEND_API_REQUIREMENTS.md` - API endpoints and data models

**Tech Stack:**
- React (JavaScript, not TypeScript)
- Next.js 14 (App Router)
- Tailwind CSS (use template's existing setup)
- Template's existing component library
- Template's state management (Redux/Context/etc.)

**Remember:** This is an internal tracking tool. Data flows IN from marketplace purchases. We view, monitor, and manage status only.

---

## Prompt for Claude Code

Use this when asking Claude Code to help:

```
I have a Tailwind admin panel template (JavaScript/React) that I want to adapt for DEXScan monetization tracking.

IMPORTANT RULES:
- Keep ALL template components, colors, and styling as-is
- Use template's existing JavaScript/React patterns (NOT TypeScript)
- Only adapt the content and data structure
- Reuse all template components (tables, cards, modals, forms)

Please help me:
1. Remove unnecessary template pages (keep: Dashboard, Tables, Charts, Settings, Login)
2. Update navigation to: Dashboard, Token Boosts, Trending Ads, Enhanced Token Info, Analytics, Settings
3. Adapt the dashboard to show our 4 stat cards and expiring services table
4. Create 3 table pages (Boosts, Ads, Enhanced) using template's table components
5. Update analytics page with our revenue charts
6. Add our settings sections
7. Create mock data files (mock-boosts.js, mock-ads.js, mock-enhanced.js)

Reference files:
- ADMIN_PANEL_IMPLEMENTATION_GUIDE.md - What each page should contain
- DEXSCAN_BACKEND_API_REQUIREMENTS.md - API endpoints and data structures
- DEXSCAN_MONETIZATION_MODEL.md - Business context

Data objects (JavaScript):
- Boost: id, tokenAddress, tokenName, network, boostType, position, startDate, endDate, status, paymentAmount, etc.
- TrendingAd: id, tokenAddress, network, adSlot, impressions, clicks, status, etc.
- EnhancedTokenInfo: id, tokenAddress, status (pending/in-review/completed/live), socialLinks, description, etc.

DO NOT:
- Change the template's design, colors, or component styling
- Convert to TypeScript
- Create new component variants
- Modify spacing or layout patterns

DO:
- Use JavaScript (the app is in JavaScript)
- Follow template's existing code patterns
- Use JSDoc comments for type documentation
- Reuse all template components
- Only adapt content and data
```

---

**This guide ensures we leverage the paid template while customizing it for our specific DEXScan monetization tracking needs.**
