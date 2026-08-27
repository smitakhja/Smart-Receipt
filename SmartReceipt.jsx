import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  Home, User, Search, Settings, Bell, Menu, X, Plus, Check, CheckCircle2,
  ChevronRight, ChevronDown, ChevronLeft, ArrowRight, ArrowLeft, ArrowUpRight, ArrowDownRight,
  Trash2, Pencil, Eye, EyeOff, Download, Upload, Camera, LogOut, Mail, Lock, Star,
  MapPin, Filter, Printer, RefreshCw, Loader2, Info, AlertTriangle, TrendingUp, TrendingDown,
  Heart, Activity, Sparkles, ShoppingCart, ShoppingBag, Smartphone, BookOpen, Gift, Shirt,
  Calendar, Receipt, BarChart3, PieChart as PieChartIcon, Target, Zap, ShieldCheck, Wallet,
  FileText, History, Lightbulb, Navigation,
} from 'lucide-react';
import {
  ResponsiveContainer, LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts';

/* =========================================================================
   GLOBAL STYLES / DESIGN TOKENS
   Direction: "receipt paper + ink + signal colors" — light, airy, grounded
   in the artifact of a shopping receipt (torn edge, barcode, tabular mono
   numerals) rather than a generic dark fintech or cream/serif look.
   ========================================================================= */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@500;600&display=swap');

    :root {
      --paper:#F7F9F7; --paper-alt:#EFF3EF; --white:#FFFFFF;
      --ink:#1A1F1D; --ink-soft:#5B655F; --ink-faint:#9AA39C;
      --line:#E3E8E3; --line-strong:#CBD3CB;
      --signal:#0F7B6C; --signal-light:#14B8A6; --signal-soft:#E3F5F1;
      --rose:#E23B6E; --rose-soft:#FCE7EE;
      --amber:#E8A33D; --amber-soft:#FDF1DD;
      --violet:#7C5CFC; --violet-soft:#EFEBFF;
      --font-display:'Space Grotesk',ui-sans-serif,system-ui,sans-serif;
      --font-body:'Inter',ui-sans-serif,system-ui,sans-serif;
      --font-mono:'IBM Plex Mono',ui-monospace,monospace;
    }
    .sr-root{ font-family:var(--font-body); background:var(--paper); color:var(--ink); }
    .font-display{ font-family:var(--font-display); }
    .font-mono-num{ font-family:var(--font-mono); font-variant-numeric:tabular-nums; }
    .text-ink{color:var(--ink);} .text-ink-soft{color:var(--ink-soft);} .text-ink-faint{color:var(--ink-faint);}
    .text-signal{color:var(--signal);} .text-rose-c{color:var(--rose);} .text-amber-c{color:var(--amber);} .text-violet-c{color:var(--violet);}
    .bg-paper{background:var(--paper);} .bg-paper-alt{background:var(--paper-alt);}
    .bg-signal{background:var(--signal);} .bg-signal-soft{background:var(--signal-soft);}
    .bg-rose-soft{background:var(--rose-soft);} .bg-amber-soft{background:var(--amber-soft);} .bg-violet-soft{background:var(--violet-soft);}
    .border-line{border-color:var(--line);}
    .grad-signal{background:linear-gradient(135deg,var(--signal),var(--signal-light));}
    .grad-violet{background:linear-gradient(135deg,var(--signal),var(--violet));}
    .grad-hero{background:radial-gradient(circle at 15% 20%, var(--signal-soft), transparent 55%), radial-gradient(circle at 88% 10%, var(--violet-soft), transparent 45%), var(--paper);}
    .receipt-card{ background:var(--white); filter:drop-shadow(0 8px 20px rgba(26,31,29,0.10)); }
    .receipt-perforation{ border-top:2px dashed var(--line-strong); }

    * { box-sizing:border-box; }
    ::-webkit-scrollbar{width:8px;height:8px;}
    ::-webkit-scrollbar-thumb{background:var(--line-strong);border-radius:9999px;}
    ::-webkit-scrollbar-track{background:transparent;}
    :focus-visible{ outline:2px solid var(--signal); outline-offset:2px; }
    input, select, textarea { font-family: var(--font-body); }

    @keyframes srFadeInUp{from{opacity:0;transform:translateY(14px);}to{opacity:1;transform:translateY(0);}}
    @keyframes srFadeIn{from{opacity:0;}to{opacity:1;}}
    @keyframes srScaleIn{from{opacity:0;transform:scale(.94);}to{opacity:1;transform:scale(1);}}
    @keyframes srShimmer{0%{background-position:-400px 0;}100%{background-position:400px 0;}}
    @keyframes srScanline{0%{top:2%;}50%{top:94%;}100%{top:2%;}}
    @keyframes srFloat{0%,100%{transform:translateY(0);}50%{transform:translateY(-6px);}}
    @keyframes srSlideInRight{from{opacity:0;transform:translateX(24px);}to{opacity:1;transform:translateX(0);}}
    @keyframes srSlideInLeft{from{opacity:0;transform:translateX(-100%);}to{opacity:1;transform:translateX(0);}}
    @keyframes srPulseRing{0%{box-shadow:0 0 0 0 rgba(15,123,108,.35);}100%{box-shadow:0 0 0 14px rgba(15,123,108,0);}}

    .sr-animate-fadeInUp{animation:srFadeInUp .5s cubic-bezier(.16,1,.3,1) both;}
    .sr-animate-fadeIn{animation:srFadeIn .35s ease both;}
    .sr-animate-scaleIn{animation:srScaleIn .25s cubic-bezier(.16,1,.3,1) both;}
    .sr-shimmer{background:linear-gradient(90deg,#EEF1EE 0px,#F7F9F7 40px,#EEF1EE 80px);background-size:600px 100%;animation:srShimmer 1.6s infinite linear;}
    .sr-float{animation:srFloat 3.2s ease-in-out infinite;}
    .sr-slideInRight{animation:srSlideInRight .35s cubic-bezier(.16,1,.3,1) both;}
    .sr-slideInLeft{animation:srSlideInLeft .3s cubic-bezier(.16,1,.3,1) both;}
    .sr-pulse-ring{animation:srPulseRing 1.8s cubic-bezier(.4,0,.6,1) infinite;}
    .sr-scanline{position:absolute;left:4%;right:4%;height:3px;border-radius:9999px;background:linear-gradient(90deg,transparent,var(--signal-light),var(--violet),var(--signal-light),transparent);animation:srScanline 1.7s ease-in-out infinite;}
    .sr-card-hover{transition:transform .25s ease, box-shadow .25s ease;}
    .sr-card-hover:hover{transform:translateY(-3px);box-shadow:0 14px 26px -10px rgba(26,31,29,0.14);}
  `}</style>
);

/* =========================================================================
   DATA MODEL / CONSTANTS
   ========================================================================= */
const CATEGORIES = {
  clothing:      { key:'clothing', label:'Clothing', emoji:'👕', Icon: Shirt, color:'#DB2777', soft:'#FCE7F3' },
  grocery:       { key:'grocery', label:'Grocery', emoji:'🛒', Icon: ShoppingCart, color:'#0F7B6C', soft:'#E3F5F1' },
  food:          { key:'food', label:'Food & Health', emoji:'🥗', Icon: Heart, color:'#D97706', soft:'#FEF3C7' },
  beauty:        { key:'beauty', label:'Beauty & Personal Care', emoji:'💄', Icon: Sparkles, color:'#7C5CFC', soft:'#EFEBFF' },
  healthProducts:{ key:'healthProducts', label:'Health Products', emoji:'💊', Icon: Activity, color:'#E23B6E', soft:'#FCE7EE' },
  electronics:   { key:'electronics', label:'Electronics', emoji:'📱', Icon: Smartphone, color:'#2563EB', soft:'#DBEAFE' },
  home:          { key:'home', label:'Home & Household', emoji:'🏠', Icon: Home, color:'#0D9488', soft:'#CCFBF1' },
  books:         { key:'books', label:'Books & Education', emoji:'📚', Icon: BookOpen, color:'#4F46E5', soft:'#E0E7FF' },
  other:         { key:'other', label:'Other', emoji:'🎁', Icon: Gift, color:'#6B7280', soft:'#F1F5F4' },
};

const CATEGORY_KEYWORDS = {
  clothing: ['shirt','t-shirt','tshirt','jean','trouser','kurta','dress','saree','jacket','sock','shoe','sneaker','sandal','skirt','short','sweater','hoodie'],
  grocery: ['rice','wheat','flour','atta','dal','lentil','sugar','salt','oil','ghee','tea','coffee','milk','bread','egg','vegetable','fruit','onion','potato','tomato','paneer','curd','yogurt','spice','masala'],
  food: ['biscuit','chocolate','chips','namkeen','soft drink','cola','soda','juice','ice cream','noodle','snack','cake','candy','maggi','cookie'],
  beauty: ['shampoo','soap','conditioner','face wash','lotion','cream','deodorant','perfume','toothpaste','toothbrush','razor','makeup','lipstick','sunscreen'],
  healthProducts: ['vitamin','tablet','medicine','sanitizer','mask','bandage','syrup','supplement','pain relief','balm','thermometer'],
  electronics: ['headphone','charger','cable','power bank','earphone','mobile','phone','battery','bulb','adapter','speaker','mouse','keyboard'],
  home: ['detergent','dish soap','cleaner','tissue','room freshener','mop','broom','bucket','bin bag','candle'],
  books: ['notebook','pen','pencil','book','novel','diary','marker','stationery','eraser'],
};

function categorizeItem(name = '') {
  const n = name.toLowerCase();
  for (const [cat, words] of Object.entries(CATEGORY_KEYWORDS)) {
    if (words.some(w => n.includes(w))) return cat;
  }
  return 'other';
}

const HEALTH_DB = [
  { match:['soft drink','cola','soda'], status:'red', reason:'Often high in added sugar and offers little nutritional value.' },
  { match:['chips','namkeen'], status:'red', reason:'Typically high in salt and fried in oil.' },
  { match:['chocolate','candy','ice cream'], status:'yellow', reason:'Contains added sugar — enjoy occasionally.' },
  { match:['biscuit','cookie'], status:'yellow', reason:'Made with refined flour and sugar — fine in moderation.' },
  { match:['noodle','maggi'], status:'yellow', reason:'Processed and relatively high in sodium.' },
  { match:['rice'], status:'green', reason:'Can be part of a balanced meal. Portion size and overall diet matter.' },
  { match:['milk','curd','yogurt','paneer'], status:'green', reason:'A good everyday source of protein and calcium.' },
  { match:['bread'], status:'yellow', reason:'Refined varieties are best in moderation; whole grain is a good swap.' },
  { match:['vegetable','onion','potato','tomato'], status:'green', reason:'Naturally nutritious and fibre-rich.' },
  { match:['fruit'], status:'green', reason:'A great everyday source of vitamins and fibre.' },
  { match:['egg'], status:'green', reason:'A versatile, affordable source of protein.' },
  { match:['oil','ghee'], status:'yellow', reason:'Useful in moderation — calorie dense.' },
  { match:['sugar'], status:'red', reason:'Best used sparingly as part of a balanced diet.' },
  { match:['tea','coffee'], status:'yellow', reason:'Caffeine is generally fine in moderation for most adults.' },
  { match:['dal','lentil'], status:'green', reason:'An excellent plant-based source of protein and fibre.' },
  { match:['juice'], status:'yellow', reason:'Can be high in natural sugar without the fibre of whole fruit.' },
];

function getHealthInfo(name = '', category) {
  if (category !== 'food' && category !== 'grocery') return null;
  const n = name.toLowerCase();
  for (const entry of HEALTH_DB) {
    if (entry.match.some(w => n.includes(w))) return { status: entry.status, reason: entry.reason };
  }
  return category === 'grocery' ? { status:'green', reason:'A common grocery staple. Portion and overall diet matter most.' } : null;
}

const HEALTH_META = {
  green:  { label:'Generally healthy', emoji:'🟢', text:'#0F7B6C', bg:'#E3F5F1' },
  yellow: { label:'Limit / consume less', emoji:'🟡', text:'#B7791F', bg:'#FDF1DD' },
  red:    { label:'Less healthy choice', emoji:'🔴', text:'#C21A52', bg:'#FCE7EE' },
};

const NEARBY_SHOPS = {
  clothing: [
    { name:'Style Hub', distance:'1.2 km', rating:4.5, address:'Mall Road', reviews:320, lat:28.6350, lng:77.2250 },
    { name:'Fashion World', distance:'1.8 km', rating:4.4, address:'Station Road', reviews:210, lat:28.6380, lng:77.2190 },
    { name:'Trend Bazaar', distance:'2.4 km', rating:4.2, address:'Civil Lines', reviews:150, lat:28.6410, lng:77.2310 },
  ],
  grocery: [
    { name:'Fresh Mart', distance:'0.8 km', rating:4.5, address:'Station Road', reviews:480, lat:28.6320, lng:77.2200 },
    { name:'Super Market', distance:'1.4 km', rating:4.3, address:'Model Town', reviews:390, lat:28.6290, lng:77.2280 },
    { name:'Daily Needs Store', distance:'1.6 km', rating:4.1, address:'Sector 12', reviews:275, lat:28.6360, lng:77.2340 },
  ],
  food: [
    { name:'Green Basket', distance:'1.1 km', rating:4.4, address:'Main Bazaar', reviews:180, lat:28.6340, lng:77.2150 },
    { name:'Daily Needs Store', distance:'1.6 km', rating:4.1, address:'Sector 12', reviews:275, lat:28.6360, lng:77.2340 },
  ],
  beauty: [
    { name:'Beauty Bay', distance:'1.0 km', rating:4.6, address:'Central Market', reviews:198, lat:28.6330, lng:77.2180 },
    { name:'Glow Store', distance:'1.9 km', rating:4.3, address:'Mall Road', reviews:142, lat:28.6400, lng:77.2260 },
  ],
  healthProducts: [
    { name:'MedPlus Pharmacy', distance:'0.6 km', rating:4.7, address:'Civil Lines', reviews:410, lat:28.6310, lng:77.2210 },
    { name:'City Pharmacy', distance:'1.3 km', rating:4.4, address:'Model Town', reviews:220, lat:28.6370, lng:77.2290 },
  ],
  electronics: [
    { name:'TechZone', distance:'1.5 km', rating:4.4, address:'Central Mall', reviews:260, lat:28.6390, lng:77.2170 },
    { name:'Gadget World', distance:'2.1 km', rating:4.2, address:'Station Road', reviews:175, lat:28.6350, lng:77.2350 },
  ],
  home: [
    { name:'Home Essentials', distance:'1.1 km', rating:4.3, address:'Sector 12', reviews:160, lat:28.6300, lng:77.2240 },
  ],
  books: [
    { name:"Reader's Corner", distance:'1.7 km', rating:4.5, address:'Mall Road', reviews:130, lat:28.6420, lng:77.2200 },
  ],
  other: [
    { name:'General Store', distance:'0.9 km', rating:4.2, address:'Station Road', reviews:190, lat:28.6340, lng:77.2270 },
  ],
};

const NAV_ITEMS = [
  { key:'dashboard', label:'Dashboard', icon: Home },
  { key:'receipts', label:'Receipts', icon: Receipt },
  { key:'expenses', label:'Expenses', icon: BarChart3 },
  { key:'health', label:'Health', icon: Activity },
  { key:'purchaseHistory', label:'Purchase History', icon: History },
  { key:'shopping', label:'Shopping', icon: ShoppingBag },
  { key:'nearby', label:'Nearby Shops', icon: MapPin },
  { key:'suggestions', label:'Smart Suggestions', icon: Lightbulb },
  { key:'budget', label:'Budget', icon: Wallet },
  { key:'profile', label:'Profile', icon: User },
];

const BUDGET_ROWS = [
  { key:'grocery', label:'Grocery Budget', catKey:'grocery' },
  { key:'clothing', label:'Clothing Budget', catKey:'clothing' },
  { key:'food', label:'Food Budget', catKey:'food' },
  { key:'electronics', label:'Electronics Budget', catKey:'electronics' },
  { key:'personalCare', label:'Personal Care Budget', catKey:'beauty' },
];

const DEFAULT_USER = { name:'Aarav Mehta', email:'aarav.mehta@example.com', avatarInitial:'A', preferredCategories:['grocery','food'], savedAddress:'', locationEnabled:false };
const DEFAULT_BUDGETS = { total:10000, grocery:3000, clothing:3500, food:1500, electronics:1500, personalCare:900 };

/* =========================================================================
   UTILITIES
   ========================================================================= */
const formatINR = (amount) => new Intl.NumberFormat('en-IN', { style:'currency', currency:'INR', maximumFractionDigits:0 }).format(Math.round(amount || 0));
const formatDate = (iso) => { try { return new Date(iso).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' }); } catch(e){ return iso; } };
const daysAgoDate = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString().slice(0,10); };
const isSameMonth = (iso, ref) => { const d = new Date(iso); return d.getFullYear() === ref.getFullYear() && d.getMonth() === ref.getMonth(); };
const uid = (p = 'id') => `${p}_${Date.now()}_${Math.random().toString(36).slice(2,8)}`;

function buildItem(name, qty, price) {
  const category = categorizeItem(name);
  return { id: uid('itm'), name, qty, unitPrice: price, total: qty * price, category, health: getHealthInfo(name, category) };
}

function buildReceipt(shopName, shopAddress, daysAgo, rawItems, taxRate = 0) {
  const items = rawItems.map(([name, qty, price]) => buildItem(name, qty, price));
  const subtotal = items.reduce((s, i) => s + i.total, 0);
  const tax = Math.round(subtotal * taxRate);
  return {
    id: uid('rcpt'), shopName, shopAddress, date: daysAgoDate(daysAgo),
    receiptNumber: `RCPT-${Math.floor(10000 + Math.random() * 89999)}`,
    items, tax, grandTotal: subtotal + tax,
  };
}

function buildDemoReceipts() {
  const templates = [
    ['ABC Supermarket','MG Road', 1, [['Rice',2,250],['Milk',2,60],['Biscuits',3,30],['T-Shirt',1,600],['Shampoo',1,180]]],
    ['Fresh Mart','Station Road', 2, [['Milk',1,60],['Bread',1,45],['Eggs',1,90],['Soft Drink',2,60]]],
    ['Style Hub','Mall Road', 4, [['T-Shirt',2,650],['Jeans',1,1299]]],
    ['Daily Needs Store','Model Town', 5, [['Milk',1,60],['Biscuits',2,30],['Tea',1,140],['Soft Drink',1,60]]],
    ['ABC Supermarket','MG Road', 7, [['Rice',1,260],['Cooking Oil',1,180],['Sugar',1,45],['Soft Drink',1,60]]],
    ['MedPlus Pharmacy','Civil Lines', 8, [['Vitamin Tablets',1,220],['Hand Sanitizer',1,90]]],
    ['Fresh Mart','Station Road', 9, [['Milk',1,60],['Bread',1,45],['Biscuits',1,30]]],
    ['Beauty Bay','Central Market', 10, [['Face Wash',1,220],['Lotion',1,260]]],
    ['Daily Needs Store','Model Town', 11, [['Milk',1,60],['Curd',1,40],['Soft Drink',1,60]]],
    ['TechZone','Central Mall', 12, [['Headphones',1,899]]],
    ['ABC Supermarket','MG Road', 13, [['Milk',1,60],['Biscuits',2,30],['Rice',1,260],['Vegetables',1,120]]],
    ['Style Hub','Mall Road', 14, [['T-Shirt',1,650]]],
    ['Fresh Mart','Station Road', 16, [['Milk',1,60],['Bread',1,45],['Fruits',1,150]]],
    ['Daily Needs Store','Model Town', 17, [['Biscuits',1,30],['Soft Drink',1,60],['Chips',1,50]]],
    ['Fashion World','Mall Road', 18, [['T-Shirt',1,700],['Socks',2,99]]],
    ['ABC Supermarket','MG Road', 19, [['Milk',1,60],['Bread',1,45],['Detergent',1,210]]],
    ['MedPlus Pharmacy','Civil Lines', 20, [['Vitamin Tablets',1,340]]],
    ['Fresh Mart','Station Road', 21, [['Milk',1,60],['Biscuits',1,30]]],
    ['ABC Supermarket','MG Road', 35, [['Rice',2,240],['Milk',1,58],['Bread',1,42]]],
    ['Style Hub','Mall Road', 38, [['T-Shirt',1,600]]],
    ['Daily Needs Store','Model Town', 40, [['Milk',1,58],['Biscuits',2,28],['Tea',1,135]]],
    ['Fresh Mart','Station Road', 44, [['Milk',1,58],['Eggs',1,85],['Vegetables',1,110]]],
    ['TechZone','Central Mall', 47, [['Phone Charger',1,399]]],
    ['ABC Supermarket','MG Road', 50, [['Rice',1,240],['Cooking Oil',1,175],['Soft Drink',1,55]]],
    ['Beauty Bay','Central Market', 52, [['Shampoo',1,175]]],
  ];
  return templates.map(([shop, addr, d, items]) => buildReceipt(shop, addr, d, items, 0.02));
}

function computeAnalytics(receipts) {
  const now = new Date();
  const thisMonthReceipts = receipts.filter(r => isSameMonth(r.date, now));
  const lastMonthRef = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const lastMonthReceipts = receipts.filter(r => isSameMonth(r.date, lastMonthRef));
  const sumTotal = (list) => list.reduce((s, r) => s + r.grandTotal, 0);

  const totalThisMonth = sumTotal(thisMonthReceipts);
  const totalLastMonth = sumTotal(lastMonthReceipts);
  const changePct = totalLastMonth > 0 ? Math.round(((totalThisMonth - totalLastMonth) / totalLastMonth) * 100) : null;

  const categoryTotals = {};
  Object.keys(CATEGORIES).forEach(c => { categoryTotals[c] = 0; });
  thisMonthReceipts.forEach(r => r.items.forEach(i => { categoryTotals[i.category] = (categoryTotals[i.category] || 0) + i.total; }));
  const mostPurchasedCategoryEntry = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];

  const freq = {};
  thisMonthReceipts.forEach(r => r.items.forEach(i => {
    const key = i.name.trim().toLowerCase();
    if (!freq[key]) freq[key] = { name: i.name, count: 0, qty: 0, spent: 0, category: i.category, health: i.health };
    freq[key].count += 1; freq[key].qty += i.qty; freq[key].spent += i.total;
  }));
  const freqList = Object.values(freq).sort((a, b) => b.count - a.count);
  const mostFrequentItem = freqList[0] || null;
  const frequentAlerts = freqList.filter(f => f.count >= 5).slice(0, 6);

  const freqLast = {};
  lastMonthReceipts.forEach(r => r.items.forEach(i => {
    const key = i.name.trim().toLowerCase();
    freqLast[key] = (freqLast[key] || 0) + 1;
  }));

  const health = { green: 0, yellow: 0, red: 0 };
  thisMonthReceipts.forEach(r => r.items.forEach(i => { if (i.health) health[i.health.status]++; }));
  const healthItems = [];
  thisMonthReceipts.forEach(r => r.items.forEach(i => { if (i.health) healthItems.push(i); }));

  const totalProducts = thisMonthReceipts.reduce((s, r) => s + r.items.reduce((a, i) => a + i.qty, 0), 0);
  const totalReceipts = receipts.length;
  const totalReceiptsThisMonth = thisMonthReceipts.length;

  const clothingItems = thisMonthReceipts.flatMap(r => r.items.filter(i => i.category === 'clothing'));
  const clothingLast = lastMonthReceipts.flatMap(r => r.items.filter(i => i.category === 'clothing'));
  const clothingTotal = clothingItems.reduce((s, i) => s + i.total, 0);
  const clothingLastTotal = clothingLast.reduce((s, i) => s + i.total, 0);
  const clothingChangePct = clothingLastTotal > 0 ? Math.round(((clothingTotal - clothingLastTotal) / clothingLastTotal) * 100) : null;
  const clothingTypeFreq = {};
  clothingItems.forEach(i => { clothingTypeFreq[i.name] = (clothingTypeFreq[i.name] || 0) + i.qty; });
  const mostPurchasedClothing = Object.entries(clothingTypeFreq).sort((a, b) => b[1] - a[1])[0] || null;

  const groceryItems = thisMonthReceipts.flatMap(r => r.items.filter(i => i.category === 'grocery'));
  const groceryTotal = groceryItems.reduce((s, i) => s + i.total, 0);
  const groceryFreq = {};
  groceryItems.forEach(i => { groceryFreq[i.name] = (groceryFreq[i.name] || 0) + 1; });
  const topGroceries = Object.entries(groceryFreq).sort((a, b) => b[1] - a[1]).slice(0, 6);

  const dayOfMonth = now.getDate();
  const weeksElapsed = Math.max(dayOfMonth / 7, 1);
  const avgWeekly = totalThisMonth / weeksElapsed;

  const monthlyTrend = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const label = d.toLocaleDateString('en-IN', { month: 'short' });
    const total = receipts.filter(r => isSameMonth(r.date, d)).reduce((s, r) => s + r.grandTotal, 0);
    monthlyTrend.push({ month: label, amount: total });
  }

  return {
    totalThisMonth, totalLastMonth, changePct, categoryTotals, mostPurchasedCategoryEntry,
    freqList, mostFrequentItem, frequentAlerts, freqLast, health, healthItems, totalProducts,
    totalReceipts, totalReceiptsThisMonth,
    clothing: { items: clothingItems, total: clothingTotal, changePct: clothingChangePct, mostPurchased: mostPurchasedClothing, count: clothingItems.length },
    grocery: { items: groceryItems, total: groceryTotal, top: topGroceries },
    avgWeekly, monthlyTrend, thisMonthReceipts, lastMonthReceipts,
  };
}

function generateSuggestions(analytics, budgets) {
  const s = [];
  analytics.frequentAlerts.forEach(item => {
    s.push({ type:'frequency', icon: AlertTriangle, accent:'amber', title:`Frequent purchase: ${item.name}`,
      text:`You purchased ${item.name} ${item.count} times this month${item.spent ? ` and spent ${formatINR(item.spent)}` : ''}. Consider reviewing how often you buy this.` });
  });
  const remaining = budgets.total - analytics.totalThisMonth;
  s.push({ type:'budget', icon: Wallet, accent:'signal', title:'Budget check-in',
    text:`You have ${formatINR(Math.max(remaining,0))} remaining in your monthly budget. Your average weekly spending is ${formatINR(analytics.avgWeekly)}.` });
  if (analytics.clothing.count > 0) {
    s.push({ type:'clothing', icon: Shirt, accent:'violet', title:'Clothing spending',
      text:`You spent ${formatINR(analytics.clothing.total)} on clothing this month${analytics.clothing.changePct != null ? `, ${analytics.clothing.changePct >= 0 ? 'up' : 'down'} ${Math.abs(analytics.clothing.changePct)}% vs last month.` : '.'}` });
  }
  if (analytics.health.red > 0) {
    s.push({ type:'health', icon: Activity, accent:'rose', title:'Health note',
      text:`${analytics.health.red} of your recent purchases were flagged as less healthy. Small swaps can add up over a month.` });
  }
  s.push({ type:'shopping', icon: ShoppingCart, accent:'signal', title:'Running low?',
    text:`Based on your habits, you may need groceries again soon. Check nearby grocery shops when you're ready to stock up.` });
  return s;
}

function generateMockOCRResult() {
  const templates = [
    { shopName:'ABC Supermarket', shopAddress:'MG Road', items:[['Rice',2,250],['Milk',2,60],['Biscuits',3,30],['T-Shirt',1,600],['Shampoo',1,180]] },
    { shopName:'Fresh Mart', shopAddress:'Station Road', items:[['Milk',1,60],['Bread',1,45],['Eggs',1,90],['Soft Drink',2,60],['Chips',1,50]] },
    { shopName:'Daily Needs Store', shopAddress:'Model Town', items:[['Rice',1,260],['Tea',1,140],['Biscuits',2,30],['Detergent',1,210]] },
  ];
  const t = templates[Math.floor(Math.random() * templates.length)];
  const items = t.items.map(([name, qty, price]) => buildItem(name, qty, price));
  const subtotal = items.reduce((s, i) => s + i.total, 0);
  return {
    shopName: t.shopName, shopAddress: t.shopAddress, date: new Date().toISOString().slice(0,10),
    receiptNumber: `RCPT-${Math.floor(10000 + Math.random() * 89999)}`,
    items, tax: Math.round(subtotal * 0.02),
  };
}

/* Decorative torn-edge clip path for "paper receipt" signature components */
const RECEIPT_TEETH = 16;
const RECEIPT_EDGE_CLIP = (() => {
  const pts = ['0% 0%', '100% 0%', '100% 92%'];
  for (let i = 0; i <= RECEIPT_TEETH; i++) {
    const x = (100 - (i / RECEIPT_TEETH) * 100).toFixed(2) + '%';
    const y = i % 2 === 0 ? '100%' : '92%';
    pts.push(`${x} ${y}`);
  }
  pts.push('0% 92%');
  return `polygon(${pts.join(', ')})`;
})();
const BARCODE_WIDTHS = [3,1,2,1,4,1,1,3,2,1,1,4,2,1,3,1,2,4,1,1,2,3,1,1,4,2,1,3];

/* =========================================================================
   HOOKS
   ========================================================================= */
function useCountUp(target, duration = 800) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let startTime = null; let raf;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      setValue(Math.round(progress * target));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}

/* =========================================================================
   SHARED UI PRIMITIVES
   ========================================================================= */
function Barcode({ height = 20 }) {
  return (
    <div className="flex items-end justify-center gap-0.5" style={{ height }}>
      {BARCODE_WIDTHS.map((w, i) => (
        <div key={i} style={{ width: w, height: i % 3 === 0 ? height - 2 : height - 8, background: 'var(--ink)', opacity: 0.7 }} />
      ))}
    </div>
  );
}

function Button({ children, variant = 'primary', size = 'md', className = '', icon: IconComp, iconRight, ...props }) {
  const base = 'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap';
  const sizes = { sm: 'px-3 py-1.5 text-sm', md: 'px-5 py-2.5 text-sm', lg: 'px-7 py-3.5 text-base' };
  const variants = {
    primary: 'text-white grad-signal shadow-md hover:shadow-lg hover:-translate-y-0.5',
    secondary: 'bg-white text-ink border border-line hover:shadow-md hover:-translate-y-0.5',
    ghost: 'text-ink-soft hover:bg-paper-alt',
    danger: 'text-white hover:-translate-y-0.5',
  };
  const style = variant === 'danger' ? { background: 'var(--rose)' } : undefined;
  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} style={style} {...props}>
      {IconComp && <IconComp className="w-4 h-4" />}
      {children}
      {iconRight && <iconRight className="w-4 h-4" />}
    </button>
  );
}

