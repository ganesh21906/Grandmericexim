"use client";

import { useEffect, useState, useCallback } from "react";
import {
  BarChart3,
  Building2,
  CreditCard,
  Download,
  Globe,
  Mail,
  Package,
  Plus,
  Settings,
  ShieldCheck,
  Trash2,
  UserCheck,
  Users,
  FileSpreadsheet,
} from "lucide-react";
import { DIRECTORY_CATEGORY_LABELS, safeJsonParse } from "@/lib/utils";

type TabId =
  | "overview"
  | "products"
  | "suppliers"
  | "buyers"
  | "directory"
  | "team"
  | "users"
  | "website"
  | "plans";

export function AdminDashboardClient({ adminName }: { adminName: string }) {
  const [tab, setTab] = useState<TabId>("overview");
  const [statusMsg, setStatusMsg] = useState("");

  // Overview state
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [overview, setOverview] = useState<any>(null);
  // Products & Categories
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [products, setProducts] = useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [categories, setCategories] = useState<any[]>([]);
  const [newCatName, setNewCatName] = useState("");
  const [newProduct, setNewProduct] = useState({
    name: "",
    categoryId: "",
    shortSummary: "",
    description: "",
    imageUrl: "/images/safety-matches-wooden.jpg",
    packagingInfo: "",
    variationsText: "Standard Export Pack, Custom OEM Branding",
    specsText: "Origin: Tamil Nadu, India\nPackaging: Export Master Carton",
    moq: "Available on request",
    hsnCode: "",
    origin: "Tamil Nadu, India",
    isFeatured: true,
  });

  // Suppliers, Buyers, Directory, Users, Settings, Plans, Contact
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [suppliers, setSuppliers] = useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [buyers, setBuyers] = useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [listings, setListings] = useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [users, setUsers] = useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [settings, setSettings] = useState<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [plans, setPlans] = useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [contactMessages, setContactMessages] = useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [team, setTeam] = useState<any[]>([]);
  const [newMember, setNewMember] = useState({
    name: "",
    designation: "",
    bio: "",
    teamGroup: "OPERATIONAL",
    email: "",
    phone: "",
    sortOrder: 5,
    showPublicEmail: false,
    showPublicPhone: false,
  });

  const [newListing, setNewListing] = useState({
    companyName: "",
    category: "INDIAN_MANUFACTURER",
    productCategory: "Safety Matches",
    products: "",
    country: "India",
    location: "Tamil Nadu",
    description: "",
    contactEmail: "",
    isVerified: false,
  });

  const flash = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(""), 4000);
  };

  const loadTab = useCallback(async (activeTab: TabId) => {
    if (activeTab === "overview") {
      const res = await fetch("/api/admin/overview");
      if (res.ok) setOverview(await res.json());
    } else if (activeTab === "products") {
      const [pRes, cRes] = await Promise.all([
        fetch("/api/admin/products"),
        fetch("/api/admin/categories"),
      ]);
      if (pRes.ok) setProducts((await pRes.json()).products);
      if (cRes.ok) {
        const cats = (await cRes.json()).categories;
        setCategories(cats);
        if (cats.length > 0) {
          setNewProduct((prev) => ({
            ...prev,
            categoryId: prev.categoryId || cats[0].id,
          }));
        }
      }
    } else if (activeTab === "suppliers") {
      const res = await fetch("/api/admin/suppliers");
      if (res.ok) setSuppliers((await res.json()).suppliers);
    } else if (activeTab === "buyers") {
      const res = await fetch("/api/admin/buyers");
      if (res.ok) setBuyers((await res.json()).buyers);
    } else if (activeTab === "directory") {
      const res = await fetch("/api/admin/directory");
      if (res.ok) setListings((await res.json()).listings);
    } else if (activeTab === "team") {
      const res = await fetch("/api/admin/team");
      if (res.ok) setTeam((await res.json()).team);
    } else if (activeTab === "users") {
      const [uRes, pRes] = await Promise.all([
        fetch("/api/admin/users"),
        fetch("/api/admin/plans"),
      ]);
      if (uRes.ok) setUsers((await uRes.json()).users);
      if (pRes.ok) setPlans((await pRes.json()).plans);
    } else if (activeTab === "website") {
      const [sRes, cRes] = await Promise.all([
        fetch("/api/admin/settings"),
        fetch("/api/admin/contact"),
      ]);
      if (sRes.ok) setSettings((await sRes.json()).settings);
      if (cRes.ok) setContactMessages((await cRes.json()).messages);
    } else if (activeTab === "plans") {
      const res = await fetch("/api/admin/plans");
      if (res.ok) setPlans((await res.json()).plans);
    }
  }, []);

  useEffect(() => {
    loadTab(tab);
  }, [tab, loadTab]);

  const TABS: Array<{ id: TabId; label: string; icon: React.ElementType }> = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "products", label: "Products", icon: Package },
    { id: "suppliers", label: "Suppliers", icon: Building2 },
    { id: "buyers", label: "Buyers / RFQs", icon: FileSpreadsheet },
    { id: "directory", label: "Directory", icon: Globe },
    { id: "team", label: "Our Team", icon: UserCheck },
    { id: "users", label: "Users", icon: Users },
    { id: "website", label: "Website & Contact", icon: Settings },
    { id: "plans", label: "Subscriptions", icon: CreditCard },
  ];

  // Handlers
  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newCatName }),
    });
    if (res.ok) {
      setNewCatName("");
      flash("Category added.");
      loadTab("products");
    }
  };

  const handleUploadProductImage = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    fd.append("scope", "products");
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    if (res.ok) {
      const data = await res.json();
      setNewProduct((prev) => ({ ...prev, imageUrl: data.url }));
      flash("Product image uploaded.");
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const specifications = newProduct.specsText
      .split("\n")
      .map((line) => line.split(":"))
      .filter((parts) => parts.length >= 2)
      .map(([label, ...rest]) => ({
        label: label.trim(),
        value: rest.join(":").trim(),
      }));
    const variations = newProduct.variationsText
      .split(",")
      .map((v) => v.trim())
      .filter(Boolean);

    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newProduct.name,
        categoryId: newProduct.categoryId,
        shortSummary: newProduct.shortSummary,
        description: newProduct.description,
        images: [newProduct.imageUrl],
        specifications,
        packagingInfo: newProduct.packagingInfo,
        variations,
        moq: newProduct.moq || null,
        hsnCode: newProduct.hsnCode || null,
        origin: newProduct.origin,
        isFeatured: newProduct.isFeatured,
        isPublished: true,
      }),
    });

    if (res.ok) {
      flash("Product created and published.");
      setNewProduct((prev) => ({
        ...prev,
        name: "",
        shortSummary: "",
        description: "",
        packagingInfo: "",
      }));
      loadTab("products");
    } else {
      const err = await res.json();
      flash(err.error || "Failed to create product.");
    }
  };

  const handleDeleteProduct = async (id: string) => {
    const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      flash("Product deleted.");
      loadTab("products");
    }
  };

  const updateSupplier = async (
    id: string,
    payload: {
      status?: string;
      internalNotes?: string;
      publishToDirectory?: boolean;
      notifySupplier?: boolean;
    }
  ) => {
    const res = await fetch(`/api/admin/suppliers/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      flash("Supplier record updated.");
      loadTab("suppliers");
    }
  };

  const updateBuyer = async (
    id: string,
    payload: { status?: string; internalNotes?: string }
  ) => {
    const res = await fetch(`/api/admin/buyers/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      flash("Buyer enquiry updated.");
      loadTab("buyers");
    }
  };

  const handleAddListing = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/directory", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newListing),
    });
    if (res.ok) {
      flash("Directory listing added.");
      setNewListing({
        companyName: "",
        category: "INDIAN_MANUFACTURER",
        productCategory: "Safety Matches",
        products: "",
        country: "India",
        location: "Tamil Nadu",
        description: "",
        contactEmail: "",
        isVerified: false,
      });
      loadTab("directory");
    }
  };

  const toggleListingField = async (
    id: string,
    field: "isVerified" | "isPublished" | "isFeatured",
    val: boolean
  ) => {
    await fetch(`/api/admin/directory/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: val }),
    });
    loadTab("directory");
  };

  const deleteListing = async (id: string) => {
    await fetch(`/api/admin/directory/${id}`, { method: "DELETE" });
    flash("Directory listing removed.");
    loadTab("directory");
  };

  const updateUser = async (
    id: string,
    payload: { status?: string; membershipPlanId?: string }
  ) => {
    const res = await fetch(`/api/admin/users/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      flash("User updated.");
      loadTab("users");
    }
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    if (res.ok) flash("Website settings & SEO metadata saved.");
  };

  const togglePlan = async (id: string, isEnabled: boolean) => {
    const res = await fetch(`/api/admin/plans/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isEnabled }),
    });
    if (res.ok) {
      flash("Membership plan updated.");
      loadTab("plans");
    }
  };

  const handleAddTeamMember = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/team", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newMember),
    });
    if (res.ok) {
      flash("Team member added.");
      setNewMember({
        name: "",
        designation: "",
        bio: "",
        teamGroup: "OPERATIONAL",
        email: "",
        phone: "",
        sortOrder: team.length + 1,
        showPublicEmail: false,
        showPublicPhone: false,
      });
      loadTab("team");
    }
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const updateTeamMember = async (id: string, payload: Record<string, any>) => {
    const res = await fetch(`/api/admin/team/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      flash("Team profile updated.");
      loadTab("team");
    }
  };

  const handleTeamPhotoUpload = async (
    id: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    fd.append("scope", "team");
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    if (res.ok) {
      const data = await res.json();
      await updateTeamMember(id, { photoUrl: data.url });
    }
  };

  const deleteTeamMember = async (id: string) => {
    const res = await fetch(`/api/admin/team/${id}`, { method: "DELETE" });
    if (res.ok) {
      flash("Team member removed.");
      loadTab("team");
    }
  };

  return (
    <div className="bg-[#F8F9FB] min-h-screen py-8">
      <div className="corporate-container space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-200 bg-[#0B1B2B] px-6 py-5 text-white shadow-sm">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
              <ShieldCheck className="h-4 w-4" />
              <span>GRANDMERIC EXIM Administration</span>
            </div>
            <h1 className="mt-1 font-serif text-2xl font-semibold">
              Corporate &amp; Trade Operations Console
            </h1>
            <p className="text-xs text-slate-300">Signed in as {adminName}</p>
          </div>
          {statusMsg && (
            <div className="rounded-md bg-teal-600/90 px-4 py-2 text-xs font-semibold text-white">
              {statusMsg}
            </div>
          )}
        </div>

        {/* Sidebar + Main Content Layout */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Sidebar Navigation */}
          <aside className="w-full lg:w-64 shrink-0 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
            <div className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Management Modules
            </div>
            <nav className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-1">
              {TABS.map((t) => {
                const Icon = t.icon;
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                      active
                        ? "bg-[#0B1B2B] text-white"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <Icon className={`h-4 w-4 shrink-0 ${active ? "text-amber-300" : "text-slate-500"}`} />
                    <span className="truncate">{t.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Active Module Content */}
          <div className="flex-1 min-w-0 w-full space-y-6">

        {/* A. OVERVIEW */}
        {tab === "overview" && overview && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {[
                { label: "Total Enquiries", val: overview.metrics.totalEnquiries },
                { label: "New Buyer RFQs", val: overview.metrics.buyerNew },
                { label: "Pending Suppliers", val: overview.metrics.supplierPending },
                { label: "Registered Users", val: overview.metrics.userTotal },
                { label: "Product Views", val: overview.metrics.productViews },
                { label: "Directory Searches", val: overview.metrics.directorySearches },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-lg border border-slate-200 bg-white p-4"
                >
                  <div className="text-xs text-slate-500">{kpi.label}</div>
                  <div className="mt-1 text-2xl font-bold text-[#0B1B2B]">
                    {kpi.val}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
                <h2 className="text-sm font-semibold text-[#0B1B2B]">
                  Recent Buyer Enquiries
                </h2>
                {overview.recentBuyers.length === 0 ? (
                  <p className="text-xs text-slate-500">No buyer enquiries yet.</p>
                ) : (
                  <div className="divide-y divide-slate-100 text-xs">
                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                    {overview.recentBuyers.map((b: any) => (
                      <div key={b.id} className="py-2.5 flex justify-between">
                        <div>
                          <div className="font-semibold text-[#0B1B2B]">
                            {b.buyerName} ({b.destinationCountry})
                          </div>
                          <div className="text-slate-500">
                            {b.referenceId} &bull; {b.productRequired}
                          </div>
                        </div>
                        <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold h-fit">
                          {b.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
                <h2 className="text-sm font-semibold text-[#0B1B2B]">
                  Recent Email Notifications Log
                </h2>
                {overview.recentEmails.length === 0 ? (
                  <p className="text-xs text-slate-500">No emails logged yet.</p>
                ) : (
                  <div className="divide-y divide-slate-100 text-xs">
                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                    {overview.recentEmails.map((em: any) => (
                      <div key={em.id} className="py-2 flex justify-between gap-2">
                        <div className="truncate">
                          <span className="font-semibold text-[#0B1B2B]">
                            {em.to}
                          </span>{" "}
                          — {em.subject}
                        </div>
                        <span className="shrink-0 rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold">
                          {em.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* B. PRODUCT MANAGEMENT */}
        {tab === "products" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              {/* Categories */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
                <h2 className="text-sm font-semibold text-[#0B1B2B]">
                  Product Categories ({categories.length})
                </h2>
                <form onSubmit={handleAddCategory} className="flex gap-2">
                  <input
                    required
                    type="text"
                    value={newCatName}
                    onChange={(e) => setNewCatName(e.target.value)}
                    placeholder="New category name..."
                    className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-xs"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 rounded-md bg-[#0B1B2B] px-3 py-2 text-xs font-semibold text-white"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add
                  </button>
                </form>
                <div className="divide-y divide-slate-100 text-xs">
                  {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                  {categories.map((c: any) => (
                    <div key={c.id} className="py-2 flex justify-between">
                      <span className="font-medium">{c.name}</span>
                      <span className="text-slate-500">
                        {c._count?.products ?? 0} products
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Add Product */}
              <form
                onSubmit={handleAddProduct}
                className="rounded-xl border border-slate-200 bg-white p-5 space-y-3"
              >
                <h2 className="text-sm font-semibold text-[#0B1B2B]">
                  Add New Product
                </h2>
                <input
                  required
                  type="text"
                  placeholder="Product Name"
                  value={newProduct.name}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, name: e.target.value })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
                />
                <select
                  value={newProduct.categoryId}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, categoryId: e.target.value })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs bg-white"
                >
                  {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                  {categories.map((c: any) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <input
                  required
                  type="text"
                  placeholder="Short Summary"
                  value={newProduct.shortSummary}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, shortSummary: e.target.value })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="Full Product Description"
                  value={newProduct.description}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, description: e.target.value })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
                />
                <input
                  required
                  type="text"
                  placeholder="Packaging Information"
                  value={newProduct.packagingInfo}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      packagingInfo: e.target.value,
                    })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
                />
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    placeholder="Origin"
                    value={newProduct.origin}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, origin: e.target.value })
                    }
                    className="rounded-md border border-slate-300 px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="MOQ (optional)"
                    value={newProduct.moq}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, moq: e.target.value })
                    }
                    className="rounded-md border border-slate-300 px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="HSN Code (optional)"
                    value={newProduct.hsnCode}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, hsnCode: e.target.value })
                    }
                    className="rounded-md border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Specifications (Label: Value per line)"
                  value={newProduct.specsText}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, specsText: e.target.value })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
                />
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleUploadProductImage}
                    className="text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-md bg-[#0B1B2B] py-2 text-xs font-semibold text-white"
                >
                  Publish Product
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5 space-y-4">
              <h2 className="text-sm font-semibold text-[#0B1B2B]">
                Published Catalogue ({products.length})
              </h2>
              <div className="divide-y divide-slate-100">
                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                {products.map((p: any) => {
                  const imgs = safeJsonParse<string[]>(p.images, []);
                  return (
                    <div
                      key={p.id}
                      className="py-3 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={imgs[0] || "/images/safety-matches-wooden.jpg"}
                          alt={p.name}
                          className="h-12 w-16 rounded object-cover border border-slate-200"
                        />
                        <div>
                          <div className="text-sm font-semibold text-[#0B1B2B]">
                            {p.name}
                          </div>
                          <div className="text-xs text-slate-500">
                            {p.category?.name} &bull; {p.origin} &bull;{" "}
                            {p.viewCount} views
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteProduct(p.id)}
                        className="rounded p-1.5 text-red-600 hover:bg-red-50"
                        title="Delete Product"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* C. SUPPLIER MANAGEMENT */}
        {tab === "suppliers" && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <h2 className="text-base font-semibold text-[#0B1B2B]">
              Supplier Applications ({suppliers.length})
            </h2>
            {suppliers.length === 0 ? (
              <p className="text-sm text-slate-500">No supplier applications yet.</p>
            ) : (
              <div className="space-y-4">
                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                {suppliers.map((s: any) => (
                  <div
                    key={s.id}
                    className="rounded-lg border border-slate-200 p-4 space-y-3 text-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="font-semibold text-[#0B1B2B]">
                          {s.businessName}{" "}
                          <span className="text-xs font-normal text-slate-500">
                            ({s.referenceId} &bull; {s.businessType})
                          </span>
                        </div>
                        <div className="text-xs text-slate-600">
                          {s.contactPerson} &bull; {s.email} &bull; {s.phone} &bull;{" "}
                          {s.location}, {s.country}
                        </div>
                        <div className="text-xs text-slate-600 mt-1">
                          <strong>Category:</strong> {s.productCategory} &bull;{" "}
                          <strong>Products:</strong> {s.productsSupplied}
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          value={s.status}
                          onChange={(e) =>
                            updateSupplier(s.id, {
                              status: e.target.value,
                              notifySupplier: true,
                            })
                          }
                          className="rounded border border-slate-300 px-2.5 py-1 text-xs bg-white"
                        >
                          <option value="PENDING">PENDING</option>
                          <option value="UNDER_REVIEW">UNDER_REVIEW</option>
                          <option value="APPROVED">APPROVED</option>
                          <option value="REJECTED">REJECTED</option>
                        </select>
                        {s.status === "APPROVED" && (
                          <button
                            type="button"
                            onClick={() =>
                              updateSupplier(s.id, {
                                status: "APPROVED",
                                publishToDirectory: true,
                              })
                            }
                            className="rounded bg-teal-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-teal-800"
                          >
                            Publish to Directory
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded">
                      {s.businessIntroduction}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* D. BUYER MANAGEMENT */}
        {tab === "buyers" && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#0B1B2B]">
                International Buyer Enquiries / RFQs ({buyers.length})
              </h2>
              <a
                href="/api/admin/buyers/export"
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Download className="h-3.5 w-3.5" /> Export CSV
              </a>
            </div>
            {buyers.length === 0 ? (
              <p className="text-sm text-slate-500">No buyer enquiries yet.</p>
            ) : (
              <div className="space-y-4">
                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                {buyers.map((b: any) => (
                  <div
                    key={b.id}
                    className="rounded-lg border border-slate-200 p-4 space-y-2 text-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="font-semibold text-[#0B1B2B]">
                          {b.buyerName} — {b.productRequired}
                        </div>
                        <div className="text-xs text-slate-600">
                          {b.referenceId} &bull; {b.contactPerson} ({b.email},{" "}
                          {b.phone}) &bull; Dest: {b.destinationCountry} &bull; Qty:{" "}
                          {b.estimatedQuantity}
                        </div>
                      </div>
                      <select
                        value={b.status}
                        onChange={(e) =>
                          updateBuyer(b.id, { status: e.target.value })
                        }
                        className="rounded border border-slate-300 px-2.5 py-1 text-xs bg-white"
                      >
                        <option value="NEW">NEW</option>
                        <option value="REVIEWING">REVIEWING</option>
                        <option value="QUOTED">QUOTED</option>
                        <option value="FOLLOW_UP">FOLLOW_UP</option>
                        <option value="CLOSED">CLOSED</option>
                      </select>
                    </div>
                    <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded">
                      {b.specifications}
                    </p>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        defaultValue={b.internalNotes || ""}
                        placeholder="Internal follow-up notes..."
                        onBlur={(e) =>
                          updateBuyer(b.id, { internalNotes: e.target.value })
                        }
                        className="flex-1 rounded border border-slate-200 px-2.5 py-1.5 text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* E. DIRECTORY MANAGEMENT */}
        {tab === "directory" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleAddListing}
              className="lg:col-span-4 rounded-xl border border-slate-200 bg-white p-5 space-y-3 h-fit"
            >
              <h2 className="text-sm font-semibold text-[#0B1B2B]">
                Add Directory Listing
              </h2>
              <input
                required
                type="text"
                placeholder="Company / Organization Name"
                value={newListing.companyName}
                onChange={(e) =>
                  setNewListing({ ...newListing, companyName: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
              />
              <select
                value={newListing.category}
                onChange={(e) =>
                  setNewListing({ ...newListing, category: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs bg-white"
              >
                {Object.entries(DIRECTORY_CATEGORY_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
              <input
                required
                type="text"
                placeholder="Product Category"
                value={newListing.productCategory}
                onChange={(e) =>
                  setNewListing({
                    ...newListing,
                    productCategory: e.target.value,
                  })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
              />
              <input
                required
                type="text"
                placeholder="Products / Capabilities"
                value={newListing.products}
                onChange={(e) =>
                  setNewListing({ ...newListing, products: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  required
                  type="text"
                  placeholder="Country"
                  value={newListing.country}
                  onChange={(e) =>
                    setNewListing({ ...newListing, country: e.target.value })
                  }
                  className="rounded-md border border-slate-300 px-3 py-2 text-xs"
                />
                <input
                  required
                  type="text"
                  placeholder="Location"
                  value={newListing.location}
                  onChange={(e) =>
                    setNewListing({ ...newListing, location: e.target.value })
                  }
                  className="rounded-md border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <textarea
                required
                rows={3}
                placeholder="Business description..."
                value={newListing.description}
                onChange={(e) =>
                  setNewListing({ ...newListing, description: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
              />
              <label className="flex items-center gap-2 text-xs text-slate-700">
                <input
                  type="checkbox"
                  checked={newListing.isVerified}
                  onChange={(e) =>
                    setNewListing({
                      ...newListing,
                      isVerified: e.target.checked,
                    })
                  }
                />
                <span>Mark as Verified</span>
              </label>
              <button
                type="submit"
                className="w-full rounded-md bg-[#0B1B2B] py-2 text-xs font-semibold text-white"
              >
                Add Listing
              </button>
            </form>

            <div className="lg:col-span-8 rounded-xl border border-slate-200 bg-white p-5 space-y-3">
              <h2 className="text-sm font-semibold text-[#0B1B2B]">
                Directory Listings ({listings.length})
              </h2>
              <div className="divide-y divide-slate-100">
                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                {listings.map((l: any) => (
                  <div
                    key={l.id}
                    className="py-3 flex flex-wrap items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="font-semibold text-[#0B1B2B]">
                        {l.companyName}
                      </div>
                      <div className="text-slate-500">
                        {DIRECTORY_CATEGORY_LABELS[l.category]} &bull;{" "}
                        {l.location}, {l.country}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          toggleListingField(l.id, "isVerified", !l.isVerified)
                        }
                        className={`rounded px-2.5 py-1 font-semibold ${
                          l.isVerified
                            ? "bg-teal-50 text-teal-800 border border-teal-200"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {l.isVerified ? "Verified" : "Unverified"}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          toggleListingField(l.id, "isPublished", !l.isPublished)
                        }
                        className="rounded bg-slate-100 px-2.5 py-1 font-semibold text-slate-700"
                      >
                        {l.isPublished ? "Published" : "Hidden"}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteListing(l.id)}
                        className="p-1 text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* F. USER MANAGEMENT */}
        {tab === "users" && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <h2 className="text-base font-semibold text-[#0B1B2B]">
              Registered Users ({users.length})
            </h2>
            {/* Mobile Cards */}
            <div className="md:hidden space-y-3">
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              {users.map((u: any) => (
                <div key={u.id} className="rounded-lg border border-slate-200 p-4 space-y-2 text-xs">
                  <div className="font-semibold text-[#0B1B2B]">{u.name}</div>
                  <div className="text-slate-500">{u.email}</div>
                  <div className="text-slate-600">{u.companyName || "—"} ({u.country || "—"}) &bull; {u.role}</div>
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <select
                      aria-label={`Membership plan for ${u.name}`}
                      value={u.membershipPlan?.id || ""}
                      onChange={(e) => updateUser(u.id, { membershipPlanId: e.target.value })}
                      className="min-h-[40px] rounded border border-slate-300 px-2 py-1 bg-white"
                    >
                      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                      {plans.map((p: any) => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                    </select>
                    <select
                      aria-label={`Account status for ${u.name}`}
                      value={u.status}
                      onChange={(e) => updateUser(u.id, { status: e.target.value })}
                      className="min-h-[40px] rounded border border-slate-300 px-2 py-1 bg-white"
                    >
                      <option value="ACTIVE">ACTIVE</option>
                      <option value="RESTRICTED">RESTRICTED</option>
                      <option value="SUSPENDED">SUSPENDED</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 text-slate-500 uppercase">
                  <tr>
                    <th className="py-2 pr-4">User</th>
                    <th className="py-2 pr-4">Company / Country</th>
                    <th className="py-2 pr-4">Role</th>
                    <th className="py-2 pr-4">Plan</th>
                    <th className="py-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                  {users.map((u: any) => (
                    <tr key={u.id}>
                      <td className="py-3 pr-4">
                        <div className="font-semibold text-[#0B1B2B]">{u.name}</div>
                        <div className="text-slate-500">{u.email}</div>
                      </td>
                      <td className="py-3 pr-4 text-slate-600">
                        {u.companyName || "—"} ({u.country || "—"})
                      </td>
                      <td className="py-3 pr-4 font-medium">{u.role}</td>
                      <td className="py-3 pr-4">
                        <select
                          value={u.membershipPlan?.id || ""}
                          onChange={(e) =>
                            updateUser(u.id, { membershipPlanId: e.target.value })
                          }
                          className="rounded border border-slate-300 px-2 py-1 bg-white"
                        >
                          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                          {plans.map((p: any) => (
                            <option key={p.id} value={p.id}>
                              {p.name}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3">
                        <select
                          value={u.status}
                          onChange={(e) =>
                            updateUser(u.id, { status: e.target.value })
                          }
                          className="rounded border border-slate-300 px-2 py-1 bg-white"
                        >
                          <option value="ACTIVE">ACTIVE</option>
                          <option value="RESTRICTED">RESTRICTED</option>
                          <option value="SUSPENDED">SUSPENDED</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* G. WEBSITE MANAGEMENT & CONTACT MESSAGES */}
        {tab === "website" && settings && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={saveSettings}
              className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6 space-y-4"
            >
              <h2 className="text-base font-semibold text-[#0B1B2B]">
                Website Content, SEO &amp; Registration Numbers
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
                <div>
                  <label className="font-semibold text-slate-600 block mb-1">
                    Company Name
                  </label>
                  <input
                    type="text"
                    value={settings.companyName || ""}
                    onChange={(e) =>
                      setSettings({ ...settings, companyName: e.target.value })
                    }
                    className="w-full rounded border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-600 block mb-1">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    value={settings.contactEmail || ""}
                    onChange={(e) =>
                      setSettings({ ...settings, contactEmail: e.target.value })
                    }
                    className="w-full rounded border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-600 block mb-1">
                    Phone
                  </label>
                  <input
                    type="text"
                    value={settings.contactPhone || ""}
                    onChange={(e) =>
                      setSettings({ ...settings, contactPhone: e.target.value })
                    }
                    className="w-full rounded border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-600 block mb-1">
                    WhatsApp
                  </label>
                  <input
                    type="text"
                    value={settings.whatsappNumber || ""}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        whatsappNumber: e.target.value,
                      })
                    }
                    className="w-full rounded border border-slate-300 px-3 py-2"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="font-semibold text-slate-600 block mb-1">
                    Homepage Headline
                  </label>
                  <input
                    type="text"
                    value={settings.tagline || ""}
                    onChange={(e) =>
                      setSettings({ ...settings, tagline: e.target.value })
                    }
                    className="w-full rounded border border-slate-300 px-3 py-2"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="font-semibold text-slate-600 block mb-1">
                    Hero Subtitle
                  </label>
                  <input
                    type="text"
                    value={settings.heroSubtitle || ""}
                    onChange={(e) =>
                      setSettings({ ...settings, heroSubtitle: e.target.value })
                    }
                    className="w-full rounded border border-slate-300 px-3 py-2"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="font-semibold text-slate-600 block mb-1">
                    About Introduction
                  </label>
                  <textarea
                    rows={3}
                    value={settings.aboutIntro || ""}
                    onChange={(e) =>
                      setSettings({ ...settings, aboutIntro: e.target.value })
                    }
                    className="w-full rounded border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-600 block mb-1">
                    LLP Number (leave blank until issued)
                  </label>
                  <input
                    type="text"
                    value={settings.llpNumber || ""}
                    onChange={(e) =>
                      setSettings({ ...settings, llpNumber: e.target.value })
                    }
                    className="w-full rounded border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-600 block mb-1">
                    IEC Number (leave blank until issued)
                  </label>
                  <input
                    type="text"
                    value={settings.iecNumber || ""}
                    onChange={(e) =>
                      setSettings({ ...settings, iecNumber: e.target.value })
                    }
                    className="w-full rounded border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-600 block mb-1">
                    GSTIN (leave blank until issued)
                  </label>
                  <input
                    type="text"
                    value={settings.gstinNumber || ""}
                    onChange={(e) =>
                      setSettings({ ...settings, gstinNumber: e.target.value })
                    }
                    className="w-full rounded border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-600 block mb-1">
                    Google Analytics ID
                  </label>
                  <input
                    type="text"
                    placeholder="G-XXXXXXXXXX"
                    value={settings.googleAnalyticsId || ""}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        googleAnalyticsId: e.target.value,
                      })
                    }
                    className="w-full rounded border border-slate-300 px-3 py-2"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="font-semibold text-slate-600 block mb-1">
                    SEO Meta Title
                  </label>
                  <input
                    type="text"
                    value={settings.seoTitle || ""}
                    onChange={(e) =>
                      setSettings({ ...settings, seoTitle: e.target.value })
                    }
                    className="w-full rounded border border-slate-300 px-3 py-2"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="font-semibold text-slate-600 block mb-1">
                    SEO Meta Description
                  </label>
                  <textarea
                    rows={2}
                    value={settings.seoDescription || ""}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        seoDescription: e.target.value,
                      })
                    }
                    className="w-full rounded border border-slate-300 px-3 py-2"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="rounded-md bg-[#0B1B2B] px-5 py-2.5 text-xs font-semibold text-white"
              >
                Save Website Settings
              </button>
            </form>

            <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-amber-700" />
                <h2 className="text-base font-semibold text-[#0B1B2B]">
                  Contact Inbox ({contactMessages.length})
                </h2>
              </div>
              {contactMessages.length === 0 ? (
                <p className="text-xs text-slate-500">No contact messages yet.</p>
              ) : (
                <div className="space-y-3">
                  {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                  {contactMessages.map((m: any) => (
                    <div
                      key={m.id}
                      className="rounded border border-slate-200 p-3 text-xs space-y-1"
                    >
                      <div className="font-semibold text-[#0B1B2B]">
                        {m.subject}
                      </div>
                      <div className="text-slate-500">
                        {m.name} ({m.email})
                      </div>
                      <p className="text-slate-600 pt-1">{m.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TEAM MANAGEMENT */}
        {tab === "team" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleAddTeamMember}
              className="lg:col-span-4 rounded-xl border border-slate-200 bg-white p-5 space-y-3 h-fit"
            >
              <h2 className="text-sm font-semibold text-[#0B1B2B]">
                Add Team Member
              </h2>
              <input
                required
                type="text"
                placeholder="Full Name"
                value={newMember.name}
                onChange={(e) =>
                  setNewMember({ ...newMember, name: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
              />
              <input
                required
                type="text"
                placeholder="Designation / Role"
                value={newMember.designation}
                onChange={(e) =>
                  setNewMember({ ...newMember, designation: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
              />
              <select
                value={newMember.teamGroup}
                onChange={(e) =>
                  setNewMember({ ...newMember, teamGroup: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs bg-white"
              >
                <option value="LEADERSHIP">Leadership</option>
                <option value="OPERATIONAL">Operational Team</option>
              </select>
              <textarea
                required
                rows={3}
                placeholder="Short Role Biography"
                value={newMember.bio}
                onChange={(e) =>
                  setNewMember({ ...newMember, bio: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
              />
              <input
                type="email"
                placeholder="Email (optional)"
                value={newMember.email}
                onChange={(e) =>
                  setNewMember({ ...newMember, email: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Phone (optional)"
                value={newMember.phone}
                onChange={(e) =>
                  setNewMember({ ...newMember, phone: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
              />
              <label className="flex items-center gap-2 text-xs text-slate-700">
                <input
                  type="checkbox"
                  checked={newMember.showPublicEmail}
                  onChange={(e) =>
                    setNewMember({
                      ...newMember,
                      showPublicEmail: e.target.checked,
                    })
                  }
                />
                <span>Approve public email display</span>
              </label>
              <label className="flex items-center gap-2 text-xs text-slate-700">
                <input
                  type="checkbox"
                  checked={newMember.showPublicPhone}
                  onChange={(e) =>
                    setNewMember({
                      ...newMember,
                      showPublicPhone: e.target.checked,
                    })
                  }
                />
                <span>Approve public phone display</span>
              </label>
              <button
                type="submit"
                className="w-full min-h-[40px] rounded-md bg-[#0B1B2B] py-2 text-xs font-semibold text-white"
              >
                Add Team Profile
              </button>
            </form>

            <div className="lg:col-span-8 rounded-xl border border-slate-200 bg-white p-5 space-y-4">
              <h2 className="text-sm font-semibold text-[#0B1B2B]">
                Team Profiles ({team.length})
              </h2>
              <div className="space-y-4">
                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                {team.map((m: any) => (
                  <div
                    key={m.id}
                    className="rounded-lg border border-slate-200 p-4 space-y-3 text-xs"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1 flex-1 min-w-[200px]">
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-[#0B1B2B]">
                            {m.teamGroup}
                          </span>
                          <span className="font-semibold text-sm text-[#0B1B2B]">
                            {m.name}
                          </span>
                        </div>
                        <div className="font-medium text-amber-800">
                          {m.designation}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteTeamMember(m.id)}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded"
                        title="Delete Team Member"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        defaultValue={m.designation}
                        onBlur={(e) =>
                          updateTeamMember(m.id, { designation: e.target.value })
                        }
                        className="rounded border border-slate-300 px-2.5 py-1.5"
                      />
                      <select
                        defaultValue={m.teamGroup}
                        onChange={(e) =>
                          updateTeamMember(m.id, { teamGroup: e.target.value })
                        }
                        className="rounded border border-slate-300 px-2.5 py-1.5 bg-white"
                      >
                        <option value="LEADERSHIP">LEADERSHIP</option>
                        <option value="OPERATIONAL">OPERATIONAL</option>
                      </select>
                      <input
                        type="email"
                        defaultValue={m.email || ""}
                        placeholder="Email (Pending confirmation)"
                        onBlur={(e) =>
                          updateTeamMember(m.id, { email: e.target.value })
                        }
                        className="rounded border border-slate-300 px-2.5 py-1.5"
                      />
                      <input
                        type="text"
                        defaultValue={m.phone || ""}
                        placeholder="Phone"
                        onBlur={(e) =>
                          updateTeamMember(m.id, { phone: e.target.value })
                        }
                        className="rounded border border-slate-300 px-2.5 py-1.5"
                      />
                    </div>

                    <textarea
                      rows={2}
                      defaultValue={m.bio}
                      onBlur={(e) =>
                        updateTeamMember(m.id, { bio: e.target.value })
                      }
                      className="w-full rounded border border-slate-300 px-2.5 py-1.5"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex flex-wrap gap-3">
                        <label className="flex items-center gap-1.5">
                          <input
                            type="checkbox"
                            checked={!!m.showPublicEmail}
                            onChange={(e) =>
                              updateTeamMember(m.id, {
                                showPublicEmail: e.target.checked,
                              })
                            }
                          />
                          <span>Public Email</span>
                        </label>
                        <label className="flex items-center gap-1.5">
                          <input
                            type="checkbox"
                            checked={!!m.showPublicPhone}
                            onChange={(e) =>
                              updateTeamMember(m.id, {
                                showPublicPhone: e.target.checked,
                              })
                            }
                          />
                          <span>Public Phone</span>
                        </label>
                        <label className="flex items-center gap-1.5">
                          <input
                            type="checkbox"
                            checked={!!m.isPublished}
                            onChange={(e) =>
                              updateTeamMember(m.id, {
                                isPublished: e.target.checked,
                              })
                            }
                          />
                          <span>Published</span>
                        </label>
                      </div>

                      <label className="cursor-pointer rounded border border-slate-300 px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50">
                        {m.photoUrl ? "Replace Photo" : "Upload Real Photo"}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleTeamPhotoUpload(m.id, e)}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* H. SUBSCRIPTION MANAGEMENT */}
        {tab === "plans" && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <div>
              <h2 className="text-base font-semibold text-[#0B1B2B]">
                Membership &amp; Freemium Plan Configuration
              </h2>
              <p className="text-xs text-slate-500">
                Free membership is active by default. Premium plans remain
                modular and can be enabled when ready.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              {plans.map((p: any) => (
                <div
                  key={p.id}
                  className="rounded-lg border border-slate-200 p-5 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                        {p.code}
                      </span>
                      <span className="text-xs font-semibold text-slate-600">
                        {p._count?.users ?? 0} users
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-[#0B1B2B]">
                      {p.name}
                    </h3>
                    <p className="text-xs text-slate-600">{p.description}</p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-700">
                      {p.priceLabel}
                    </span>
                    <button
                      type="button"
                      disabled={p.isDefault}
                      onClick={() => togglePlan(p.id, !p.isEnabled)}
                      className={`rounded px-3 py-1.5 text-xs font-semibold ${
                        p.isEnabled
                          ? "bg-teal-700 text-white"
                          : "bg-slate-200 text-slate-700"
                      } disabled:opacity-60`}
                    >
                      {p.isEnabled ? "Enabled" : "Disabled"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
          </div>
        </div>
      </div>
    </div>
  );
}
