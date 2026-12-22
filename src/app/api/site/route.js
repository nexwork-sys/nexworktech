import { connectDB } from "@/lib/mongodb";
import { GalleryItem, Review, Setting, Service, PortfolioProject } from "@/lib/models";
import { DEFAULT_GALLERY, DEFAULT_OWNER, DEFAULT_SERVICES, DEFAULT_PROJECTS } from "@/lib/defaults";
import { connection } from "next/server";
import { json } from "@/lib/api";

// Pehli request par default content DB mein daal deta hai (har cheez sirf ek baar)
async function seedOnce() {
  const strip = ({ id, ...rest }) => rest; // eslint-disable-line no-unused-vars

  if (!(await Setting.exists({ key: "seeded" }))) {
    await GalleryItem.insertMany(DEFAULT_GALLERY.map(strip));
    await Setting.create({ key: "owner", value: DEFAULT_OWNER });
    await Setting.create({ key: "seeded", value: true });
  }

  // v2: AI + AIoT services, admin-managed projects, PCB hatana
  if (!(await Setting.exists({ key: "seeded_v2" }))) {
    if (!(await Service.estimatedDocumentCount())) await Service.insertMany(DEFAULT_SERVICES);
    if (!(await PortfolioProject.estimatedDocumentCount())) await PortfolioProject.insertMany(DEFAULT_PROJECTS);
    await GalleryItem.deleteMany({ title: "6-Layer High-Speed Embedded Controller PCB" }); // purana sample
    await GalleryItem.updateMany({ category: { $nin: ["AI Automation", "AIoT"] } }, { $set: { category: "AIoT" } });
    await Setting.create({ key: "seeded_v2", value: true });
  }

  // v3: Industrial service, 10 featured builds (5 AI / 4 AIoT / 1 Industrial), 4 client projects — sirf jo missing hai wahi add hota hai
  if (!(await Setting.exists({ key: "seeded_v3" }))) {
<<<<<<< HEAD
=======
    if (!(await Service.exists({ kind: "industrial" }))) await Service.create(DEFAULT_SERVICES.find((x) => x.kind === "industrial"));
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
    for (const g of DEFAULT_GALLERY) {
      if (!(await GalleryItem.exists({ title: g.title }))) await GalleryItem.create(strip(g));
    }
    for (const p of DEFAULT_PROJECTS) {
      await PortfolioProject.updateOne({ name: p.name }, { $set: p }, { upsert: true });
    }
    await Setting.create({ key: "seeded_v3", value: true });
  }
<<<<<<< HEAD

  // v4: Website & App service
  if (!(await Setting.exists({ key: "seeded_v4" }))) {
    if (!(await Service.exists({ kind: "web" }))) await Service.create(DEFAULT_SERVICES.find((x) => x.kind === "web"));
    await Setting.create({ key: "seeded_v4", value: true });
  }
=======
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
}

// Public: sirf wahi data jo website par dikhna hai (reviews ki email nahi)
export async function GET() {
  await connection(); // hamesha request time par chalao (build ke waqt DB nahi)
  await connectDB();
  await seedOnce();
<<<<<<< HEAD
  const [services, gallery, projects, featured, owner, content] = await Promise.all([
    Service.find({ kind: { $ne: "industrial" } }).sort({ order: 1, createdAt: 1 }),
    GalleryItem.find({ category: { $ne: "Industrial Automation" } }).sort({ createdAt: -1 }),
    PortfolioProject.find().sort({ order: 1, createdAt: 1 }),
    Review.find({ featured: true }).sort({ createdAt: -1 }), // jitne admin ne chune utne
    Setting.findOne({ key: "owner" }),
    Setting.findOne({ key: "content" }),
  ]);
  return json({
    content: content?.value || null,
=======
  const [services, gallery, projects, featured, owner] = await Promise.all([
    Service.find().sort({ order: 1, createdAt: 1 }),
    GalleryItem.find().sort({ createdAt: -1 }),
    PortfolioProject.find().sort({ order: 1, createdAt: 1 }),
    Review.find({ featured: true }).sort({ createdAt: -1 }), // jitne admin ne chune utne
    Setting.findOne({ key: "owner" }),
  ]);
  return json({
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
    services,
    gallery,
    projects,
    owner: { ...DEFAULT_OWNER, ...(owner?.value || {}) },
    reviews: featured.map((r) => {
      const o = r.toJSON();
      delete o.email;
      return o;
    }),
  });
}