function StatCard({ label, value, isCurrency = true, icon: IconComp, trend, trendLabel, accent = 'signal' }) {
  const animated = useCountUp(typeof value === 'number' ? value : 0);
  const accentColor = { signal: 'var(--signal)', rose: 'var(--rose)', amber: 'var(--amber)', violet: 'var(--violet)' }[accent] || 'var(--signal)';
  return (
    <div className="bg-white rounded-2xl p-5 border border-line sr-card-hover">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold tracking-wide text-ink-faint uppercase">{label}</span>
        {IconComp && (
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: accentColor + '1A' }}>
            <IconComp className="w-5 h-5" style={{ color: accentColor }} />
          </div>
        )}
      </div>
      <div className="text-2xl font-extrabold font-display tracking-tight text-ink">{isCurrency ? formatINR(animated) : animated}</div>
      {trend != null && (
        <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold" style={{ color: trend >= 0 ? 'var(--rose)' : 'var(--signal)' }}>
          {trend >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {Math.abs(trend)}% {trendLabel || 'vs last month'}
        </div>
      )}
    </div>
  );
}

function ProgressBar({ value, max }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  const color = pct >= 100 ? 'var(--rose)' : pct >= 80 ? 'var(--amber)' : 'var(--signal)';
  return (
    <div className="w-full h-2.5 rounded-full overflow-hidden" style={{ background: 'var(--paper-alt)' }}>
      <div className="h-full rounded-full transition-all duration-700 ease-out" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

function CategoryBadge({ catKey }) {
  const c = CATEGORIES[catKey] || CATEGORIES.other;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold" style={{ background: c.soft, color: c.color }}>
      <span>{c.emoji}</span>{c.label}
    </span>
  );
}

function HealthBadge({ status }) {
  const m = HEALTH_META[status];
  if (!m) return null;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold" style={{ background: m.bg, color: m.text }}>
      {m.emoji} {m.label}
    </span>
  );
}

