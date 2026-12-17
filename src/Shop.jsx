import {
  Stethoscope,
  HeartPulse,
  Pill,
  Smile,
  Wind,
  ShieldPlus,
  Activity,
  Flower2,
  Droplets,
  PackageCheck,
} from "lucide-react";
import "./pharmacy.css";
import React, { useState } from "react";
import {
  Search,
  FileUp,
  Heart,
  ArrowRight,
  ShoppingBag,
  Clock3,
  Truck,
  FlaskConical,
  ChevronRight,
  Check,
  ClipboardList,
  Store,
  Plus,
  MapPin,
} from "lucide-react";
import { api, money } from "./api";
import { Modal, Field, ErrorBox, Button, go } from "./UI";
import { uploadFile } from "./Portal";
const taxPrice = (i) =>
  Number(i.selling_price_paise) +
  Math.round((i.selling_price_paise * i.tax_bps) / 10000);
const value = (i) => i.price_paise ?? taxPrice(i);
const unique = (arr) => [...new Set(arr.filter(Boolean))];
const isPack = (i) => !!i.component_ids?.length;
const unit = (i) => i.pack || i.unit;
function ServiceImage({ item, lab, detail = false }) {
  const fallback = lab ? "/images/sample-vial.png" : "/images/capsule.png";
  return (
    <div className={detail ? "service-image-detail" : "shop-photo"}>
      <img
        key={item.image_url || fallback}
        src={item.image_url || fallback}
        loading={detail ? "eager" : "lazy"}
        alt={detail ? item.name : ""}
        referrerPolicy="no-referrer"
        onLoad={(e) => {
          const image = e.currentTarget;
          const ratio = image.naturalWidth / image.naturalHeight;
          image.dataset.landscape = String(
            Boolean(
              !detail &&
              lab &&
              item.image_url &&
              !image.dataset.fallback &&
              ratio >= 1.32 &&
              ratio <= 2.2,
            ),
          );
        }}
        onError={(e) => {
          if (e.currentTarget.dataset.fallback) return;
          e.currentTarget.dataset.fallback = "1";
          e.currentTarget.src = fallback;
        }}
      />
    </div>
  );
}
function Price({ item }) {
  const mrp = Number(item.mrp_paise || item.list_price_paise),
    current = value(item);
  return (
    <div className="shop-price">
      <strong>{money(current)}</strong>
      {mrp > current && (
        <>
          <del>{money(mrp)}</del>
          <span>{Math.round((100 * (mrp - current)) / mrp)}% off</span>
        </>
      )}
    </div>
  );
}
function RxOrder({ close, notify }) {
  const [busy, setBusy] = useState(false),
    [err, error] = useState(""),
    [mode, setMode] = useState("pickup"),
    [key] = useState(() => crypto.randomUUID());
  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    error("");
    const f = new FormData(e.currentTarget);
    try {
      const doc = await uploadFile(f.get("rx"), "prescription");
      await api("/patient/orders", {
        method: "POST",
        body: {
          prescription_only: true,
          prescription_document_id: doc.id,
          request_key: key,
          delivery_mode: mode,
          delivery_address: f.get("address") || "",
        },
      });
      close();
      notify("Prescription sent for pharmacist review.");
      go("orders");
    } catch (e) {
      error(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <Modal title="Order with a prescription" onClose={() => !busy && close()}>
      <form onSubmit={submit}>
        <p>
          Send a clear copy with the patient name, date and medicines visible.
          Your pharmacist will check it and prepare a bill for you to review
          before payment. Your cart stays separate.
        </p>
        <Field label="Prescription · PDF, JPG or PNG up to 2 MB">
          <input
            type="file"
            required
            name="rx"
            accept="image/png,image/jpeg,application/pdf"
          />
        </Field>
        <Field label="Receive medicines">
          <select value={mode} onChange={(e) => setMode(e.target.value)}>
            <option value="pickup">Clinic pickup</option>
            <option value="delivery">Request delivery if eligible</option>
          </select>
        </Field>
        {mode === "delivery" && (
          <Field label="Complete address and PIN code">
            <textarea name="address" required minLength={10} maxLength={1500} />
          </Field>
        )}
        <ErrorBox error={err} />
        <Button busy={busy}>Send for review</Button>
      </form>
    </Modal>
  );
}
function healthIcon(group) {
  for (const [pattern, icon] of [
    [/heart|cardia|blood pressure/i, HeartPulse],
    [/diabet|sugar/i, Droplets],
    [/oral|dental/i, Smile],
    [/respirat|asthma/i, Wind],
    [/cold|immun|allerg/i, ShieldPlus],
    [/skin|hair|personal/i, Flower2],
    [/pain|joint/i, Activity],
  ])
    if (pattern.test(group)) return icon;
  return Pill;
}
function PharmacyBrowse({ groups, active, change, upload, account }) {
  return (
    <>
      <nav className="ph-shortcuts" aria-label="Pharmacy shortcuts">
        {[
          [FileUp, "Upload prescription", "Send for review", upload],
          [
            Stethoscope,
            "Find a doctor",
            "View appointments",
            () => go("doctors"),
          ],
          [FlaskConical, "Lab tests", "Browse checkups", () => go("lab-tests")],
          [
            PackageCheck,
            "Track orders",
            "View order history",
            () => account("orders"),
          ],
        ].map(([Icon, title, desc, action]) => (
          <button type="button" key={title} onClick={action}>
            <Icon size={28} strokeWidth={1.6} />
            <span>
              {title}
              <small>{desc}</small>
            </span>
            <ChevronRight size={16} />
          </button>
        ))}
      </nav>
      {!!groups.length && (
        <section className="ph-groups">
          <div>
            <h2>Browse by health condition</h2>
            {active && <button onClick={() => change("")}>Show all</button>}
          </div>
          <div className="ph-grid">
            {groups.map((g) => {
              const Icon = healthIcon(g);
              return (
                <button
                  key={g}
                  aria-pressed={g === active}
                  onClick={() => change(g === active ? "" : g)}
                >
                  <span>
                    <Icon size={24} strokeWidth={1.65} />
                  </span>
                  {g}
                </button>
              );
            })}
          </div>
        </section>
      )}
    </>
  );
}
export function Market({
  lab = false,
  items = [],
  select,
  query,
  onQuery,
  add,
  save,
  itemActions = {},
  authorize,
  notify,
  loading,
  error,
  reload,
}) {
  const [condition, setCondition] = useState("");
  const [group, choose] = useState(""),
    [filter, setFilter] = useState(""),
    [sort, order] = useState(""),
    [detail, open] = useState(null),
    [picked, pick] = useState([]),
    [rx, upload] = useState(false),
    [brand, setBrand] = useState("");
  const groups = unique(
    items.map((i) => (lab ? i.audience || i.category : i.category)),
  );
  const brands = lab ? [] : unique(items.map((i) => i.manufacturer)).sort();
  const healthGroups = lab
    ? []
    : unique(items.map((i) => i.health_group)).sort((a, b) =>
        a.localeCompare(b),
      );
  const health = healthGroups.includes(condition) ? condition : "";
  const matching = items.filter(
    (i) =>
      (!health || health === i.health_group) &&
      (!group || group === (lab ? i.audience || i.category : i.category)) &&
      (!brand || brand === i.manufacturer) &&
      [
        i.name,
        i.generic_name,
        i.manufacturer,
        i.category,
        i.health_group,
        i.sku,
        i.sample_type,
        i.audience,
        i.code,
        i.description,
        ...(i.component_ids || []).map(
          (id) => items.find((t) => t.id === id)?.name,
        ),
      ]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()) &&
      (!filter ||
        {
          tests: !isPack(i),
          packages: isPack(i),
          home: i.home_collection,
          available: i.sellable_stock > 0,
          delivery: i.home_delivery,
          otc: !i.prescription_required,
        }[filter]),
  );
  matching.sort((a, b) =>
    sort === "low"
      ? value(a) - value(b)
      : sort === "high"
        ? value(b) - value(a)
        : sort === "az"
          ? a.name.localeCompare(b.name)
          : sort === "time"
            ? a.turnaround_hours - b.turnaround_hours
            : lab
              ? Number(isPack(b)) - Number(isPack(a))
              : Number(b.sellable_stock > 0) - Number(a.sellable_stock > 0),
  );
  const selected = items.filter((i) => picked.includes(i.id));
  const check = (i) => (i.component_ids?.length ? i.component_ids : [i.id]);
  const overlap = (i) =>
    selected.find(
      (p) => p.id !== i.id && check(p).some((t) => check(i).includes(t)),
    );
  function toggle(i) {
    if (picked.includes(i.id)) pick(picked.filter((id) => id !== i.id));
    else if (overlap(i))
      notify("A test is already included in " + overlap(i).name + ".", "error");
    else pick([...picked, i.id]);
  }
  const action = (i) =>
    lab ? (
      <button
        className="shop-add"
        data-picked={picked.includes(i.id)}
        onClick={() => toggle(i)}
      >
        {picked.includes(i.id) ? (
          <>
            <Check size={15} />
            Added
          </>
        ) : (
          <>
            <Plus size={15} />
            Add
          </>
        )}
      </button>
    ) : (
      <button
        className="shop-add"
        disabled={!(i.sellable_stock > 0) || itemActions["add:" + i.id]}
        onClick={() => add(i.id)}
      >
        {i.sellable_stock > 0 ? (
          <>
            <Plus size={15} />
            {itemActions["add:" + i.id] ? "Adding" : "Add"}
          </>
        ) : (
          "Sold out"
        )}
      </button>
    );
  const detailItem = items.find((i) => i.id === detail);
  const goAccount = (target) => authorize(() => go(target));
  const reset = () => {
    choose("");
    setCondition("");
    setBrand("");
    setFilter("");
    onQuery("");
    order("");
  };
  const options = lab
    ? [
        ["", "All"],
        ["tests", "Tests"],
        ["packages", "Checkups"],
        ["home", "Home collection"],
      ]
    : [
        ["", "All"],
        ["available", "In stock"],
        ["delivery", "Home delivery"],
        ["otc", "Non-prescription"],
      ];
  return (
    <div className={"market " + (lab ? "diagnostics" : "chemist")}>
      <div className="market-hero">
        <div className="shop-wrap">
          <div className="market-main">
            <h1>{lab ? "Lab tests & checkups" : "Pharmacy"}</h1>
            <label className="market-search">
              <Search size={20} />
              <input
                type="search"
                aria-label={lab ? "Search lab tests" : "Search pharmacy"}
                value={query}
                onChange={(e) => {
                  onQuery(e.target.value);
                }}
                placeholder={
                  lab
                    ? "Search a test, checkup or sample"
                    : "Search medicines, brands or ingredients"
                }
              />
            </label>
            <div className="market-links">
              {lab ? (
                <>
                  <button onClick={() => goAccount("reports")}>
                    <ClipboardList />
                    My bookings & reports
                  </button>
                  <button onClick={() => setFilter("home")}>
                    <MapPin />
                    Home collection
                  </button>
                </>
              ) : (
                <>
                  <button onClick={() => goAccount("wishlist")}>
                    <Heart /> Wishlist
                  </button>
                  <button onClick={() => goAccount("cart")}>
                    <ShoppingBag />
                    Cart
                  </button>
                </>
              )}
            </div>
          </div>
          <img
            className="market-art"
            src={lab ? "/images/microscope.png" : "/images/capsule.png"}
            alt=""
          />
        </div>
      </div>
      <div className="shop-wrap">
        {!lab && (
          <PharmacyBrowse
            groups={healthGroups}
            active={health}
            change={(value) => {
              reset();
              setCondition(value);
            }}
            upload={() => authorize(() => upload(true))}
            account={goAccount}
          />
        )}
        <div className="market-tools">
          <div className="shop-tabs">
            {options.map(([k, title]) => (
              <button
                aria-pressed={k === filter}
                key={k}
                onClick={() => {
                  setFilter(k);
                }}
              >
                {title}
              </button>
            ))}
          </div>
          <div className="shop-selects">
            {brands.length > 0 && (
              <select
                aria-label="Brand"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
              >
                <option value="">All brands</option>
                {brands.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            )}
            <select
              aria-label="Sort results"
              value={sort}
              onChange={(e) => order(e.target.value)}
            >
              <option value="">Default order</option>
              <option value="low">Price · low to high</option>
              <option value="high">Price · high to low</option>
              <option value="az">Name · A–Z</option>
              {lab && <option value="time">Fastest reports</option>}
            </select>
          </div>
        </div>
        {!!groups.length && (
          <div className="market-groups">
            {["", ...groups].map((g) => (
              <button
                key={g}
                aria-pressed={g === group}
                onClick={() => {
                  choose(g);
                }}
              >
                {g || "All categories"}
              </button>
            ))}
          </div>
        )}
        <div className="market-count">
          <h2>
            {group ||
              (lab
                ? filter === "packages"
                  ? "Health checkups"
                  : "Available tests & checkups"
                : health || "Shop medicines & essentials")}{" "}
            <span>({matching.length})</span>
          </h2>
          {(health || group || query || filter || brand) && (
            <button onClick={reset}>Clear filters</button>
          )}
        </div>
        <ErrorBox error={error} />
        {error && (
          <button className="shop-add" onClick={reload}>
            Try again
          </button>
        )}
        {!matching.length && !error && (
          <div className="market-empty">
            {loading
              ? "Loading the clinic catalog…"
              : items.length
                ? "No matches. Try a different name or clear the filters."
                : "There are no listings available right now."}
          </div>
        )}
        <div className="market-grid">
          {matching.map((i) => (
            <article key={i.id} className="market-item">
              {!lab && (
                <button
                  className="shop-fave"
                  aria-label={"Save " + i.name}
                  disabled={itemActions["save:" + i.id]}
                  onClick={() => save(i.id)}
                >
                  <Heart size={18} />
                </button>
              )}
              <button className="market-preview" onClick={() => open(i.id)}>
                <ServiceImage item={i} lab={lab} />
                <div className="market-name">
                  <small>
                    {lab
                      ? isPack(i)
                        ? i.component_ids.length + " tests included"
                        : i.sample_type
                      : i.manufacturer || i.category || "Pharmacy"}
                  </small>
                  <h3>{i.name}</h3>
                  {!lab && (
                    <span>
                      {unit(i)}
                      {i.prescription_required
                        ? " · Prescription required"
                        : ""}
                    </span>
                  )}
                </div>
              </button>
              {lab ? (
                <div className="market-info">
                  <span>
                    <Clock3 />
                    Reports in ~{i.turnaround_hours}h
                  </span>
                  <span>
                    <MapPin />
                    {i.home_collection ? "Home or clinic" : "Clinic only"}
                  </span>
                </div>
              ) : (
                <div className="market-info">
                  <span>
                    {i.home_delivery ? <Truck /> : <Store />}
                    {i.home_delivery ? "Delivery or pickup" : "Clinic pickup"}
                  </span>
                  {i.sellable_stock > 0 && (
                    <span className="ph-stock">
                      {i.sellable_stock <= 5
                        ? "Only " + i.sellable_stock + " left"
                        : "In stock"}
                    </span>
                  )}
                </div>
              )}
              <div className="shop-bottom">
                <Price item={i} />
                {action(i)}
              </div>
              {lab && (
                <button className="lab-more" onClick={() => open(i.id)}>
                  {isPack(i)
                    ? "Included tests & preparation"
                    : "Preparation & details"}{" "}
                  <ChevronRight size={15} />
                </button>
              )}
            </article>
          ))}
        </div>
        <p className="market-footnote">
          {lab
            ? "Report times are estimates. Home collection depends on available slots."
            : "Prices include estimated GST for the next available batch. The pharmacist confirms stock, eligibility and the final bill before payment."}
        </p>
        {lab && !!selected.length && (
          <aside className="test-tray">
            <div>
              <strong>
                {selected.length} selected ·{" "}
                {money(selected.reduce((s, t) => s + Number(t.price_paise), 0))}
              </strong>
              <small>{selected.map((i) => i.name).join(", ")}</small>
            </div>
            <button onClick={() => pick([])}>Clear</button>
            <button
              className="shop-add"
              onClick={() => select(selected.map((i) => i.id))}
            >
              Review & book <ArrowRight size={16} />
            </button>
          </aside>
        )}
      </div>
      {detailItem && (
        <Modal title={detailItem.name} onClose={() => open(null)}>
          <div className="market-detail">
            <ServiceImage item={detailItem} lab={lab} detail />
            <Price item={detailItem} />
            {lab ? (
              <>
                <p>
                  {detailItem.sample_type} · ~{detailItem.turnaround_hours}{" "}
                  hours ·{" "}
                  {detailItem.home_collection
                    ? "Home or clinic"
                    : "Clinic collection"}
                </p>
                {isPack(detailItem) && (
                  <>
                    <h3>Included tests</h3>
                    <ul>
                      {check(detailItem).map((id) => {
                        const t = items.find((x) => x.id === id);
                        return (
                          <li key={id}>
                            {t?.name}
                            {t?.preparation && <small>{t.preparation}</small>}
                          </li>
                        );
                      })}
                    </ul>
                  </>
                )}
                <h3>Preparation</h3>
                <p>
                  {detailItem.preparation ||
                    "Check with the lab before collection."}
                </p>
              </>
            ) : (
              <>
                <p>
                  {[
                    detailItem.manufacturer,
                    unit(detailItem),
                    detailItem.generic_name,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                <p>{detailItem.description}</p>
                <p>
                  {detailItem.prescription_required
                    ? "A prescription is required. "
                    : ""}
                  {detailItem.home_delivery
                    ? "Delivery or pickup"
                    : "Clinic pickup only"}
                </p>
              </>
            )}
            <div className="market-links">
              {action(detailItem)}
              <button onClick={() => open(null)}>Continue browsing</button>
            </div>
          </div>
        </Modal>
      )}
      {rx && <RxOrder close={() => upload(false)} notify={notify} />}
    </div>
  );
}