function EmptyState({ icon: IconComp = Receipt, title, subtitle, actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      <div className="w-20 h-20 rounded-3xl flex items-center justify-center mb-5 sr-float" style={{ background: 'linear-gradient(135deg,var(--signal-soft),var(--violet-soft))' }}>
        <IconComp className="w-9 h-9 text-signal" />
      </div>
      <h3 className="text-lg font-bold font-display text-ink mb-1.5">{title}</h3>
      <p className="text-sm text-ink-soft max-w-sm mb-6">{subtitle}</p>
      {actionLabel && <Button onClick={onAction}>{actionLabel}</Button>}
    </div>
  );
}

function SkeletonBlock({ className = '', style }) {
  return <div className={`sr-shimmer rounded-xl ${className}`} style={style} />;
}

function Modal({ open, onClose, children, maxWidth = '32rem' }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sr-animate-fadeIn" style={{ background: 'rgba(15,23,20,0.45)' }} onClick={onClose}>
      <div className="bg-white rounded-3xl shadow-2xl w-full sr-animate-scaleIn" style={{ maxWidth, maxHeight: '90vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}

const TOAST_META = {
  success: { bg: 'var(--signal)', Icon: CheckCircle2 },
  error: { bg: 'var(--rose)', Icon: AlertTriangle },
  info: { bg: '#3B82F6', Icon: Info },
};
function ToastContainer({ toasts }) {
  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2" style={{ maxWidth: '22rem' }}>
      {toasts.map(t => {
        const m = TOAST_META[t.type] || TOAST_META.success;
        const Icon = m.Icon;
        return (
          <div key={t.id} className="text-white rounded-xl shadow-lg px-4 py-3 flex items-center gap-2.5 sr-slideInRight" style={{ background: m.bg }}>
            <Icon className="w-4 h-4 flex-shrink-0" />
            <span className="text-sm font-medium">{t.message}</span>
          </div>
        );
      })}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="block text-xs font-semibold text-ink-faint mb-1.5 uppercase tracking-wide">{label}</span>
      {children}
    </label>
  );
}

const inputCls = "w-full px-4 py-2.5 rounded-xl border border-line text-sm focus:outline-none focus:ring-2 focus:ring-emerald-100 focus:border-emerald-400 text-ink bg-white";
const inputClsSm = "w-full px-3 py-2 rounded-lg border border-line text-sm focus:outline-none focus:ring-2 focus:ring-emerald-100 focus:border-emerald-400 text-ink bg-white";

function PageHeader({ title, subtitle, action }) {
  return (
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-7 sr-animate-fadeInUp">
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold font-display tracking-tight text-ink">{title}</h1>
        {subtitle && <p className="text-sm text-ink-soft mt-1.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

function LoadingScreen() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4" style={{ background: 'var(--paper)' }}>
      <div className="w-14 h-14 rounded-2xl grad-signal flex items-center justify-center shadow-lg sr-pulse-ring">
        <Receipt className="w-7 h-7 text-white" />
      </div>
      <p className="text-sm font-semibold text-ink-soft font-display">Loading SmartReceipt…</p>
    </div>
  );
}

/* =========================================================================
   AUTH / LANDING PAGES
   ========================================================================= */
const FEATURE_CARDS = [
  { icon: Receipt, title: 'OCR Receipt Scan', text: 'Snap or upload a bill and let SmartReceipt read every line item for you.' },
  { icon: Wallet, title: 'Expense Tracking', text: 'See exactly where your money goes, by category, by week, by month.' },
  { icon: Activity, title: 'Health Analysis', text: 'General nutrition signals on the food and drinks you actually buy.' },
  { icon: BarChart3, title: 'Purchase Insights', text: 'Spot frequently bought items before they quietly add up.' },
  { icon: MapPin, title: 'Nearby Shops', text: 'Find nearby stores for whatever you are about to run out of.' },
  { icon: Sparkles, title: 'Smart Suggestions', text: 'Friendly, AI-style nudges based on your own shopping habits.' },
];

function LandingPage({ onTryDemo, onGoLogin, onGoSignup }) {
  return (
    <div className="min-h-screen grad-hero">
      <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl grad-signal flex items-center justify-center shadow-md">
            <Receipt className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-lg text-ink">SmartReceipt <span className="text-signal">AI</span></span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={onGoLogin} className="px-4 py-2 text-sm font-semibold text-ink-soft hover:text-ink transition-colors">Log In</button>
          <Button size="sm" onClick={onGoSignup}>Sign Up</Button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-10 pb-20 text-center">
        <div className="inline-flex items-center gap-2 bg-white border border-line rounded-full px-4 py-1.5 text-xs font-semibold text-ink-soft mb-6 sr-animate-fadeInUp">
          <Sparkles className="w-3.5 h-3.5 text-violet-c" /> AI-powered receipt &amp; expense analysis
        </div>
        <h1 className="font-display font-extrabold tracking-tight text-ink mb-5 sr-animate-fadeInUp" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', lineHeight: 1.08, animationDelay: '80ms' }}>
          Your Receipts. Your Spending.<br />Your Smarter Shopping.
        </h1>
        <p className="text-ink-soft max-w-xl mx-auto mb-9 text-base sr-animate-fadeInUp" style={{ animationDelay: '160ms' }}>
          Scan your shopping receipt and let SmartReceipt analyze your expenses, purchases, health information and shopping habits.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4 sr-animate-fadeInUp" style={{ animationDelay: '240ms' }}>
          <Button size="lg" icon={Zap} onClick={onTryDemo}>Try Live Demo</Button>
          <Button size="lg" variant="secondary" icon={Pencil} onClick={onGoSignup}>Enter Bill Manually</Button>
        </div>
        <p className="text-xs text-ink-faint sr-animate-fadeInUp" style={{ animationDelay: '300ms' }}>No credit card. Demo data included, so there's something to explore right away.</p>

        <div className="mt-8 max-w-2xl mx-auto sr-animate-fadeInUp" style={{ animationDelay: '340ms' }}>
          <div className="receipt-card rounded-t-2xl p-6 pb-10 relative text-left" style={{ clipPath: RECEIPT_EDGE_CLIP }}>
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="font-display font-bold text-ink">ABC Supermarket</p>
                <p className="text-xs text-ink-faint">MG Road · 24 Aug 2026</p>
              </div>
              <span className="text-xs font-semibold px-2 py-1 rounded-full bg-signal-soft text-signal">Auto-categorized</span>
            </div>
            <div className="receipt-perforation pt-3 space-y-1.5 font-mono-num text-sm">
              <div className="flex justify-between"><span>Rice x2</span><span>₹500</span></div>
              <div className="flex justify-between"><span>Milk x2</span><span>₹120</span></div>
              <div className="flex justify-between"><span>Biscuits x3</span><span>₹90</span></div>
              <div className="flex justify-between"><span>T-Shirt x1</span><span>₹600</span></div>
              <div className="flex justify-between"><span>Shampoo x1</span><span>₹180</span></div>
              <div className="flex justify-between font-bold pt-1.5 border-t border-line"><span>TOTAL</span><span>₹1,490</span></div>
            </div>
          </div>
          <div className="pt-3"><Barcode height={22} /></div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-24">
        <h2 className="text-center font-display font-bold text-2xl text-ink mb-2">Everything a smarter shopper needs</h2>
        <p className="text-center text-ink-soft text-sm mb-10">Not just a receipt generator — real analysis of what, how often, and how healthy you shop.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURE_CARDS.map((f, idx) => (
            <div key={f.title} className="bg-white rounded-2xl border border-line p-6 sr-card-hover sr-animate-fadeInUp" style={{ animationDelay: `${idx * 70}ms` }}>
              <div className="w-11 h-11 rounded-xl bg-signal-soft flex items-center justify-center mb-4">
                <f.icon className="w-5 h-5 text-signal" />
              </div>
              <h3 className="font-display font-bold text-ink mb-1.5">{f.title}</h3>
              <p className="text-sm text-ink-soft">{f.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center pb-10 text-xs text-ink-faint">SmartReceipt AI · Scan. Understand. Save. Shop Smarter.</div>
    </div>
  );
}

function AuthShell({ children, title, subtitle, onBack }) {
  return (
    <div className="min-h-screen flex items-center justify-center grad-hero px-4 py-10">
      <div className="w-full sr-animate-scaleIn" style={{ maxWidth: '26rem' }}>
        <button onClick={onBack} className="flex items-center gap-1.5 text-sm font-semibold text-ink-soft hover:text-ink mb-6">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <div className="bg-white rounded-3xl border border-line p-8 shadow-sm">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-9 h-9 rounded-xl grad-signal flex items-center justify-center"><Receipt className="w-5 h-5 text-white" /></div>
            <span className="font-display font-bold text-ink">SmartReceipt AI</span>
          </div>
          <h2 className="text-xl font-extrabold font-display text-ink mb-1">{title}</h2>
          {subtitle && <p className="text-sm text-ink-soft mb-6">{subtitle}</p>}
          {children}
        </div>
      </div>
    </div>
  );
}

function LoginPage({ onLogin, onGoSignup, onGoForgot, onBack }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const submit = (e) => { e.preventDefault(); onLogin({ email, password }); };
  return (
    <AuthShell title="Welcome back" subtitle="Log in to see your spending and receipts." onBack={onBack}>
      <form onSubmit={submit} className="space-y-4">
        <Field label="Email">
          <div className="relative">
            <Mail className="w-4 h-4 text-ink-faint absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" className={inputCls} style={{ paddingLeft: '2.5rem' }} />
          </div>
        </Field>
        <Field label="Password">
          <div className="relative">
            <Lock className="w-4 h-4 text-ink-faint absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input required type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className={inputCls} style={{ paddingLeft: '2.5rem', paddingRight: '2.5rem' }} />
            <button type="button" onClick={() => setShowPw(v => !v)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-faint">
              {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </Field>
        <div className="text-right">
          <button type="button" onClick={onGoForgot} className="text-xs font-semibold text-signal hover:underline">Forgot password?</button>
        </div>
        <Button type="submit" className="w-full" icon={ArrowRight}>Log In</Button>
      </form>
      <p className="text-center text-sm text-ink-soft mt-6">
        Don't have an account? <button onClick={onGoSignup} className="font-semibold text-signal hover:underline">Sign up</button>
      </p>
    </AuthShell>
  );
}

function SignupPage({ onSignup, onGoLogin, onBack }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [budget, setBudget] = useState(10000);
  const submit = (e) => { e.preventDefault(); onSignup({ name, email, password, budget: Number(budget) }); };
  return (
    <AuthShell title="Create your account" subtitle="Set up SmartReceipt in under a minute." onBack={onBack}>
      <form onSubmit={submit} className="space-y-4">
        <Field label="Full Name">
          <input required value={name} onChange={e => setName(e.target.value)} placeholder="Aarav Mehta" className={inputCls} />
        </Field>
        <Field label="Email">
          <input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" className={inputCls} />
        </Field>
        <Field label="Password">
          <input required type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className={inputCls} />
        </Field>
        <Field label="Monthly Shopping Budget (₹)">
          <input type="number" min="0" value={budget} onChange={e => setBudget(e.target.value)} className={inputCls} />
        </Field>
        <Button type="submit" className="w-full" icon={ArrowRight}>Create Account</Button>
      </form>
      <p className="text-center text-sm text-ink-soft mt-6">
        Already have an account? <button onClick={onGoLogin} className="font-semibold text-signal hover:underline">Log in</button>
      </p>
    </AuthShell>
  );
}

function ForgotPasswordPage({ onBack, onGoLogin }) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const submit = (e) => { e.preventDefault(); setSent(true); };
  return (
    <AuthShell title="Reset your password" subtitle="We'll send a reset link to your email." onBack={onBack}>
      {sent ? (
        <div className="text-center py-4">
          <CheckCircle2 className="w-10 h-10 text-signal mx-auto mb-3" />
          <p className="text-sm text-ink-soft mb-6">If an account exists for that email, a reset link has been sent.</p>
          <Button variant="secondary" className="w-full" onClick={onGoLogin}>Back to Log In</Button>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <Field label="Email">
            <input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" className={inputCls} />
          </Field>
          <Button type="submit" className="w-full" icon={Mail}>Send Reset Link</Button>
        </form>
      )}
    </AuthShell>
  );
}

/* =========================================================================
   APP SHELL: SIDEBAR / MOBILE HEADER / MOBILE DRAWER
   ========================================================================= */
function NavList({ view, setView, onLogout, onClose }) {
  return (
    <>
      <div className="flex-1 overflow-y-auto py-2">
        <p className="px-4 pt-2 pb-2 text-xs font-bold tracking-widest text-ink-faint uppercase">Menu</p>
        {NAV_ITEMS.map(item => {
          const active = view === item.key;
          return (
            <button
              key={item.key}
              onClick={() => { setView(item.key); onClose && onClose(); }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-semibold transition-all duration-150 relative"
              style={{ color: active ? 'var(--signal)' : 'var(--ink-soft)' }}
            >
              {active && <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-signal" />}
              <span className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors" style={{ background: active ? 'var(--signal-soft)' : 'transparent' }}>
                <item.icon style={{ width: 18, height: 18 }} />
              </span>
              {item.label}
            </button>
          );
        })}
      </div>
      <div className="p-4 border-t border-line">
        <button onClick={onLogout} className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-ink-soft hover:bg-paper-alt transition-colors">
          <LogOut className="w-4 h-4" /> Log Out
        </button>
      </div>
    </>
  );
}

function Sidebar({ view, setView, onLogout }) {
  return (
    <aside className="hidden md:flex flex-col w-64 flex-shrink-0 bg-white border-r border-line" style={{ height: '100vh', position: 'sticky', top: 0 }}>
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-line">
        <div className="w-9 h-9 rounded-xl grad-signal flex items-center justify-center shadow-sm"><Receipt className="w-5 h-5 text-white" /></div>
        <span className="font-display font-bold text-ink text-sm leading-tight">SmartReceipt<br /><span className="text-signal">AI</span></span>
      </div>
      <NavList view={view} setView={setView} onLogout={onLogout} />
    </aside>
  );
}

function MobileDrawer({ open, onClose, view, setView, onLogout }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-40 md:hidden">
      <div className="absolute inset-0" style={{ background: 'rgba(15,23,20,0.45)' }} onClick={onClose} />
      <div className="absolute left-0 top-0 bottom-0 w-72 bg-white flex flex-col sr-slideInLeft" style={{ boxShadow: '10px 0 30px rgba(0,0,0,0.15)' }}>
        <div className="flex items-center justify-between px-5 py-5 border-b border-line">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl grad-signal flex items-center justify-center"><Receipt className="w-5 h-5 text-white" /></div>
            <span className="font-display font-bold text-ink text-sm">SmartReceipt AI</span>
          </div>
          <button onClick={onClose}><X className="w-5 h-5 text-ink-soft" /></button>
        </div>
        <NavList view={view} setView={setView} onLogout={onLogout} onClose={onClose} />
      </div>
    </div>
  );
}

function Header({ user, onMenuClick, onScanClick, onNavProfile }) {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-line" style={{ backdropFilter: 'blur(6px)' }}>
      <div className="flex items-center justify-between gap-4 px-4 md:px-8 py-3.5">
        <button onClick={onMenuClick} className="md:hidden p-2 -ml-2 text-ink-soft"><Menu className="w-5 h-5" /></button>
        <div className="hidden md:flex items-center gap-2 flex-1 max-w-sm bg-paper-alt rounded-xl px-3.5 py-2">
          <Search className="w-4 h-4 text-ink-faint" />
          <input placeholder="Search purchases, shops, items…" className="bg-transparent text-sm flex-1 outline-none text-ink placeholder:text-ink-faint" />
        </div>
        <div className="flex items-center gap-2 md:gap-3 ml-auto">
          <Button size="sm" icon={Camera} onClick={onScanClick} className="hidden sm:inline-flex">Scan Receipt</Button>
          <Button size="sm" icon={Camera} onClick={onScanClick} className="sm:hidden px-3" />
          <button className="w-9 h-9 rounded-full bg-paper-alt flex items-center justify-center text-ink-soft relative">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full" style={{ background: 'var(--rose)' }} />
          </button>
          <button onClick={onNavProfile} className="w-9 h-9 rounded-full grad-signal flex items-center justify-center text-white text-sm font-bold font-display">
            {user?.avatarInitial || 'U'}
          </button>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   DASHBOARD
   ========================================================================= */
function DashboardPage({ analytics, budgets, receipts, user, setView, openReport, onScanClick }) {
  const remaining = Math.max(budgets.total - analytics.totalThisMonth, 0);
  const categoryChartData = Object.entries(analytics.categoryTotals)
    .filter(([, v]) => v > 0)
    .map(([k, v]) => ({ name: CATEGORIES[k].label, value: v, color: CATEGORIES[k].color }));
  const topItemsData = analytics.freqList.slice(0, 5).map(f => ({ name: f.name, count: f.count }));
  const healthData = [
    { name: 'Healthy', value: analytics.health.green, color: '#0F7B6C' },
    { name: 'Limit', value: analytics.health.yellow, color: '#E8A33D' },
    { name: 'Less Healthy', value: analytics.health.red, color: '#E23B6E' },
  ].filter(d => d.value > 0);
  const recentReceipts = receipts.slice().sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 4);

  return (
    <div>
      <PageHeader
        title={`Welcome back, ${user.name.split(' ')[0]}`}
        subtitle="Here's how your shopping and spending looks this month."
        action={<Button icon={Camera} onClick={onScanClick}>Scan New Receipt</Button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Spending" value={analytics.totalThisMonth} icon={Wallet} accent="signal" trend={analytics.changePct} />
        <StatCard label="Monthly Budget" value={budgets.total} icon={Target} accent="violet" />
        <StatCard label="Remaining" value={remaining} icon={ShieldCheck} accent={remaining < budgets.total * 0.15 ? 'rose' : 'signal'} />
        <StatCard label="Receipts" value={analytics.totalReceipts} isCurrency={false} icon={Receipt} accent="amber" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-2xl border border-line p-5 sr-card-hover">
          <p className="text-xs font-semibold text-ink-faint uppercase tracking-wide mb-2">Most Purchased Category</p>
          {analytics.mostPurchasedCategoryEntry && analytics.mostPurchasedCategoryEntry[1] > 0 ? (
            <div className="flex items-center gap-2"><CategoryBadge catKey={analytics.mostPurchasedCategoryEntry[0]} /><span className="font-mono-num text-sm text-ink-soft">{formatINR(analytics.mostPurchasedCategoryEntry[1])}</span></div>
          ) : <p className="text-sm text-ink-faint">No purchases yet</p>}
        </div>
        <div className="bg-white rounded-2xl border border-line p-5 sr-card-hover">
          <p className="text-xs font-semibold text-ink-faint uppercase tracking-wide mb-2">Most Frequent Item</p>
          {analytics.mostFrequentItem ? (
            <div className="flex items-center justify-between"><span className="font-display font-bold text-ink">{analytics.mostFrequentItem.name}</span><span className="text-xs font-semibold text-ink-soft">{analytics.mostFrequentItem.count}x this month</span></div>
          ) : <p className="text-sm text-ink-faint">No purchases yet</p>}
        </div>
        <div className="bg-white rounded-2xl border border-line p-5 sr-card-hover">
          <p className="text-xs font-semibold text-ink-faint uppercase tracking-wide mb-2">Health Summary</p>
          <div className="flex items-center gap-3 text-sm">
            <span style={{ color: '#0F7B6C' }} className="font-bold">{analytics.health.green} 🟢</span>
            <span style={{ color: '#B7791F' }} className="font-bold">{analytics.health.yellow} 🟡</span>
            <span style={{ color: '#C21A52' }} className="font-bold">{analytics.health.red} 🔴</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-line p-5">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-display font-bold text-ink">Monthly Expense Trend</h3>
            <TrendingUp className="w-4 h-4 text-signal" />
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={analytics.monthlyTrend}>
              <defs>
                <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0F7B6C" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#0F7B6C" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EEF1EE" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9AA39C' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9AA39C' }} tickFormatter={(v) => `₹${Math.round(v / 1000)}k`} />
              <Tooltip formatter={(v) => formatINR(v)} contentStyle={{ borderRadius: 12, border: '1px solid #E3E8E3' }} />
              <Area type="monotone" dataKey="amount" stroke="#0F7B6C" strokeWidth={3} fill="url(#trendGradient)" isAnimationActive animationDuration={900} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-2xl border border-line p-5">
          <h3 className="font-display font-bold text-ink mb-2">Category-wise Expense</h3>
          {categoryChartData.length ? (
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={categoryChartData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={48} outerRadius={78} paddingAngle={2} isAnimationActive animationDuration={800}>
                  {categoryChartData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(v) => formatINR(v)} />
              </PieChart>
            </ResponsiveContainer>
          ) : <EmptyState icon={PieChartIcon} title="No data yet" subtitle="Add a receipt to see your category breakdown." />}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-line p-5">
          <h3 className="font-display font-bold text-ink mb-2">Purchase Frequency (Top Items)</h3>
          {topItemsData.length ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={topItemsData} layout="vertical" margin={{ left: 10, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#EEF1EE" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9AA39C' }} allowDecimals={false} />
                <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} width={90} tick={{ fontSize: 12, fill: '#334155' }} />
                <Tooltip />
                <Bar dataKey="count" radius={[0, 8, 8, 0]} fill="#0F7B6C" isAnimationActive animationDuration={800} />
              </BarChart>
            </ResponsiveContainer>
          ) : <EmptyState icon={BarChart3} title="No purchases yet" subtitle="Frequency insights will appear once you add receipts." />}
        </div>
        <div className="bg-white rounded-2xl border border-line p-5">
          <h3 className="font-display font-bold text-ink mb-2">Healthy vs Limit Items</h3>
          {healthData.length ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={healthData} dataKey="value" nameKey="name" innerRadius={44} outerRadius={72} paddingAngle={3}>
                  {healthData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : <EmptyState icon={Activity} title="No food data yet" subtitle="Health insights appear from grocery & food items." />}
          <button onClick={() => setView('health')} className="text-xs font-semibold text-signal hover:underline w-full text-center mt-1">View full health analysis →</button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-line p-5 mb-6">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-display font-bold text-ink">Smart Monthly Report</h3>
          <Button size="sm" variant="secondary" icon={FileText} onClick={openReport}>View Full Report</Button>
        </div>
        <p className="text-sm text-ink-soft">Top category, most frequent item, budget usage, and a plain-language summary of your month — all in one place.</p>
      </div>

      <div className="bg-white rounded-2xl border border-line p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-bold text-ink">Recent Receipts</h3>
          <button onClick={() => setView('receipts')} className="text-xs font-semibold text-signal hover:underline flex items-center gap-1">View all <ChevronRight className="w-3.5 h-3.5" /></button>
        </div>
        {recentReceipts.length ? (
          <div className="space-y-3">
            {recentReceipts.map((r, idx) => (
              <div key={r.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-paper-alt transition-colors sr-animate-fadeInUp" style={{ animationDelay: `${idx * 60}ms` }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-signal-soft flex items-center justify-center"><Receipt className="w-4.5 h-4.5 text-signal" style={{ width: 18, height: 18 }} /></div>
                  <div>
                    <p className="font-semibold text-sm text-ink">{r.shopName}</p>
                    <p className="text-xs text-ink-faint">{formatDate(r.date)} · {r.items.length} items</p>
                  </div>
                </div>
                <span className="font-mono-num font-bold text-sm text-ink">{formatINR(r.grandTotal)}</span>
              </div>
            ))}
          </div>
        ) : <EmptyState title="No receipts yet" subtitle="Scan your first bill to start seeing insights here." actionLabel="Scan Receipt" onAction={onScanClick} />}
      </div>
    </div>
  );
}

/* =========================================================================
   UPLOAD / OCR PAGE
   ========================================================================= */
const SCAN_STEPS = ['Uploading image', 'Detecting text regions', 'Extracting items & prices', 'Categorizing products'];
const BLANK_FORM = () => ({
  shopName: '', shopAddress: '', date: new Date().toISOString().slice(0, 10), receiptNumber: '',
  items: [{ id: uid('itm'), name: '', qty: 1, unitPrice: 0, total: 0, category: 'other', health: null }],
  tax: 0,
});

function UploadPage({ onSave, onCancel, editingReceipt }) {
  const [mode, setMode] = useState(editingReceipt ? 'form' : 'choose');
  const [dragOver, setDragOver] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [isPdf, setIsPdf] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [form, setForm] = useState(() => editingReceipt ? {
    shopName: editingReceipt.shopName, shopAddress: editingReceipt.shopAddress, date: editingReceipt.date,
    receiptNumber: editingReceipt.receiptNumber, items: editingReceipt.items.map(i => ({ ...i })), tax: editingReceipt.tax,
  } : BLANK_FORM());
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const runScanSequence = () => {
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setScanStep(i);
      if (i >= SCAN_STEPS.length) {
        clearInterval(interval);
        setTimeout(() => { setForm(generateMockOCRResult()); setMode('form'); }, 450);
      }
    }, 600);
  };

  const handleFile = (file) => {
    if (!file) return;
    if (file.type === 'application/pdf') {
      setIsPdf(true); setImagePreview(null);
    } else {
      setIsPdf(false);
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
    }
    setMode('scanning'); setScanStep(0); runScanSequence();
  };

  const update = (key, val) => setForm(f => ({ ...f, [key]: val }));
  const updateItem = (idx, key, val) => setForm(f => {
    const items = f.items.map((it, i) => {
      if (i !== idx) return it;
      const next = { ...it, [key]: val };
      if (key === 'name') { next.category = categorizeItem(val); next.health = getHealthInfo(val, next.category); }
      if (key === 'category') { next.health = getHealthInfo(next.name, val); }
      return next;
    });
    return { ...f, items };
  });
  const addItemRow = () => setForm(f => ({ ...f, items: [...f.items, { id: uid('itm'), name: '', qty: 1, unitPrice: 0, total: 0, category: 'other', health: null }] }));
  const removeItemRow = (idx) => setForm(f => ({ ...f, items: f.items.filter((_, i) => i !== idx) }));

  const subtotal = form.items.reduce((s, i) => s + (Number(i.qty) || 0) * (Number(i.unitPrice) || 0), 0);
  const grandTotal = subtotal + (Number(form.tax) || 0);

  const handleSave = () => {
    const items = form.items.filter(i => i.name.trim()).map(i => ({
      ...i, qty: Number(i.qty) || 0, unitPrice: Number(i.unitPrice) || 0, total: (Number(i.qty) || 0) * (Number(i.unitPrice) || 0),
    }));
    onSave({ shopName: form.shopName || 'Unnamed Shop', shopAddress: form.shopAddress, date: form.date,
      receiptNumber: form.receiptNumber || `RCPT-${Math.floor(10000 + Math.random() * 89999)}`,
      items, tax: Number(form.tax) || 0, grandTotal: items.reduce((s, i) => s + i.total, 0) + (Number(form.tax) || 0) }, editingReceipt?.id);
  };

  return (
    <div>
      <PageHeader title={editingReceipt ? 'Edit Receipt' : 'Scan / Add Receipt'} subtitle={editingReceipt ? 'Update the details below.' : 'Upload a bill or enter it manually — OCR results are always editable.'} />

      <input ref={fileInputRef} type="file" accept="image/jpeg,image/jpg,image/png,application/pdf" className="hidden" onChange={e => handleFile(e.target.files[0])} />
      <input ref={cameraInputRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={e => handleFile(e.target.files[0])} />

      {mode === 'choose' && (
        <div className="max-w-2xl mx-auto">
          <div
            onDragOver={e => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={e => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]); }}
            onClick={() => fileInputRef.current?.click()}
            className="cursor-pointer rounded-3xl border-2 flex flex-col items-center justify-center text-center p-12 transition-all duration-300"
            style={{ borderStyle: 'dashed', borderColor: dragOver ? 'var(--signal)' : 'var(--line-strong)', background: dragOver ? 'var(--signal-soft)' : 'var(--white)' }}
          >
            <div className="w-16 h-16 rounded-2xl grad-signal flex items-center justify-center mb-4 shadow-lg sr-float">
              <Upload className="w-7 h-7 text-white" />
            </div>
            <p className="font-display font-bold text-ink mb-1">Drag &amp; drop your receipt here</p>
            <p className="text-sm text-ink-soft mb-5">or click to browse · JPG, PNG, PDF</p>
            <div className="flex gap-3 flex-wrap justify-center">
              <Button variant="secondary" size="sm" icon={Upload} onClick={e => { e.stopPropagation(); fileInputRef.current?.click(); }}>Browse Files</Button>
              <Button variant="secondary" size="sm" icon={Camera} onClick={e => { e.stopPropagation(); cameraInputRef.current?.click(); }}>Take Photo</Button>
            </div>
          </div>
          <div className="text-center mt-5">
            <button className="text-sm font-semibold text-signal hover:underline" onClick={() => { setForm(BLANK_FORM()); setMode('form'); }}>✍ Enter Bill Manually instead</button>
          </div>
        </div>
      )}

      {mode === 'scanning' && (
        <div className="max-w-lg mx-auto bg-white rounded-3xl border border-line p-6">
          <div className="relative rounded-2xl overflow-hidden border border-line" style={{ height: 260, background: 'var(--paper-alt)' }}>
            {imagePreview ? (
              <img src={imagePreview} alt="Receipt preview" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-ink-faint">
                <FileText className="w-10 h-10" /> <span className="text-xs font-semibold">PDF Receipt</span>
              </div>
            )}
            <div className="sr-scanline" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(15,123,108,0.08), rgba(15,123,108,0.02))' }} />
          </div>
          <div className="mt-6 space-y-3">
            {SCAN_STEPS.map((s, idx) => (
              <div key={s} className="flex items-center gap-3">
                {idx < scanStep ? <CheckCircle2 className="w-5 h-5 text-signal" /> : idx === scanStep ? <Loader2 className="w-5 h-5 text-signal animate-spin" /> : <div className="w-5 h-5 rounded-full border-2 border-line" />}
                <span className="text-sm" style={{ color: idx <= scanStep ? 'var(--ink)' : 'var(--ink-faint)', fontWeight: idx <= scanStep ? 600 : 400 }}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {mode === 'form' && (
        <div className="bg-white rounded-3xl border border-line p-5 md:p-8">
          {!editingReceipt && (
            <div className="flex items-center gap-2 mb-6 rounded-xl px-4 py-2.5 text-sm font-medium w-fit bg-signal-soft text-signal">
              <CheckCircle2 className="w-4 h-4" /> Extraction complete — please review and correct any details before saving.
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <Field label="Shop Name"><input value={form.shopName} onChange={e => update('shopName', e.target.value)} className={inputCls} placeholder="e.g. ABC Supermarket" /></Field>
            <Field label="Shop Address"><input value={form.shopAddress} onChange={e => update('shopAddress', e.target.value)} className={inputCls} placeholder="e.g. MG Road" /></Field>
            <Field label="Date"><input type="date" value={form.date} onChange={e => update('date', e.target.value)} className={inputCls} /></Field>
            <Field label="Receipt Number"><input value={form.receiptNumber} onChange={e => update('receiptNumber', e.target.value)} className={inputCls} placeholder="RCPT-00000" /></Field>
          </div>

          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-display font-bold text-ink">Items</h3>
            <Button size="sm" variant="secondary" icon={Plus} onClick={addItemRow}>Add Item</Button>
          </div>
          <div className="hidden md:grid gap-2 px-3 mb-1.5 text-xs font-semibold text-ink-faint uppercase tracking-wide" style={{ gridTemplateColumns: '2fr 0.6fr 0.9fr 0.9fr 1.4fr auto' }}>
            <span>Item</span><span>Qty</span><span>Price</span><span>Total</span><span>Category</span><span></span>
          </div>
          <div className="space-y-2.5 mb-6">
            {form.items.map((item, idx) => (
              <div key={item.id} className="grid gap-2 items-center p-3 rounded-2xl" style={{ background: 'var(--paper-alt)', gridTemplateColumns: '2fr 0.6fr 0.9fr 0.9fr 1.4fr auto' }}>
                <input placeholder="Item name" value={item.name} onChange={e => updateItem(idx, 'name', e.target.value)} className={inputClsSm} />
                <input type="number" min="1" value={item.qty} onChange={e => updateItem(idx, 'qty', e.target.value)} className={inputClsSm} />
                <input type="number" min="0" value={item.unitPrice} onChange={e => updateItem(idx, 'unitPrice', e.target.value)} className={inputClsSm} />
                <div className="text-sm font-semibold font-mono-num text-ink px-1">{formatINR((Number(item.qty) || 0) * (Number(item.unitPrice) || 0))}</div>
                <select value={item.category} onChange={e => updateItem(idx, 'category', e.target.value)} className={inputClsSm}>
                  {Object.values(CATEGORIES).map(c => <option key={c.key} value={c.key}>{c.emoji} {c.label}</option>)}
                </select>
                <button onClick={() => removeItemRow(idx)} className="text-ink-faint hover:text-rose-c p-2" style={{ color: 'var(--ink-faint)' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--rose)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--ink-faint)'}>
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex justify-end mb-6">
            <div className="w-full md:w-72 space-y-2 rounded-2xl p-4" style={{ background: 'var(--paper-alt)' }}>
              <div className="flex justify-between text-sm text-ink-soft"><span>Subtotal</span><span className="font-mono-num">{formatINR(subtotal)}</span></div>
              <div className="flex justify-between text-sm text-ink-soft items-center">
                <span>Tax</span>
                <input type="number" min="0" value={form.tax} onChange={e => update('tax', e.target.value)} className="w-24 text-right px-2 py-1 rounded-lg border border-line text-sm font-mono-num" />
              </div>
              <div className="flex justify-between font-bold text-ink pt-2 border-t border-line"><span>Grand Total</span><span className="font-mono-num">{formatINR(grandTotal)}</span></div>
            </div>
          </div>

          <div className="flex gap-3 justify-end">
            <Button variant="ghost" onClick={onCancel}>Cancel</Button>
            <Button icon={Check} onClick={handleSave}>Save Receipt</Button>
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================================
   RECEIPTS HISTORY + DETAIL / DELETE MODALS
   ========================================================================= */
function ReceiptDetailModal({ receipt, onClose, onEdit, onDelete, onDownload }) {
  if (!receipt) return null;
  const healthCounts = { green: 0, yellow: 0, red: 0 };
  receipt.items.forEach(i => { if (i.health) healthCounts[i.health.status]++; });
  return (
    <Modal open={!!receipt} onClose={onClose} maxWidth="30rem">
      <div className="p-1">
        <div className="receipt-card rounded-t-2xl p-6 pb-10 relative" style={{ clipPath: RECEIPT_EDGE_CLIP }}>
          <button onClick={onClose} className="absolute right-4 top-4 text-ink-faint hover:text-ink"><X className="w-5 h-5" /></button>
          <p className="font-display font-extrabold text-lg text-ink pr-8">{receipt.shopName}</p>
          <p className="text-xs text-ink-faint mb-1">{receipt.shopAddress}</p>
          <p className="text-xs text-ink-faint mb-4">{formatDate(receipt.date)} · {receipt.receiptNumber}</p>
          <div className="receipt-perforation pt-3 space-y-2 font-mono-num text-sm">
            {receipt.items.map(i => (
              <div key={i.id} className="flex justify-between gap-3">
                <span className="flex-1">{i.name} x{i.qty}</span>
                <span>{formatINR(i.total)}</span>
              </div>
            ))}
            <div className="flex justify-between pt-1 text-ink-soft"><span>Tax</span><span>{formatINR(receipt.tax)}</span></div>
            <div className="flex justify-between font-bold pt-1.5 border-t border-line"><span>GRAND TOTAL</span><span>{formatINR(receipt.grandTotal)}</span></div>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-4">
            {[...new Set(receipt.items.map(i => i.category))].map(c => <CategoryBadge key={c} catKey={c} />)}
          </div>
          {(healthCounts.green + healthCounts.yellow + healthCounts.red) > 0 && (
            <p className="text-xs text-ink-faint mt-3">Health: {healthCounts.green} 🟢 · {healthCounts.yellow} 🟡 · {healthCounts.red} 🔴</p>
          )}
        </div>
        <div className="pt-3 pb-2"><Barcode height={20} /></div>
        <div className="flex gap-2 px-4 pb-4 flex-wrap">
          <Button size="sm" variant="secondary" icon={Pencil} onClick={() => onEdit(receipt)}>Edit</Button>
          <Button size="sm" variant="secondary" icon={Download} onClick={() => onDownload(receipt)}>Download</Button>
          <Button size="sm" variant="secondary" icon={Printer} onClick={() => window.print()}>Print</Button>
          <Button size="sm" variant="danger" icon={Trash2} onClick={() => onDelete(receipt.id)} className="ml-auto">Delete</Button>
        </div>
      </div>
    </Modal>
  );
}

function ConfirmDeleteModal({ open, onCancel, onConfirm }) {
  return (
    <Modal open={open} onClose={onCancel} maxWidth="24rem">
      <div className="p-6 text-center">
        <div className="w-12 h-12 rounded-2xl bg-rose-soft flex items-center justify-center mx-auto mb-4"><AlertTriangle className="w-6 h-6" style={{ color: 'var(--rose)' }} /></div>
        <h3 className="font-display font-bold text-ink mb-1.5">Delete this receipt?</h3>
        <p className="text-sm text-ink-soft mb-6">This can't be undone. Your dashboard and reports will update immediately.</p>
        <div className="flex gap-3">
          <Button variant="secondary" className="flex-1" onClick={onCancel}>Cancel</Button>
          <Button variant="danger" className="flex-1" onClick={onConfirm}>Delete</Button>
        </div>
      </div>
    </Modal>
  );
}

function ReceiptsPage({ receipts, onView, onEdit, onAskDelete, onDownload, onScanClick }) {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const filtered = useMemo(() => {
    let list = receipts.filter(r => {
      const q = query.trim().toLowerCase();
      if (!q) return true;
      const inShop = r.shopName.toLowerCase().includes(q);
      const inItem = r.items.some(i => i.name.toLowerCase().includes(q));
      return inShop || inItem;
    });
    if (categoryFilter !== 'all') list = list.filter(r => r.items.some(i => i.category === categoryFilter));
    list = list.slice().sort((a, b) => sortBy === 'newest' ? new Date(b.date) - new Date(a.date) : sortBy === 'oldest' ? new Date(a.date) - new Date(b.date) : b.grandTotal - a.grandTotal);
    return list;
  }, [receipts, query, categoryFilter, sortBy]);

  return (
    <div>
      <PageHeader title="Receipts" subtitle={`${receipts.length} receipt${receipts.length === 1 ? '' : 's'} saved`} action={<Button icon={Camera} onClick={onScanClick}>Scan Receipt</Button>} />

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex items-center gap-2 flex-1 bg-white border border-line rounded-xl px-3.5 py-2.5">
          <Search className="w-4 h-4 text-ink-faint flex-shrink-0" />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder='Try "shampoo" or "how much on clothes"' className="bg-transparent text-sm flex-1 outline-none text-ink placeholder:text-ink-faint" />
        </div>
        <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)} className={`${inputClsSm} sm:w-56`}>
          <option value="all">All Categories</option>
          {Object.values(CATEGORIES).map(c => <option key={c.key} value={c.key}>{c.emoji} {c.label}</option>)}
        </select>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)} className={`${inputClsSm} sm:w-44`}>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="highest">Highest total</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title={receipts.length === 0 ? 'No receipts yet' : 'No matches found'} subtitle={receipts.length === 0 ? 'Scan or manually add your first bill to get started.' : 'Try a different search term or filter.'} actionLabel={receipts.length === 0 ? 'Scan Receipt' : undefined} onAction={onScanClick} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((r, idx) => {
            const healthCounts = { green: 0, yellow: 0, red: 0 };
            r.items.forEach(i => { if (i.health) healthCounts[i.health.status]++; });
            const cats = [...new Set(r.items.map(i => i.category))].slice(0, 2);
            return (
              <div key={r.id} className="bg-white rounded-2xl border border-line p-5 sr-card-hover sr-animate-fadeInUp cursor-pointer" style={{ animationDelay: `${idx * 50}ms` }} onClick={() => onView(r)}>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-display font-bold text-ink">{r.shopName}</p>
                    <p className="text-xs text-ink-faint">{formatDate(r.date)}</p>
                  </div>
                  <span className="font-mono-num font-extrabold text-ink">{formatINR(r.grandTotal)}</span>
                </div>
                <p className="text-xs text-ink-soft mb-3">{r.items.length} item{r.items.length === 1 ? '' : 's'}</p>
                <div className="flex flex-wrap gap-1.5 mb-3">{cats.map(c => <CategoryBadge key={c} catKey={c} />)}</div>
                {(healthCounts.green + healthCounts.yellow + healthCounts.red) > 0 && (
                  <p className="text-xs text-ink-faint mb-3">🟢{healthCounts.green} 🟡{healthCounts.yellow} 🔴{healthCounts.red}</p>
                )}
                <div className="flex gap-1.5 pt-3 border-t border-line" onClick={e => e.stopPropagation()}>
                  <button onClick={() => onView(r)} className="p-1.5 rounded-lg hover:bg-paper-alt text-ink-soft" title="View"><Eye className="w-4 h-4" /></button>
                  <button onClick={() => onEdit(r)} className="p-1.5 rounded-lg hover:bg-paper-alt text-ink-soft" title="Edit"><Pencil className="w-4 h-4" /></button>
                  <button onClick={() => onDownload(r)} className="p-1.5 rounded-lg hover:bg-paper-alt text-ink-soft" title="Download"><Download className="w-4 h-4" /></button>
                  <button onClick={() => onAskDelete(r.id)} className="p-1.5 rounded-lg hover:bg-rose-soft ml-auto" style={{ color: 'var(--rose)' }} title="Delete"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* =========================================================================
   PURCHASE HISTORY (FREQUENCY) PAGE
   ========================================================================= */
function PurchaseHistoryPage({ analytics }) {
  const rows = analytics.freqList;
  return (
    <div>
      <PageHeader title="Purchase History" subtitle="How often you buy each item this month, and how that compares to last month." />

      {analytics.frequentAlerts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
          {analytics.frequentAlerts.map((item, idx) => (
            <div key={item.name} className="rounded-2xl p-4 flex items-start gap-3 bg-amber-soft sr-animate-fadeInUp" style={{ animationDelay: `${idx * 60}ms` }}>
              <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: 'var(--amber)' }} />
              <div>
                <p className="font-semibold text-sm text-ink">⚠ Frequently Purchased</p>
                <p className="text-sm text-ink-soft">You purchased <strong>{item.name}</strong> {item.count} times this month. Consider checking your purchase frequency.</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="bg-white rounded-2xl border border-line overflow-hidden">
        <div className="hidden md:grid px-5 py-3 text-xs font-semibold text-ink-faint uppercase tracking-wide border-b border-line" style={{ gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr' }}>
          <span>Item</span><span>Category</span><span>This Month</span><span>Last Month</span><span>Spent</span>
        </div>
        {rows.length === 0 ? (
          <EmptyState icon={History} title="No purchase history yet" subtitle="Once you add receipts, item-level frequency will show up here." />
        ) : rows.map((item, idx) => {
          const lastCount = analytics.freqLast[item.name.toLowerCase()] || 0;
          const diff = item.count - lastCount;
          return (
            <div key={item.name} className="grid grid-cols-2 md:grid-cols-5 gap-2 px-5 py-3.5 items-center border-b border-line last:border-0 sr-animate-fadeInUp" style={{ animationDelay: `${idx * 30}ms` }}>
              <span className="font-semibold text-sm text-ink col-span-2 md:col-span-1">{item.name}</span>
              <span className="hidden md:block"><CategoryBadge catKey={item.category} /></span>
              <span className="text-sm font-mono-num text-ink">{item.count}x{item.count >= 5 && <span className="ml-1" style={{ color: 'var(--amber)' }}>⚠</span>}</span>
              <span className="text-sm font-mono-num text-ink-soft flex items-center gap-1">
                {lastCount}x {diff !== 0 && (diff > 0 ? <TrendingUp className="w-3 h-3" style={{ color: 'var(--rose)' }} /> : <TrendingDown className="w-3 h-3" style={{ color: 'var(--signal)' }} />)}
              </span>
              <span className="text-sm font-mono-num font-semibold text-ink">{formatINR(item.spent)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================================
   EXPENSES PAGE
   ========================================================================= */
function ExpensesPage({ analytics }) {
  const [period, setPeriod] = useState('month');
  const categoryChartData = Object.entries(analytics.categoryTotals).filter(([, v]) => v > 0).map(([k, v]) => ({ name: CATEGORIES[k].label, value: v, color: CATEGORIES[k].color }));
  const total = analytics.totalThisMonth;

  return (
    <div>
      <PageHeader title="Expenses" subtitle="Analyze your spending by day, week, month, year, category and product." />

      <div className="flex gap-2 mb-6 flex-wrap">
        {['day', 'week', 'month', 'year'].map(p => (
          <button key={p} onClick={() => setPeriod(p)} className="px-4 py-2 rounded-full text-sm font-semibold border transition-all capitalize"
            style={p === period ? { background: 'var(--signal)', color: 'white', borderColor: 'var(--signal)' } : { background: 'white', color: 'var(--ink-soft)', borderColor: 'var(--line)' }}>
            {p}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-line p-6 mb-6">
        <p className="text-sm text-ink-soft mb-1">This {period === 'day' ? "day's" : period}, you spent</p>
        <p className="text-3xl font-extrabold font-display text-ink mb-2">{formatINR(total)}</p>
        {analytics.changePct != null && (
          <p className="text-sm font-semibold flex items-center gap-1" style={{ color: analytics.changePct >= 0 ? 'var(--rose)' : 'var(--signal)' }}>
            {analytics.changePct >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
            Your spending {analytics.changePct >= 0 ? 'increased' : 'decreased'} by {Math.abs(analytics.changePct)}% compared with last month.
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-2xl border border-line p-5">
          <h3 className="font-display font-bold text-ink mb-3">Spending by Category</h3>
          <div className="space-y-3">
            {categoryChartData.sort((a, b) => b.value - a.value).map(c => (
              <div key={c.name}>
                <div className="flex justify-between text-sm mb-1"><span className="font-medium text-ink">{c.name}</span><span className="font-mono-num font-semibold text-ink">{formatINR(c.value)}</span></div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--paper-alt)' }}>
                  <div className="h-full rounded-full transition-all duration-700" style={{ width: `${total > 0 ? (c.value / total) * 100 : 0}%`, background: c.color }} />
                </div>
              </div>
            ))}
            {categoryChartData.length === 0 && <p className="text-sm text-ink-faint">No spending recorded yet.</p>}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-line p-5">
          <h3 className="font-display font-bold text-ink mb-2">6-Month Trend</h3>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={analytics.monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EEF1EE" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9AA39C' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9AA39C' }} tickFormatter={(v) => `₹${Math.round(v / 1000)}k`} />
              <Tooltip formatter={(v) => formatINR(v)} contentStyle={{ borderRadius: 12, border: '1px solid #E3E8E3' }} />
              <Line type="monotone" dataKey="amount" stroke="#7C5CFC" strokeWidth={3} dot={{ r: 4, fill: '#7C5CFC' }} isAnimationActive animationDuration={900} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-line p-5">
        <h3 className="font-display font-bold text-ink mb-3">Top Products by Spend</h3>
        <div className="space-y-2">
          {analytics.freqList.slice(0, 8).sort((a, b) => b.spent - a.spent).map(item => (
            <div key={item.name} className="flex items-center justify-between py-2 border-b border-line last:border-0">
              <div className="flex items-center gap-2"><CategoryBadge catKey={item.category} /><span className="text-sm font-medium text-ink">{item.name}</span></div>
              <span className="font-mono-num font-semibold text-sm text-ink">{formatINR(item.spent)}</span>
            </div>
          ))}
          {analytics.freqList.length === 0 && <p className="text-sm text-ink-faint">No products purchased yet.</p>}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   HEALTH ANALYSIS PAGE
   ========================================================================= */
function HealthPage({ analytics }) {
  const healthData = [
    { name: 'Healthy', value: analytics.health.green, color: '#0F7B6C' },
    { name: 'Limit', value: analytics.health.yellow, color: '#E8A33D' },
    { name: 'Less Healthy', value: analytics.health.red, color: '#E23B6E' },
  ].filter(d => d.value > 0);

  const grouped = {};
  analytics.healthItems.forEach(i => {
    const key = i.name.toLowerCase();
    if (!grouped[key]) grouped[key] = { ...i, count: 0 };
    grouped[key].count++;
  });
  const items = Object.values(grouped).sort((a, b) => (b.health?.status === 'red' ? 2 : b.health?.status === 'yellow' ? 1 : 0) - (a.health?.status === 'red' ? 2 : a.health?.status === 'yellow' ? 1 : 0));

  return (
    <div>
      <PageHeader title="Health Analysis" subtitle="General nutrition signals on the food & grocery items you buy — not medical advice." />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="md:col-span-1 bg-white rounded-2xl border border-line p-5">
          <h3 className="font-display font-bold text-ink mb-2">Summary</h3>
          {healthData.length ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={healthData} dataKey="value" nameKey="name" innerRadius={44} outerRadius={72} paddingAngle={3}>
                  {healthData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip /><Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : <p className="text-sm text-ink-faint py-10 text-center">No food/grocery data yet.</p>}
        </div>
        <div className="md:col-span-2 bg-white rounded-2xl border border-line p-5 flex flex-col justify-center gap-3">
          <div className="flex items-center gap-2 text-sm"><Info className="w-4 h-4 text-signal flex-shrink-0" /><span className="text-ink-soft">This is general nutrition information, presented for awareness — not a medical diagnosis or treatment plan.</span></div>
          <div className="grid grid-cols-3 gap-3 mt-2">
            <div className="rounded-xl p-3 text-center bg-signal-soft"><p className="text-2xl font-extrabold font-display" style={{ color: 'var(--signal)' }}>{analytics.health.green}</p><p className="text-xs text-ink-soft">🟢 Healthy</p></div>
            <div className="rounded-xl p-3 text-center bg-amber-soft"><p className="text-2xl font-extrabold font-display" style={{ color: 'var(--amber)' }}>{analytics.health.yellow}</p><p className="text-xs text-ink-soft">🟡 Limit</p></div>
            <div className="rounded-xl p-3 text-center bg-rose-soft"><p className="text-2xl font-extrabold font-display" style={{ color: 'var(--rose)' }}>{analytics.health.red}</p><p className="text-xs text-ink-soft">🔴 Less Healthy</p></div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {items.length === 0 ? (
          <EmptyState icon={Activity} title="No health data yet" subtitle="Buy or log some food & grocery items to see health insights." />
        ) : items.map((item, idx) => (
          <div key={item.name} className="bg-white rounded-2xl border border-line p-5 sr-animate-fadeInUp" style={{ animationDelay: `${idx * 40}ms` }}>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2"><span className="font-display font-bold text-ink">{item.name}</span><HealthBadge status={item.health?.status} /></div>
              <span className="text-xs font-semibold text-ink-faint">Purchased {item.count} time{item.count === 1 ? '' : 's'} this month</span>
            </div>
            <p className="text-sm text-ink-soft mb-1"><strong className="text-ink">Reason:</strong> {item.health?.reason}</p>
            {item.count >= 5 && item.health?.status !== 'green' && (
              <p className="text-sm text-ink-soft"><strong className="text-ink">Smart Note:</strong> You're purchasing this frequently. Consider reducing frequency or choosing a lighter alternative.</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   SHOPPING ANALYSIS (CLOTHING + GROCERY)
   ========================================================================= */
function ShoppingPage({ analytics, budgets }) {
  const c = analytics.clothing;
  const g = analytics.grocery;
  return (
    <div>
      <PageHeader title="Shopping Analysis" subtitle="A closer look at your clothing and grocery habits." />

      <div className="bg-white rounded-2xl border border-line p-6 mb-6">
        <div className="flex items-center gap-2 mb-4"><Shirt className="w-5 h-5" style={{ color: CATEGORIES.clothing.color }} /><h3 className="font-display font-bold text-ink text-lg">👕 Clothing Analysis</h3></div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div><p className="text-xs text-ink-faint uppercase font-semibold mb-1">This Month</p><p className="text-xl font-extrabold font-display text-ink">{formatINR(c.total)}</p></div>
          <div><p className="text-xs text-ink-faint uppercase font-semibold mb-1">Purchases</p><p className="text-xl font-extrabold font-display text-ink">{c.items.reduce((s, i) => s + i.qty, 0)}</p></div>
          <div><p className="text-xs text-ink-faint uppercase font-semibold mb-1">Most Purchased</p><p className="text-base font-bold text-ink">{c.mostPurchased ? c.mostPurchased[0] : '—'}</p></div>
          <div><p className="text-xs text-ink-faint uppercase font-semibold mb-1">Budget</p><p className="text-xl font-extrabold font-display text-ink">{formatINR(budgets.clothing)}</p></div>
        </div>
        <ProgressBar value={c.total} max={budgets.clothing} />
        {c.count > 0 && (
          <div className="mt-4 rounded-xl p-4 bg-violet-soft flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 flex-shrink-0 mt-0.5 text-violet-c" style={{ color: 'var(--violet)' }} />
            <p className="text-sm text-ink-soft"><strong className="text-ink">Smart suggestion:</strong> You already purchased {c.items.reduce((s, i) => s + i.qty, 0)} clothing item(s) this month{c.mostPurchased ? ` (mostly ${c.mostPurchased[0]})` : ''}. Consider checking your clothing budget before another purchase.</p>
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-line p-6">
        <div className="flex items-center gap-2 mb-4"><ShoppingCart className="w-5 h-5" style={{ color: CATEGORIES.grocery.color }} /><h3 className="font-display font-bold text-ink text-lg">🛒 Grocery Analysis</h3></div>
        <div className="grid grid-cols-2 gap-4 mb-5">
          <div><p className="text-xs text-ink-faint uppercase font-semibold mb-1">Est. Monthly Spend</p><p className="text-xl font-extrabold font-display text-ink">{formatINR(g.total)}</p></div>
          <div><p className="text-xs text-ink-faint uppercase font-semibold mb-1">Budget</p><p className="text-xl font-extrabold font-display text-ink">{formatINR(budgets.grocery)}</p></div>
        </div>
        <ProgressBar value={g.total} max={budgets.grocery} />
        <p className="text-xs font-semibold text-ink-faint uppercase tracking-wide mt-5 mb-2">Most Frequently Purchased</p>
        <div className="space-y-2">
          {g.top.length ? g.top.map(([name, count]) => (
            <div key={name} className="flex items-center justify-between text-sm py-1.5 border-b border-line last:border-0">
              <span className="font-medium text-ink">{name}</span>
              <span className="text-ink-soft font-mono-num">{count} time{count === 1 ? '' : 's'}</span>
            </div>
          )) : <p className="text-sm text-ink-faint">No grocery purchases yet.</p>}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   LEAFLET MAP COMPONENT (OpenStreetMap — free, no API key needed)
   ========================================================================= */
function GoogleMapEmbed({ shops, category, userLocation, selectedShop, onSelectShop }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);
  const userMarkerRef = useRef(null);
  const [mapReady, setMapReady] = useState(false);

  const CATEGORY_COLORS = {
    clothing: '#DB2777', grocery: '#0F7B6C', food: '#D97706', beauty: '#7C5CFC',
    healthProducts: '#E23B6E', electronics: '#2563EB', home: '#0D9488',
    books: '#4F46E5', other: '#6B7280',
  };

  // Wait for Leaflet to load
  useEffect(() => {
    const check = () => {
      if (window.L) setMapReady(true);
      else setTimeout(check, 200);
    };
    check();
  }, []);

  // Initialize map
  useEffect(() => {
    if (!mapReady || !mapRef.current || mapInstanceRef.current) return;

    const center = userLocation
      ? [userLocation.lat, userLocation.lng]
      : [28.6350, 77.2250];

    const map = window.L.map(mapRef.current, {
      center,
      zoom: 14,
      zoomControl: true,
      scrollWheelZoom: true,
    });

    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);

    mapInstanceRef.current = map;

    // Fix Leaflet tile rendering in dynamic containers
    setTimeout(() => map.invalidateSize(), 300);

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [mapReady]);

  // Create custom marker icon
  const createIcon = (color, emoji, size = 'large') => {
    const w = size === 'large' ? 36 : 28;
    const h = size === 'large' ? 48 : 38;
    const r = size === 'large' ? 18 : 14;
    const cr = size === 'large' ? 9 : 6;
    const fs = size === 'large' ? 14 : 11;
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
        <path d="M${r} 0C${r * 0.45} 0 0 ${r * 0.45} 0 ${r}c0 ${r * 0.7} ${r * 0.91} ${h * 0.6} ${r * 0.95} ${h * 0.62}a${r * 0.075} ${r * 0.075} 0 00${r * 0.1} 0C${r * 1.09} ${h * 0.6} ${w} ${r * 1.7} ${w} ${r} ${w} ${r * 0.45} ${r * 1.55} 0 ${r} 0z" fill="${color}"/>
        <circle cx="${r}" cy="${r}" r="${cr}" fill="white"/>
        <text x="${r}" y="${r + 4}" text-anchor="middle" font-size="${fs}">${emoji}</text>
      </svg>`;
    return window.L.divIcon({
      html: svg,
      className: '',
      iconSize: [w, h],
      iconAnchor: [w / 2, h],
      popupAnchor: [0, -h + 6],
    });
  };

  // User location marker
  useEffect(() => {
    if (!mapReady || !mapInstanceRef.current || !userLocation) return;

    if (userMarkerRef.current) {
      mapInstanceRef.current.removeLayer(userMarkerRef.current);
    }

    const userIcon = window.L.divIcon({
      html: `<div style="width:20px;height:20px;border-radius:50%;background:#4285F4;border:3px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3);"></div>`,
      className: '',
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    });

    userMarkerRef.current = window.L.marker([userLocation.lat, userLocation.lng], { icon: userIcon, zIndexOffset: 999 })
      .addTo(mapInstanceRef.current)
      .bindPopup('<strong>📍 Your Location</strong>');

    mapInstanceRef.current.setView([userLocation.lat, userLocation.lng], 14);
  }, [mapReady, userLocation]);

  // Update shop markers when shops or category changes
  useEffect(() => {
    if (!mapReady || !mapInstanceRef.current) return;

    // Clear old markers
    markersRef.current.forEach(m => mapInstanceRef.current.removeLayer(m));
    markersRef.current = [];

    const color = CATEGORY_COLORS[category] || '#6B7280';
    const catInfo = CATEGORIES[category];
    const emoji = catInfo?.emoji || '📍';
    const bounds = [];

    shops.forEach((shop) => {
      if (!shop.lat || !shop.lng) return;
      const pos = [shop.lat, shop.lng];
      bounds.push(pos);

      const icon = createIcon(color, emoji, 'large');
      const marker = window.L.marker(pos, { icon })
        .addTo(mapInstanceRef.current)
        .bindPopup(`
          <div style="font-family:'Inter',sans-serif;min-width:160px;">
            <h4 style="margin:0 0 4px;font-size:14px;font-weight:700;color:#1A1F1D;">${shop.name}</h4>
            <p style="margin:0 0 2px;font-size:12px;color:#5B655F;">📍 ${shop.address}</p>
            <p style="margin:0 0 4px;font-size:12px;color:#5B655F;">📏 ${shop.distance}</p>
            <p style="margin:0 0 6px;font-size:12px;color:#E8A33D;">⭐ ${shop.rating} (${shop.reviews} reviews)</p>
            <a href="https://www.google.com/maps/search/${encodeURIComponent(shop.name + ' ' + shop.address)}" target="_blank" rel="noopener noreferrer"
              style="font-size:12px;color:#0F7B6C;font-weight:600;text-decoration:none;">🧭 Get Directions</a>
          </div>
        `);

      marker.on('click', () => onSelectShop(shop));
      markersRef.current.push(marker);
    });

    if (userLocation) bounds.push([userLocation.lat, userLocation.lng]);

    if (bounds.length > 0) {
      mapInstanceRef.current.fitBounds(bounds, { padding: [50, 50], maxZoom: 16 });
    }
  }, [mapReady, shops, category]);

  // Pan to selected shop
  useEffect(() => {
    if (!mapReady || !mapInstanceRef.current || !selectedShop?.lat) return;
    mapInstanceRef.current.setView([selectedShop.lat, selectedShop.lng], 16, { animate: true });

    // Open the popup of the matching marker
    const marker = markersRef.current.find(m => {
      const ll = m.getLatLng();
      return Math.abs(ll.lat - selectedShop.lat) < 0.0001 && Math.abs(ll.lng - selectedShop.lng) < 0.0001;
    });
    if (marker) marker.openPopup();
  }, [mapReady, selectedShop]);

  if (!mapReady) {
    return (
      <div className="w-full rounded-2xl overflow-hidden border border-line" style={{ height: 420 }}>
        <div className="w-full h-full flex items-center justify-center bg-paper-alt">
          <Loader2 className="w-6 h-6 text-signal animate-spin" />
          <span className="ml-2 text-sm text-ink-soft">Loading map…</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full rounded-2xl overflow-hidden border border-line shadow-lg" style={{ height: 420 }}>
      <div ref={mapRef} style={{ width: '100%', height: '100%' }} />
    </div>
  );
}


/* =========================================================================
   NEARBY SHOPS PAGE
   ========================================================================= */
function NearbyShopsPage() {
  const [permission, setPermission] = useState('idle');
  const [category, setCategory] = useState('grocery');
  const [userLocation, setUserLocation] = useState(null);
  const [selectedShop, setSelectedShop] = useState(null);

  const requestLocation = () => {
    setPermission('requesting');
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({ lat: position.coords.latitude, lng: position.coords.longitude });
          setPermission('granted');
        },
        () => {
          // Fallback to default location if denied
          setUserLocation({ lat: 28.6350, lng: 77.2250 });
          setPermission('granted');
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    } else {
      setUserLocation({ lat: 28.6350, lng: 77.2250 });
      setPermission('granted');
    }
  };

  const shops = NEARBY_SHOPS[category] || [];

  return (
    <div>
      <PageHeader title="Nearby Shops" subtitle="Find shops near you based on what you need." />

      {permission !== 'granted' ? (
        <div className="bg-white rounded-3xl border border-line p-10 text-center max-w-lg mx-auto">
          <div className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4" style={{ background: 'linear-gradient(135deg,#3B82F6,var(--signal))' }}>
            <MapPin className="w-7 h-7 text-white" />
          </div>
          <h3 className="font-display font-bold text-ink mb-2">Enable location to see nearby shops</h3>
          <p className="text-sm text-ink-soft mb-6">We only use your location when you ask for shop recommendations. It's never shared or stored without your permission.</p>
          <Button icon={permission === 'requesting' ? Loader2 : Navigation} onClick={requestLocation} disabled={permission === 'requesting'}>
            {permission === 'requesting' ? 'Detecting location…' : 'Enable Location'}
          </Button>
          <div className="flex items-center justify-center gap-1.5 text-xs text-ink-faint mt-4"><ShieldCheck className="w-3.5 h-3.5" /> Your privacy is protected</div>
        </div>
      ) : (
        <>
          {/* Category filters */}
          <div className="flex gap-2 flex-wrap mb-6">
            {Object.values(CATEGORIES).map(c => (
              <button key={c.key} onClick={() => { setCategory(c.key); setSelectedShop(null); }} className="px-4 py-2 rounded-full text-sm font-semibold border transition-all"
                style={category === c.key ? { background: c.color, color: 'white', borderColor: c.color } : { background: 'white', color: 'var(--ink-soft)', borderColor: 'var(--line)' }}>
                {c.emoji} {c.label}
              </button>
            ))}
          </div>

          {/* Google Map */}
          <div className="mb-6 sr-animate-fadeInUp">
            <GoogleMapEmbed
              shops={shops}
              category={category}
              userLocation={userLocation}
              selectedShop={selectedShop}
              onSelectShop={setSelectedShop}
            />
            <div className="flex items-center gap-4 mt-3 text-xs text-ink-faint">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full inline-block" style={{ background: '#4285F4' }} /> Your location
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full inline-block" style={{ background: CATEGORIES[category]?.color || '#6B7280' }} /> {CATEGORIES[category]?.label || 'Shops'}
              </span>
            </div>
          </div>

          {/* Shop cards */}
          <h3 className="font-display font-bold text-ink mb-4 text-lg">
            {CATEGORIES[category]?.emoji} {CATEGORIES[category]?.label} shops near you
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {shops.map((shop, idx) => (
              <div key={shop.name} onClick={() => setSelectedShop(shop)}
                className="bg-white rounded-2xl border border-line p-5 sr-card-hover sr-animate-fadeInUp cursor-pointer"
                style={{
                  animationDelay: `${idx * 70}ms`,
                  ...(selectedShop?.name === shop.name ? { borderColor: CATEGORIES[category]?.color, boxShadow: `0 0 0 2px ${CATEGORIES[category]?.color}25` } : {})
                }}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-display font-bold text-ink">{shop.name}</h4>
                    <p className="text-xs text-ink-faint flex items-center gap-1 mt-0.5"><MapPin className="w-3 h-3" />{shop.address}</p>
                  </div>
                  <span className="text-xs font-bold px-2 py-1 rounded-full bg-signal-soft text-signal">{shop.distance}</span>
                </div>
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5" fill={i < Math.round(shop.rating) ? '#E8A33D' : 'none'} stroke={i < Math.round(shop.rating) ? '#E8A33D' : '#CBD3CB'} />
                  ))}
                  <span className="text-xs font-semibold text-ink-soft ml-1">{shop.rating} ({shop.reviews})</span>
                </div>
                <div className="flex items-center gap-3">
                  <a href={`https://www.google.com/maps/search/${encodeURIComponent(shop.name + ' ' + shop.address)}`} target="_blank" rel="noopener noreferrer"
                    className="text-xs font-semibold text-signal hover:underline flex items-center gap-1" onClick={e => e.stopPropagation()}>
                    <Navigation className="w-3.5 h-3.5" /> Get Directions
                  </a>
                  <button onClick={(e) => { e.stopPropagation(); setSelectedShop(shop); }} className="text-xs font-semibold text-violet-c hover:underline flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> Show on Map
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* =========================================================================
   SMART SUGGESTIONS PAGE
   ========================================================================= */
function SuggestionsPage({ analytics, budgets }) {
  const suggestions = useMemo(() => generateSuggestions(analytics, budgets), [analytics, budgets]);
  const accentMap = { signal: { bg: 'var(--signal-soft)', fg: 'var(--signal)' }, amber: { bg: 'var(--amber-soft)', fg: 'var(--amber)' }, rose: { bg: 'var(--rose-soft)', fg: 'var(--rose)' }, violet: { bg: 'var(--violet-soft)', fg: 'var(--violet)' } };
  return (
    <div>
      <PageHeader title="Smart Suggestions" subtitle="AI-style nudges combining your spending, frequency, health and budget data." />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {suggestions.map((s, idx) => {
          const a = accentMap[s.accent] || accentMap.signal;
          return (
            <div key={idx} className="bg-white rounded-2xl border border-line p-5 sr-animate-fadeInUp" style={{ animationDelay: `${idx * 70}ms` }}>
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: a.bg }}><s.icon className="w-4.5 h-4.5" style={{ color: a.fg, width: 18, height: 18 }} /></div>
                <h3 className="font-display font-bold text-ink">💡 {s.title}</h3>
              </div>
              <p className="text-sm text-ink-soft">{s.text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================================
   BUDGET MANAGEMENT PAGE
   ========================================================================= */
function BudgetPage({ budgets, setBudgets, analytics, pushToast }) {
  const [draft, setDraft] = useState(budgets);
  useEffect(() => setDraft(budgets), [budgets]);
  const dirty = JSON.stringify(draft) !== JSON.stringify(budgets);

  const save = () => { setBudgets(draft); pushToast('Budgets updated.', 'success'); };

  return (
    <div>
      <PageHeader title="Budget Management" subtitle="Set spending limits by category and track progress in real time." action={dirty && <Button icon={Check} onClick={save}>Save Changes</Button>} />

      <div className="bg-white rounded-2xl border border-line p-6 mb-6">
        <div className="flex items-center justify-between mb-2">
          <div><p className="text-xs font-semibold text-ink-faint uppercase tracking-wide">Total Monthly Budget</p><p className="text-2xl font-extrabold font-display text-ink">{formatINR(analytics.totalThisMonth)} <span className="text-sm font-medium text-ink-faint">/ {formatINR(draft.total)}</span></p></div>
          <input type="number" min="0" value={draft.total} onChange={e => setDraft(d => ({ ...d, total: Number(e.target.value) }))} className={`${inputClsSm}`} style={{ width: 140 }} />
        </div>
        <ProgressBar value={analytics.totalThisMonth} max={draft.total} />
        {analytics.totalThisMonth >= draft.total * 0.9 && (
          <p className="text-sm font-semibold mt-3 flex items-center gap-1.5" style={{ color: analytics.totalThisMonth >= draft.total ? 'var(--rose)' : 'var(--amber)' }}>
            <AlertTriangle className="w-4 h-4" /> {analytics.totalThisMonth >= draft.total ? "You've exceeded your monthly budget." : "You're close to your monthly budget."}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {BUDGET_ROWS.map(row => {
          const spent = analytics.categoryTotals[row.catKey] || 0;
          const pct = draft[row.key] > 0 ? Math.round((spent / draft[row.key]) * 100) : 0;
          const cat = CATEGORIES[row.catKey];
          return (
            <div key={row.key} className="bg-white rounded-2xl border border-line p-5">
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold text-sm text-ink flex items-center gap-1.5">{cat.emoji} {row.label}</span>
                <input type="number" min="0" value={draft[row.key]} onChange={e => setDraft(d => ({ ...d, [row.key]: Number(e.target.value) }))} className="text-right px-2 py-1 rounded-lg border border-line text-sm font-mono-num" style={{ width: 100 }} />
              </div>
              <p className="text-xs text-ink-faint font-mono-num mb-2">{formatINR(spent)} / {formatINR(draft[row.key])} ({pct}%)</p>
              <ProgressBar value={spent} max={draft[row.key]} />
              {pct >= 90 && <p className="text-xs font-semibold mt-2" style={{ color: pct >= 100 ? 'var(--rose)' : 'var(--amber)' }}>⚠ You are close to your {cat.label.toLowerCase()} budget.</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================================
   PROFILE PAGE
   ========================================================================= */
function ProfilePage({ user, setUser, onLogout, onResetDemo, onRestoreDemo }) {
  const [draft, setDraft] = useState(user);
  useEffect(() => setDraft(user), [user]);
  const toggleCategory = (key) => setDraft(d => ({ ...d, preferredCategories: d.preferredCategories.includes(key) ? d.preferredCategories.filter(k => k !== key) : [...d.preferredCategories, key] }));

  return (
    <div>
      <PageHeader title="Profile" subtitle="Manage your account, preferences and privacy settings." />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-line p-6 text-center sr-card-hover">
            <div className="w-20 h-20 rounded-full grad-signal flex items-center justify-center text-white text-2xl font-extrabold font-display mx-auto mb-4">{draft.avatarInitial}</div>
            <p className="font-display font-bold text-ink text-lg">{draft.name}</p>
            <p className="text-sm text-ink-faint mb-6">{draft.email}</p>
            <Button variant="secondary" className="w-full" icon={LogOut} onClick={onLogout}>Log Out</Button>
          </div>
          <div className="bg-white rounded-2xl border border-line p-6 mt-4">
            <p className="text-xs font-semibold text-ink-faint uppercase tracking-wide mb-3">Demo Data</p>
            <div className="flex flex-col gap-2">
              <Button size="sm" variant="secondary" icon={RefreshCw} onClick={onRestoreDemo}>Restore Demo Data</Button>
              <Button size="sm" variant="ghost" icon={Trash2} onClick={onResetDemo}>Clear All Data</Button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl border border-line p-6">
          <h3 className="font-display font-bold text-ink mb-4">Account Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <Field label="Full Name"><input value={draft.name} onChange={e => setDraft(d => ({ ...d, name: e.target.value, avatarInitial: (e.target.value || 'U').charAt(0).toUpperCase() }))} className={inputCls} /></Field>
            <Field label="Email"><input value={draft.email} onChange={e => setDraft(d => ({ ...d, email: e.target.value }))} className={inputCls} /></Field>
            <Field label="Saved Address"><input value={draft.savedAddress} onChange={e => setDraft(d => ({ ...d, savedAddress: e.target.value }))} placeholder="e.g. Home — Mall Road" className={inputCls} /></Field>
          </div>

          <div className="flex items-center justify-between rounded-xl p-4 mb-6" style={{ background: 'var(--paper-alt)' }}>
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-signal flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-ink">Share location for nearby shops</p>
                <p className="text-xs text-ink-faint">Only used when you request shop recommendations.</p>
              </div>
            </div>
            <button onClick={() => setDraft(d => ({ ...d, locationEnabled: !d.locationEnabled }))} className="w-12 h-7 rounded-full flex-shrink-0 relative transition-colors" style={{ background: draft.locationEnabled ? 'var(--signal)' : 'var(--line-strong)' }}>
              <span className="absolute top-1 w-5 h-5 rounded-full bg-white transition-all" style={{ left: draft.locationEnabled ? 24 : 4 }} />
            </button>
          </div>

          <p className="text-xs font-semibold text-ink-faint uppercase tracking-wide mb-2">Preferred Shopping Categories</p>
          <div className="flex flex-wrap gap-2 mb-6">
            {Object.values(CATEGORIES).map(c => {
              const active = draft.preferredCategories.includes(c.key);
              return (
                <button key={c.key} onClick={() => toggleCategory(c.key)} className="px-3.5 py-1.5 rounded-full text-sm font-semibold border transition-all"
                  style={active ? { background: c.soft, color: c.color, borderColor: c.color } : { background: 'white', color: 'var(--ink-soft)', borderColor: 'var(--line)' }}>
                  {c.emoji} {c.label}
                </button>
              );
            })}
          </div>

          <Button icon={Check} onClick={() => setUser(draft)}>Save Profile</Button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   MONTHLY SMART REPORT MODAL
   ========================================================================= */
function ReportModal({ open, onClose, analytics, budgets }) {
  if (!open) return null;
  const usagePct = budgets.total > 0 ? Math.round((analytics.totalThisMonth / budgets.total) * 100) : 0;
  const topCat = analytics.mostPurchasedCategoryEntry;
  const redItems = analytics.healthItems.filter(i => i.health?.status !== 'green').length;
  return (
    <Modal open={open} onClose={onClose} maxWidth="34rem">
      <div className="p-1">
        <div className="receipt-card rounded-t-2xl p-7 pb-10 relative" style={{ clipPath: RECEIPT_EDGE_CLIP }}>
          <button onClick={onClose} className="absolute right-4 top-4 text-ink-faint hover:text-ink"><X className="w-5 h-5" /></button>
          <p className="text-xs font-bold tracking-widest uppercase text-signal mb-1">Monthly Smart Report</p>
          <p className="font-display font-extrabold text-2xl text-ink mb-5">{new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</p>
          <div className="receipt-perforation pt-4 space-y-3.5 text-sm">
            <div className="flex justify-between"><span className="text-ink-soft">Total Spending</span><span className="font-mono-num font-bold text-ink">{formatINR(analytics.totalThisMonth)}</span></div>
            <div className="flex justify-between"><span className="text-ink-soft">Total Receipts</span><span className="font-mono-num font-bold text-ink">{analytics.totalReceiptsThisMonth}</span></div>
            <div className="flex justify-between items-center"><span className="text-ink-soft">Top Category</span>{topCat && topCat[1] > 0 ? <CategoryBadge catKey={topCat[0]} /> : <span className="text-ink-faint">—</span>}</div>
            <div className="flex justify-between"><span className="text-ink-soft">Most Purchased</span><span className="font-bold text-ink">{analytics.mostFrequentItem?.name || '—'}</span></div>
            <div className="flex justify-between"><span className="text-ink-soft">Most Frequent</span><span className="font-bold text-ink">{analytics.mostFrequentItem ? `${analytics.mostFrequentItem.name} (${analytics.mostFrequentItem.count}x)` : '—'}</span></div>
            <div className="flex justify-between"><span className="text-ink-soft">Budget Used</span><span className="font-mono-num font-bold" style={{ color: usagePct >= 100 ? 'var(--rose)' : usagePct >= 80 ? 'var(--amber)' : 'var(--signal)' }}>{usagePct}%</span></div>
            <div className="pt-2 border-t border-line">
              <p className="text-ink-soft mb-1"><strong className="text-ink">Health Note:</strong> {redItems > 0 ? `${redItems} item(s) purchased this month were flagged for limited/less-healthy status.` : 'No major health concerns detected this month.'}</p>
              <p className="text-ink-soft"><strong className="text-ink">Money Note:</strong> {analytics.changePct != null ? `Spending ${analytics.changePct >= 0 ? 'increased' : 'decreased'} ${Math.abs(analytics.changePct)}% vs last month.` : 'Not enough history yet for a month-over-month comparison.'}</p>
            </div>
          </div>
        </div>
        <div className="pt-3 pb-4"><Barcode height={22} /></div>
        <div className="flex gap-2 px-5 pb-5">
          <Button variant="secondary" className="flex-1" icon={Printer} onClick={() => window.print()}>Print</Button>
          <Button className="flex-1" icon={Check} onClick={onClose}>Done</Button>
        </div>
      </div>
    </Modal>
  );
}

/* =========================================================================
   MAIN APP
   ========================================================================= */
function downloadReceiptAsText(receipt) {
  const lines = [
    receipt.shopName, receipt.shopAddress, `Date: ${formatDate(receipt.date)}`, `Receipt #: ${receipt.receiptNumber}`, '',
    ...receipt.items.map(i => `${i.name}  x${i.qty}  @ ${formatINR(i.unitPrice)}  =  ${formatINR(i.total)}`),
    '', `Tax: ${formatINR(receipt.tax)}`, `GRAND TOTAL: ${formatINR(receipt.grandTotal)}`, '', 'Generated by SmartReceipt AI',
  ];
  const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `${receipt.shopName.replace(/\s+/g, '_')}_${receipt.date}.txt`;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authView, setAuthView] = useState('landing');
  const [view, setView] = useState('dashboard');
  const [user, setUser] = useState(DEFAULT_USER);
  const [budgets, setBudgets] = useState(DEFAULT_BUDGETS);
  const [receipts, setReceipts] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [detailReceipt, setDetailReceipt] = useState(null);
  const [editReceipt, setEditReceipt] = useState(null);
  const [showUpload, setShowUpload] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const pushToast = useCallback((message, type = 'success') => {
    const id = uid('toast');
    setToasts(t => [...t, { id, message, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      let loadedUser = null, loadedBudgets = null, loadedLogin = false, loadedReceipts = null;
      try {
        const res = await fetch('/api/profile');
        if (res.ok) {
          const parsed = await res.json();
          if (parsed.user) {
            loadedUser = parsed.user; loadedBudgets = parsed.budgets; loadedLogin = parsed.isLoggedIn;
          }
        }
      } catch (e) { /* no saved profile yet */ }
      try {
        const res2 = await fetch('/api/receipts');
        if (res2.ok) {
          const parsed2 = await res2.json();
          if (Array.isArray(parsed2) && parsed2.length > 0) loadedReceipts = parsed2;
        }
      } catch (e) { /* no saved receipts yet */ }
      if (cancelled) return;
      if (loadedUser) setUser(loadedUser);
      if (loadedBudgets) setBudgets(loadedBudgets);
      if (loadedLogin) setIsLoggedIn(true);
      setReceipts(loadedReceipts || buildDemoReceipts());
      setLoaded(true);
    })();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    fetch('/api/profile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user, budgets, isLoggedIn })
    }).catch(() => {});
  }, [user, budgets, isLoggedIn, loaded]);

  useEffect(() => {
    if (!loaded) return;
    fetch('/api/receipts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(receipts)
    }).catch(() => {});
  }, [receipts, loaded]);

  const analytics = useMemo(() => computeAnalytics(receipts), [receipts]);

  const handleTryDemo = () => {
    setUser(DEFAULT_USER); setBudgets(DEFAULT_BUDGETS); setReceipts(buildDemoReceipts());
    setIsLoggedIn(true); setView('dashboard');
    pushToast('Welcome! Exploring SmartReceipt with sample data.', 'info');
  };
  const handleSignup = (formData) => {
    const newUser = { name: formData.name || 'New User', email: formData.email, avatarInitial: (formData.name || 'U').charAt(0).toUpperCase(), preferredCategories: [], savedAddress: '', locationEnabled: false };
    setUser(newUser); setBudgets({ ...DEFAULT_BUDGETS, total: formData.budget || DEFAULT_BUDGETS.total });
    setReceipts(buildDemoReceipts()); setIsLoggedIn(true); setView('dashboard');
    pushToast(`Welcome to SmartReceipt, ${newUser.name.split(' ')[0]}!`, 'success');
  };
  const handleLogin = () => {
    setIsLoggedIn(true); setView('dashboard');
    setReceipts(r => (r && r.length ? r : buildDemoReceipts()));
    pushToast('Logged in successfully.', 'success');
  };
  const handleLogout = () => { setIsLoggedIn(false); setAuthView('landing'); pushToast('Logged out.', 'info'); };

  const openScan = () => { setEditReceipt(null); setShowUpload(true); };
  const handleSaveReceipt = (receiptData, editingId) => {
    if (editingId) {
      setReceipts(rs => rs.map(r => r.id === editingId ? { ...receiptData, id: editingId } : r));
      pushToast('Receipt updated.', 'success');
    } else {
      setReceipts(rs => [{ ...receiptData, id: uid('rcpt') }, ...rs]);
      pushToast('Receipt saved and analyzed!', 'success');
    }
    setShowUpload(false); setEditReceipt(null); setView('receipts');
  };
  const handleDeleteReceipt = (id) => {
    setReceipts(rs => rs.filter(r => r.id !== id));
    setDeleteConfirmId(null); setDetailReceipt(null);
    pushToast('Receipt deleted.', 'info');
  };
  const handleResetDemo = () => { setReceipts([]); pushToast('All data cleared.', 'info'); };
  const handleRestoreDemo = () => { setReceipts(buildDemoReceipts()); pushToast('Demo data restored.', 'success'); };

  if (!loaded) return (<div className="sr-root"><GlobalStyles /><LoadingScreen /></div>);

  if (!isLoggedIn) {
    return (
      <div className="sr-root">
        <GlobalStyles />
        {authView === 'landing' && <LandingPage onTryDemo={handleTryDemo} onGoLogin={() => setAuthView('login')} onGoSignup={() => setAuthView('signup')} />}
        {authView === 'login' && <LoginPage onLogin={handleLogin} onGoSignup={() => setAuthView('signup')} onGoForgot={() => setAuthView('forgot')} onBack={() => setAuthView('landing')} />}
        {authView === 'signup' && <SignupPage onSignup={handleSignup} onGoLogin={() => setAuthView('login')} onBack={() => setAuthView('landing')} />}
        {authView === 'forgot' && <ForgotPasswordPage onBack={() => setAuthView('login')} onGoLogin={() => setAuthView('login')} />}
        <ToastContainer toasts={toasts} />
      </div>
    );
  }

  if (showUpload) {
    return (
      <div className="sr-root min-h-screen">
        <GlobalStyles />
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">
          <UploadPage onSave={handleSaveReceipt} onCancel={() => { setShowUpload(false); setEditReceipt(null); }} editingReceipt={editReceipt} />
        </div>
        <ToastContainer toasts={toasts} />
      </div>
    );
  }

  const pageProps = { analytics, budgets, receipts, user, setView, openReport: () => setShowReport(true), onScanClick: openScan };

  return (
    <div className="sr-root min-h-screen flex">
      <GlobalStyles />
      <Sidebar view={view} setView={setView} onLogout={handleLogout} />
      <MobileDrawer open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} view={view} setView={(v) => { setView(v); }} onLogout={handleLogout} />
      <div className="flex-1 min-w-0">
        <Header user={user} onMenuClick={() => setMobileNavOpen(true)} onScanClick={openScan} onNavProfile={() => setView('profile')} />
        <main className="max-w-6xl mx-auto px-4 md:px-8 py-8">
          {view === 'dashboard' && <DashboardPage {...pageProps} />}
          {view === 'receipts' && (
            <ReceiptsPage
              receipts={receipts}
              onView={setDetailReceipt}
              onEdit={(r) => { setEditReceipt(r); setShowUpload(true); }}
              onAskDelete={setDeleteConfirmId}
              onDownload={downloadReceiptAsText}
              onScanClick={openScan}
            />
          )}
          {view === 'expenses' && <ExpensesPage analytics={analytics} />}
          {view === 'health' && <HealthPage analytics={analytics} />}
          {view === 'purchaseHistory' && <PurchaseHistoryPage analytics={analytics} />}
          {view === 'shopping' && <ShoppingPage analytics={analytics} budgets={budgets} />}
          {view === 'nearby' && <NearbyShopsPage />}
          {view === 'suggestions' && <SuggestionsPage analytics={analytics} budgets={budgets} />}
          {view === 'budget' && <BudgetPage budgets={budgets} setBudgets={setBudgets} analytics={analytics} pushToast={pushToast} />}
          {view === 'profile' && <ProfilePage user={user} setUser={setUser} onLogout={handleLogout} onResetDemo={handleResetDemo} onRestoreDemo={handleRestoreDemo} />}
        </main>
      </div>

      <ReceiptDetailModal
        receipt={detailReceipt}
        onClose={() => setDetailReceipt(null)}
        onEdit={(r) => { setDetailReceipt(null); setEditReceipt(r); setShowUpload(true); }}
        onDelete={(id) => setDeleteConfirmId(id)}
        onDownload={downloadReceiptAsText}
      />
      <ConfirmDeleteModal open={!!deleteConfirmId} onCancel={() => setDeleteConfirmId(null)} onConfirm={() => handleDeleteReceipt(deleteConfirmId)} />
      <ReportModal open={showReport} onClose={() => setShowReport(false)} analytics={analytics} budgets={budgets} />
      <ToastContainer toasts={toasts} />
    </div>
  );
}
