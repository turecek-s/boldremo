// Per-route SEO content for crawlers and pre-rendering.
// Each route gets a unique title, description, and a hidden HTML
// fallback that non-JS crawlers (Bing, DuckDuckGo, AI bots) can read.

export type RouteSeo = {
  path: string;
  title: string;
  description: string;
  /** Hidden HTML body content (will be visually hidden via inline style). */
  bodyHtml: string;
  /** Optional absolute URL used for og:image and twitter:image. */
  ogImage?: string;
};

const HIDDEN_STYLE =
  "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;";

export const ROUTE_SEO: Record<string, RouteSeo> = {
  "/services": {
    path: "/services",
    title: "Bathroom Remodeling Services Houston | BoldREMO",
    description:
      "Bathroom remodeling, custom showers and tile in Houston, The Heights, River Oaks, Bellaire, Kingwood, Memorial, Humble and Rice Military.",
    bodyHtml: `
      <h1>Bathroom Remodeling Services in Houston, TX</h1>
      <p>Bathrooms that stay dry and are easier to use every day, built by one team. BoldREMO offers bathroom remodeling across Houston, The Heights, River Oaks, Bellaire, Kingwood, Memorial, Humble and Rice Military. We are fully insured, and plumbing and electrical work is done by licensed and registered plumbers and electricians.</p>
      <h2>Complete Bathroom Remodeling</h2>
      <p>A complete bathroom that works for your home and your daily routine. One team handles the layout, waterproofing, tile, and fixtures, so you are not coordinating the job yourself.</p>
      <h2>Tile and Flooring Installation</h2>
      <p>Tile that holds up to Houston humidity, installed so water stays where it belongs. We set subway tile, mosaic patterns, large format tile, porcelain, ceramic, and bathroom floors.</p>
      <h2>Custom Showers</h2>
      <p>A shower you enjoy using every day, built with proper waterproofing under the tile. Choose a walk-in shower, a frameless glass enclosure, and custom tile work.</p>
      <h2>Vanity and Cabinetry</h2>
      <p>Storage that makes mornings easier, installed to fit the room. We install vanities and bathroom cabinets so everything has a place.</p>
      <h2>Plumbing Fixtures</h2>
      <p>Faucets, toilets, and sinks that work right and keep working. Every fixture is installed by licensed and registered plumbers.</p>
      <p>Call BoldREMO at (832) 513-5737 or email info@boldremo.com to book your bathroom consult.</p>
      <p>Full master bath remodels from $30,000. Guest &amp; Hall Bath Remodel, from $15,000. Most guest and hall baths run $15,000 to $22,000, about 5 to 10 workdays. Prices include labor, waterproofing and setting materials. You choose your finishes (tile, vanity, fixtures, glass). Buy them yourself, or let us source them through our trade suppliers, ordered, checked and delivered for you.</p>

    `,
  },
  "/bathroom-remodel-cost-houston": {
    path: "/bathroom-remodel-cost-houston",
    title: "Bathroom Remodel Cost Houston TX: What to Budget | BoldREMO",
    description:
      "Bathroom remodel cost in Houston by project tier, from guest baths to spa-style master baths. Honest planning guide and a free rough estimate.",
    bodyHtml: `
      <h1>How Much Does a Bathroom Remodel Cost in Houston?</h1>
      <p>The honest answer is it depends, but here's how BoldREMO breaks it down so you know what to expect before you call anyone.</p>
      <h2>How BoldREMO Pricing Works</h2>
      <p>BoldREMO charges for labor and installation materials, waterproofing, GoBoard, thinset, grout, shower glass, and everything needed to do the job right. You choose your finishes (tile, vanity, fixtures, glass). Buy them yourself, or let us source them through our trade suppliers.</p>
      <h2>What You Pay BoldREMO</h2>
      <p>Guest &amp; Hall Bath Remodel, from $15,000. Most guest and hall baths run $15,000 to $22,000, about 5 to 10 workdays. Full <a href="/master-bathroom-remodel-houston/">master bath remodels</a> from $30,000. Spa-style master bath $50,000 and up.</p>
      <p>Prices include labor, waterproofing and setting materials. You choose your finishes (tile, vanity, fixtures, glass). Buy them yourself, or let us source them through our trade suppliers, ordered, checked and delivered for you.</p>
      <h2>What You Budget for Finish Materials</h2>
      <p>Smaller bathroom $2,000 to $6,000. Master bathroom $5,000 to $20,000+. Material costs vary significantly based on where you shop.</p>
      <h2>Total All-In Investment</h2>
      <p>Guest &amp; Hall Bath Remodel, from $15,000. Most guest and hall baths run $15,000 to $22,000, about 5 to 10 workdays. Full master bath remodels from $30,000. Spa-style master bath $50,000 and up.</p>
      <p>Prices include labor, waterproofing and setting materials. You choose your finishes (tile, vanity, fixtures, glass). Buy them yourself, or let us source them through our trade suppliers, ordered, checked and delivered for you.</p>
      <h2>What Drives Cost Up</h2>
      <p>Layout changes, larger tile formats, custom shower details, heated floors, quality stone, and bathroom size.</p>
      <h2>A Few Things People Ask</h2>
      <p>Why do remodel quotes vary so much? Because scope, materials, and layout changes all drive cost. Can I supply my own materials? Yes. How long does a remodel take? It depends on the scope, layout changes, and materials. We set the schedule in your written proposal before work starts.</p>
      <h2>How to Get an Accurate Number</h2>
      <p>Call (832) 513-5737 for a free rough estimate by phone. For exact pricing, schedule a $75 in-person consultation. The $75 is credited to your project.</p>
    `,
  },
  "/master-bathroom-remodel-houston": {
    path: "/master-bathroom-remodel-houston",
    title: "Master Bathroom Remodel in Houston | BoldREMO",
    description:
      "Full master bath remodels in Houston from $30,000. One team, hands-on owner, written scope and price, 2-year workmanship warranty.",
    bodyHtml: `
      <h1>Master Bathroom Remodel in Houston</h1>
      <p>Full master bath remodels from $30,000. Prices include labor, waterproofing and setting materials. You choose your finishes (tile, vanity, fixtures, glass). Buy them yourself, or let us source them through our trade suppliers, ordered, checked and delivered for you.</p>
    `,
  },
    "/tub-to-shower-conversion-houston": {
    path: "/tub-to-shower-conversion-houston",
    title: "Tub to Shower Conversion Houston TX | BoldREMO",
    description:
      "Replace your unused tub with a walk-in shower in Houston. Proper waterproofing, one team for the whole bathroom, 2-year workmanship warranty.",
    bodyHtml: `
      <h1>Tub to Shower Conversion in Houston, TX</h1>
      <p>Most bathtubs in Houston stop being used long before anyone does something about them. When you're ready, BoldREMO turns that unused tub into a custom walk-in shower, and while we're there, we transform the whole bathroom. New floor tile, vanity, toilet, fixtures, and mirror.</p>
      <h2>What's Included</h2>
      <p>Custom shower build with Schluter waterproofing and GoBoard backer, tile walls, center drain, frameless glass. New floor tile, vanity and sink, toilet, light fixtures and mirror. Optional linen cabinet. We supply all labor and installation materials.</p>
      <h2>Your Finishes</h2>
      <p>You choose your finishes (tile, vanity, fixtures, glass). Buy them yourself, or let us source them through our trade suppliers, ordered, checked and delivered for you. Finishes include: tile, toilet, vanity and sink, faucet and hardware, light fixtures, and mirror.</p>
      <h2>What It Costs</h2>
      <p>Most of our projects are full <a href="/master-bathroom-remodel-houston/">master bath remodels</a>, which start at $30,000. Finish materials are on top of that. Written proposal with exact numbers before work begins. Prices include labor, waterproofing and setting materials. You choose your finishes (tile, vanity, fixtures, glass). Buy them yourself, or let us source them through our trade suppliers, ordered, checked and delivered for you.</p>
      <h2>How Long It Takes</h2>
      <p>The schedule depends on the scope of work and the materials you choose. We set it in your written proposal before work starts.</p>
      <h2>FAQs</h2>
      <p>Yes, we can do shower-only work. Most of our projects are full master bath remodels, which start at $30,000. For a shower-only job you get a written proposal with exact numbers after we see the space. We work with tile you've purchased. We install frameless glass through a local Houston supplier.</p>
      <p>Call BoldREMO at (832) 513-5737 or email info@boldremo.com. Serving The Heights, River Oaks, Bellaire, Kingwood, Memorial, Humble, Rice Military and all of Houston.</p>
    `,
  },
  "/gallery": {
    path: "/gallery",
    title: "Real Bathroom Remodel Photos in Houston | BoldREMO",
    description:
      "Real BoldREMO bathroom remodels across the Houston area, from The Heights and Bellaire to Kingwood and Humble. Walk-in showers, tubs and tile.",
    bodyHtml: `
      <h1>BoldREMO Bathroom Remodel Gallery, Houston, TX</h1>
      <p>Real bathrooms we have finished for Houston homeowners: showers that stay dry, layouts that are easier to use, and tile work built to last. Browse BoldREMO projects across Houston, The Heights, River Oaks, Bellaire, Kingwood, Memorial, Humble and Rice Military, including tile work, custom showers, vanities, and full bathroom renovations.</p>
      <h2>Featured Project Types</h2>
      <p>Master Bath Transformation in River Oaks featuring a glass walk-in shower with porcelain tile and freestanding tub, a $29,000 renovation.</p>
      <p>Suite Renovation in Bellaire with a chandelier, custom glass shower, and premium finishes, a $42,000 transformation.</p>
      <p>Spa-Style Retreat in River Oaks featuring a decorative tile accent wall and freestanding soaking tub, a $38,000 project.</p>
      <p>Accessible Walk-In Bath in Houston Heights with a walk-in tub, LED lighting, and porcelain tile, designed for comfort and elegance.</p>
      <h2>What Our Gallery Showcases</h2>
      <p>Glass walk-in showers, frameless enclosures, freestanding soaking tubs, ceramic and porcelain tile work, new vanities, modern fixtures, and complete spa-style bathroom retreats. Every photo is a real BoldREMO project completed in the greater Houston area, and a bathroom a homeowner now uses every day. Each one is planned around the home and how it is used, with one team handling the work and proper waterproofing on every shower.</p>
      <p>Ready to transform your bathroom? Call BoldREMO at (832) 513-5737 or email info@boldremo.com.</p>
    `,
  },
  "/about": {
    path: "/about",
    title: "About BoldREMO | Houston Bathroom Remodeling Company",
    description:
      "Meet BoldREMO, Houston's trusted bathroom remodeling team. Insured, with licensed plumbers and electricians, transparent pricing, and quality craftsmanship.",
    bodyHtml: `
      <h1>About BoldREMO, Houston's Bathroom Remodeling Team</h1>
      <p>BoldREMO builds bathrooms that feel good to use, stay dry, and get finished without you managing several contractors. Founded by Stan, our team brings over a decade of hands-on experience to full bathroom remodels across Houston, The Heights, River Oaks, Bellaire, Kingwood, Memorial, Humble and Rice Military.</p>
      <h2>Our Values</h2>
      <p>Done right the first time, with careful work on every project. No surprises, with transparent pricing and no hidden costs. Peace of mind: fully insured, with licensed and registered plumbers and electricians. A bathroom that fits your home, designed around your space. Clear updates while the work is underway. 2-year workmanship warranty.</p>
      <h2>Why Homeowners Choose BoldREMO</h2>
      <p>One team handles your job, and Stan is in your home from the first measurement to the final walkthrough. We are fully insured, and plumbing and electrical work is done by licensed and registered plumbers and electricians. Every BoldREMO job comes with a 2-year workmanship warranty. If something we installed isn't right, we come back and make it right.</p>
      <h2>Get In Touch</h2>
      <p>Call Stan and the BoldREMO team at (832) 513-5737 or email info@boldremo.com to book your bathroom consult.</p>
    `,
  },
  "/resources": {
    path: "/resources",
    title: "Bathroom Remodeling Resources & Planning Guides | BoldREMO",
    description:
      "Free bathroom remodeling guides, cost breakdowns, planning checklists, and tips from Houston's BoldREMO team. Plan your renovation with confidence.",
    bodyHtml: `
      <h1>Bathroom Remodeling Resources and Planning Guides</h1>
      <p>BoldREMO's free planning resources help Houston homeowners make informed decisions about their bathroom renovation. Browse our guides on budgeting, layout, materials, and timelines.</p>
      <h2>Complete Bathroom Remodel Planning Guide</h2>
      <p>Everything you need to know before starting your bathroom renovation, from budgeting to timeline expectations. Measure your space accurately before shopping for fixtures, consider traffic flow and door swing, plan for ventilation, and account for plumbing locations.</p>
      <h2>Bathroom Remodeling Cost Breakdown</h2>
      <p>Labor typically accounts for 40 to 50 percent of total cost. Tile installation runs $10 to $50 per square foot installed. Vanity and fixtures range from $500 to $5,000+ depending on quality. Always add 15 to 20 percent contingency for unexpected issues.</p>
      <h2>Tile Selection and Installation Tips</h2>
      <p>Choose larger tiles to make small bathrooms appear bigger. Use slip-resistant tiles in shower areas for safety. Consider grout color carefully, it dramatically affects the final look.</p>
      <h2>Plumbing and Fixture Considerations</h2>
      <p>Plan plumbing changes early to avoid costly mid-project surprises. Choose water-efficient fixtures to reduce long-term utility bills. Always work with licensed plumbers for any major plumbing work.</p>
      <p>Download our free planning checklist or call BoldREMO at (832) 513-5737.</p>
    `,
  },
  "/bathroom-fit": {
    path: "/bathroom-fit",
    title: "Bathroom Remodel Options & Fit Check Houston | BoldREMO",
    description:
      "Take a quick bathroom fit check to see which BoldREMO remodel option matches your Houston project and get a rough next step.",
    bodyHtml: `
      <h1>Is BoldREMO a fit for your bathroom?</h1>
      <p>Answer a few quick questions to see which bathroom remodel option fits your home.</p>
    `,
  },
  "/contact": {
    path: "/contact",
    title: "Contact BoldREMO | Houston Bathroom Remodeling Consultation",
    description:
      "Contact BoldREMO for a free rough estimate or $75 in-home design consult. Call (832) 513-5737. Houston bathroom remodeling experts.",
    bodyHtml: `
      <h1>Contact BoldREMO, Book Your Houston Bathroom Consult</h1>
      <p>Tell us what is not working in your bathroom. We will talk through a bathroom that stays dry, is easier to use, and is built by one team. Get a free rough estimate by phone or email, or book a $75 in-home design consultation with BoldREMO.</p>
      <h2>Phone</h2>
      <p>Call us at (832) 513-5737 Monday through Friday, 8:00 AM to 6:00 PM, and Saturday, 9:00 AM to 2:00 PM.</p>
      <h2>Email</h2>
      <p>Email us at info@boldremo.com, we typically respond within one business day.</p>
      <h2>Service Area</h2>
      <p>BoldREMO serves Houston, The Heights, River Oaks, Bellaire, Kingwood, Memorial, Humble and Rice Military.</p>
      <h2>How Our Estimates Work</h2>
      <p>Step 1: Free rough estimate by phone or email, no home visit required. Step 2: $75 in-home design consult with detailed measurements and realistic pricing, credited to your project. Step 3: Written proposal and timeline with itemized costs and material selections.</p>
    `,
  },
  "/service-areas/houston": {
    path: "/service-areas/houston",
    title: "Bathroom Remodeling Houston TX | BoldREMO",
    description:
      "Bathroom remodeling across Houston by one insured team. Every shower waterproofed, 2-year workmanship warranty. Free rough estimate by phone or text.",
    bodyHtml: `
      <h1>Bathroom Remodeling in Houston, TX</h1>
      <p>A bathroom that stays dry in Houston humidity and is easier to use every day. BoldREMO is one team that handles the whole remodel across Houston neighborhoods including The Heights, River Oaks, Bellaire, Kingwood, Memorial, Humble and Rice Military. Every shower gets proper waterproofing, plumbing and electrical work is done by licensed and registered plumbers and electricians, and each job is backed by a 2-year workmanship warranty.</p>
      <h2>Houston Bathroom Remodeling Services</h2>
      <p>Complete bathroom renovations, custom tile installation, shower and tub conversions, vanity and countertop installation, plumbing fixture upgrades, and flooring services.</p>
      <h2>What Houston homeowners deal with in older bathrooms</h2>
      <p>Older Houston homes often have aging plumbing, worn subfloors, and bathrooms that were not waterproofed well. In Houston humidity, moisture behind tile can lead to soft floors and mold, so the prep matters as much as the finish. A new surface cannot solve a problem that is still hidden underneath it.</p>
      <p>Many homeowners want to replace a dated tub they rarely use with a walk-in shower that is easier to get in and out of. Full <a href="/master-bathroom-remodel-houston/">master bathroom remodels</a> and guest or hall bathroom remodels are common projects, especially when several finishes and fixtures are ready to be updated together. The right scope depends on how the room is used and what needs attention behind the walls.</p>
      <p>We check the subfloor and plumbing before new tile goes in, and every shower gets proper waterproof prep. Plumbing and electrical work is done by licensed and registered plumbers and electricians. You get a clear written scope before work starts, one team handles the job start to finish, and every job is backed by a 2-year workmanship warranty.</p>
      <p>That process helps us deal with the cause of wear, not just cover it up. It also gives you a clear picture of what is included before you approve the work. If you are comparing options for an older bathroom, <a href="/bathroom-fit/">see if BoldREMO is a fit for your project</a> and tell us what you want to change.</p>
      <p>Call BoldREMO at (832) 513-5737 or email info@boldremo.com to book your Houston bathroom consult.</p>
    `,
  },
  "/service-areas/heights": {
    path: "/service-areas/heights",
    title: "Bathroom Remodeling Houston Heights | BoldREMO",
    description:
      "Heights bathroom remodeling for 1920s bungalows and new builds, from tight hall baths to design-driven master suites. Book a $75 consult, (832) 513-5737.",
    bodyHtml: `
      <h1>Bathroom Remodeling in Houston Heights</h1>
      <p>Keep the character of your Heights home and get a bathroom that works for today. BoldREMO remodels bathrooms in Houston Heights bungalows and craftsman homes, and checks the older plumbing before work starts so there are fewer surprises.</p>
      <h2>Heights-Specific Expertise</h2>
      <p>Older Heights homes need careful planning around existing plumbing, original tile, and tight layouts. One team handles the whole job, keeps work areas clean, gives you clear updates, and stands behind the finished bathroom with a 2-year workmanship warranty.</p>
      <p>Call BoldREMO at (832) 513-5737 to book your Heights bathroom consult.</p>
    `,
  },
  "/service-areas/bellaire": {
    path: "/service-areas/bellaire",
    title: "Bathroom Remodeling Bellaire TX | BoldREMO",
    description:
      "Bellaire bathroom remodeling for original ranch homes and newer two-stories, scheduled around the school day. Book a $75 design consult, (832) 513-5737.",
    bodyHtml: `
      <h1>Bathroom Remodeling in Bellaire, TX</h1>
      <p>Hall baths that are easy to clean and hold up to daily family use, and master baths that make mornings easier. BoldREMO remodels bathrooms for Bellaire families, with one team handling the job and work planned around the school day.</p>
      <h2>Bellaire Bathroom Renovation</h2>
      <p>From master baths to durable, family-friendly hall bathrooms, our Bellaire projects include custom tile, walk-in showers, and double vanities. Every shower is properly waterproofed before tile goes on, and every job carries a 2-year workmanship warranty. BoldREMO is a City of Bellaire Registered Builder / General Contractor (Registration #REG14189). This is a city registration, not a state license.</p>
      <p>Call BoldREMO at (832) 513-5737 to book your Bellaire bathroom consult.</p>
    `,
  },
  "/service-areas/river-oaks": {
    path: "/service-areas/river-oaks",
    title: "Bathroom Remodeling River Oaks | BoldREMO",
    description:
      "River Oaks bathroom remodeling built to your designer's drawings, from primary suites to powder rooms. Book a $75 consult, (832) 513-5737.",
    bodyHtml: `
      <h1>Bathroom Remodeling in River Oaks</h1>
      <p>A finished bathroom that matches the plan. BoldREMO builds River Oaks bathrooms to your drawings or your designer's, with careful work in a lived-in home and clear updates along the way. Our River Oaks projects feature porcelain tile, frameless glass, freestanding soaking tubs, and heated floors.</p>
      <h2>Spa-Quality Craftsmanship</h2>
      <p>Tile lines read straight, grout joints stay consistent, and hardware lands where the drawings put it. We protect finished floors, art, and woodwork in the rest of the house, and our work is covered by a 2-year workmanship warranty.</p>
      <p>Call BoldREMO at (832) 513-5737 to book your River Oaks bathroom consult.</p>
    `,
  },
  "/blog": {
    path: "/blog",
    title: "Blog | BoldREMO Bathroom Remodeling Houston",
    description:
      "Bathroom remodeling guides, project breakdowns, and honest cost information from BoldREMO, Houston's bathroom remodeling company.",
    bodyHtml: `
      <h1>BoldREMO Blog</h1>
      <p>Project breakdowns, honest pricing, and practical guidance from the BoldREMO bathroom remodeling crew serving Houston, The Heights, River Oaks, Bellaire, Kingwood, Memorial, Humble and Rice Military. Call (832) 513-5737. Planning a <a href="/master-bathroom-remodel-houston/">master bathroom remodel</a>?</p>
    `,
  },
  "/blog/walk-in-tub-installation-houston": {
    path: "/blog/walk-in-tub-installation-houston",
    title: "Walk-In Tub Installation Houston | BoldREMO",
    description:
      "Considering a walk-in tub for aging in place? See what a proper walk-in tub installation involves in a Houston bathroom remodel.",
    bodyHtml: `
      <h1>Walk-In Tub Installation Houston: What Goes Into an Aging-in-Place Bathroom Remodel</h1>
      <p>A walk-in tub installation in Houston involves floor leveling, full waterproofing, plumbing changes, door seal testing, and finish tile work. We install walk-in tubs as part of a full bathroom remodel. Full master bath remodels start at $30,000, and you get a written proposal with exact numbers after we see the space. Prices include labor, waterproofing and setting materials. You choose your finishes (tile, vanity, fixtures, glass). Buy them yourself, or let us source them through our trade suppliers, ordered, checked and delivered for you. BoldREMO serves Houston, the Heights, Bellaire, River Oaks, Kingwood, and Memorial. Call (832) 513-5737.</p>
    `,
  },
  "/blog/kingwood-bathroom-remodel": {
    path: "/blog/kingwood-bathroom-remodel",
    title: "Kingwood Bathroom Remodel: Before and After | BoldREMO",
    description:
      "See a Kingwood bathroom remodel by BoldREMO: dated tile and an old tub replaced with large-format wall tile, a full-width niche and gold fixtures.",
    ogImage: "https://www.boldremo.com/blog/kingwood-bathroom-remodel/kingwood-bathroom-remodel-after-tub-shower.webp",
    bodyHtml: `
      <h1>Kingwood Bathroom Remodel: Dated Tile Tub Surround to a Bright Modern Bath</h1>
      <p>In this Kingwood bathroom remodel, we replaced a dated square-tile tub surround, speckled floor tile and a tired vanity with large-format wall tile to the ceiling, a full-width blush tile niche, brushed gold fixtures and a furniture-style vanity. For this Kingwood bathroom remodel, the goal was a bathroom that feels bright and calm, is easy to clean in Houston humidity, and shows the kind of finish work we do for clients every day. Our team has remodeled 200+ bathrooms across the Houston area, including Kingwood, the Heights, Bellaire, Memorial and River Oaks.</p>
      <p>If you are planning a full master bathroom remodel, see our <a href="/master-bathroom-remodel-houston/">master bathroom remodel</a> page.</p>
    `,
  },
  "/press": {
    path: "/press",
    title: "Press, Partners & Recognition | BoldREMO Houston",
    description:
      "BoldREMO partners with Houston's leading suppliers to deliver bathroom remodels across Houston, from The Heights to Kingwood and Humble.",
    bodyHtml: `
      <h1>BoldREMO Press, Partners &amp; Recognition</h1>
      <p>BoldREMO partners with Houston's leading suppliers to deliver bathroom remodels across Houston, The Heights, River Oaks, Bellaire, Kingwood, Memorial, Humble and Rice Military.</p>
      <h2>Trusted Suppliers</h2>
      <p>Ferguson Bath Kitchen &amp; Lighting.</p>
      <h2>Certifications</h2>
      <p>Insured Texas contractor, with licensed and registered plumbers and electricians. Call (832) 513-5737.</p>
    `,
  },
  "/realtors-designers": {
    path: "/realtors-designers",
    title: "Realtor & Designer Partnerships | BoldREMO Houston",
    description:
      "Refer your clients to BoldREMO. Earn referral fees, give clients trade-priority scheduling, and partner with Houston's trusted bathroom remodeler.",
    bodyHtml: `
      <h1>For Realtors, Interior Designers &amp; Architects</h1>
      <p>Your clients get a bathroom done right, with one team and clear updates along the way. That protects your reputation. BoldREMO partners with Houston realtors, interior designers, and architects across Heights, Bellaire, River Oaks, Kingwood, and Memorial.</p>
      <h2>Why partner with BoldREMO</h2>
      <p>Generous referral fees on every closed project. Trade-priority scheduling for your clients. Professional after photos for your listings and portfolio. A client experience that protects your reputation: one team, transparent pricing, clean job sites, and clear updates while the work is underway.</p>
      <h2>How partnership works</h2>
      <p>1. Apply through our partnership form. 2. Quick 15-minute intro call to align on referral terms. 3. Start referring clients and earning fees on closed projects.</p>
      <h2>Co-marketing benefits</h2>
      <p>Featured logo and link on our Press &amp; Partners page, trade pricing on the $75 in-home design consult, joint social media features, first access to project photography, and a quarterly partner email with Houston market trends.</p>
      <p>Apply today or call BoldREMO at (832) 513-5737.</p>
    `,
  },
  "/service-areas/kingwood": {
    path: "/service-areas/kingwood",
    title: "Bathroom Remodeling Kingwood TX | BoldREMO",
    description:
      "Kingwood bathroom remodeling for 1970s to 2000s homes: garden tubs out, walk-in showers in. Book a $75 design consult, (832) 513-5737.",
    bodyHtml: `
      <h1>Bathroom Remodeling in Kingwood, TX</h1>
      <p>A master bath that is easier to use and a walk-in shower that stays dry, from one team that stays with the job. BoldREMO brings over a decade of hands-on experience to Kingwood, Houston's "Livable Forest," where many bathrooms still have garden tubs nobody uses and worn fiberglass surrounds.</p>
      <h2>Kingwood Bathroom Renovation Services</h2>
      <p>Full bathroom remodels, custom tile and shower installation, vanity upgrades, and accessibility renovations for Kingwood homes. We work clean, communicate daily, plan tile work around soil movement, and back the job with a 2-year workmanship warranty. Whether you're updating a <a href="/master-bathroom-remodel-houston/">master bath</a> in Kings Manor or renovating a guest bathroom in Forest Cove, BoldREMO brings over a decade of hands-on experience to every project.</p>
      <p>Call BoldREMO at (832) 513-5737 to book your Kingwood bathroom consult.</p>
    `,
  },
  "/service-areas/memorial": {
    path: "/service-areas/memorial",
    title: "Memorial Bathroom, Shower & Tub Remodeling | BoldREMO",
    description:
      "Bathroom, shower and bathtub remodeling in Memorial and the Villages. Insured team, 2-year workmanship warranty. Call for a free rough estimate.",
    bodyHtml: `
      <h1>Bathroom Remodeling in Memorial, Houston</h1>
      <p>A bathroom that finally matches the rest of your Memorial home, with a proposal that reflects what is behind the wall. BoldREMO remodels bathrooms across Memorial, a heavily wooded area of large lots near Memorial Park and the Villages, with a mix of new-builds and older homes from the 1960s through the 1980s that are ready for bathroom updates.</p>
      <h2>Memorial Bathroom Renovation Services</h2>
      <p>Full bathroom remodels, custom tile and shower installation, tub to shower conversions, and vanity upgrades for Memorial and Memorial Villages homes. We check cast iron and galvanized lines before setting the scope, protect your driveway and landscaping, and cover our work with a 2-year workmanship warranty.</p>
      <p>Call BoldREMO at (832) 513-5737 to book your Memorial bathroom consult.</p>
    `,
  },
  "/service-areas/humble": {
    path: "/service-areas/humble",
    title: "Bathroom Remodeling in Humble TX | BoldREMO",
    description:
      "Full bathroom remodels, custom showers and tub-to-shower conversions in Humble, TX. Insured team, 2-year workmanship warranty. Call (832) 513-5737.",
    bodyHtml: `
      <h1>Bathroom Remodeling in Humble, TX</h1>
      <p>BoldREMO remodels bathrooms in Humble: full bathroom remodels, custom showers, tub-to-shower conversions, walk-in tubs and tile. One team handles the job, and the owner, Stan, is hands-on from the first measurement to the final walkthrough.</p>
      <p>Guest and hall bath remodels start at $15,000, full master bath remodels at $30,000, and spa-style master baths at $50,000 and up. Finishes are separate. Every job comes with a 2-year workmanship warranty.</p>
      <p>Call BoldREMO at (832) 513-5737 for a free rough estimate, or book a $75 design consult credited to your project.</p>
    `,
  },
  "/service-areas/rice-military": {
    path: "/service-areas/rice-military",
    title: "Bathroom Remodeling in Rice Military | BoldREMO",
    description:
      "Rice Military bathroom remodeling by one insured Houston team: custom showers, tile and walk-in tubs. Free rough estimate by phone, email or text.",
    bodyHtml: `
      <h1>Bathroom Remodeling in Rice Military, Houston</h1>
      <p>BoldREMO remodels bathrooms in Rice Military: full bathroom remodels, custom showers, tub-to-shower conversions, walk-in tubs and tile. One team does the work, with Stan, the owner, hands-on from the first measurement to the final walkthrough.</p>
      <p>Guest and hall bath remodels start at $15,000, full master bath remodels at $30,000, and spa-style master baths at $50,000 and up. Finishes are separate. Every job comes with a 2-year workmanship warranty.</p>
      <p>Call BoldREMO at (832) 513-5737 for a free rough estimate, or book a $75 design consult credited to your project.</p>
    `,
  },
  "/privacy-policy": {
    path: "/privacy-policy",
    title: "Privacy Policy | BoldREMO",
    description:
      "How BoldREMO collects, uses, and protects your information, including our SMS messaging privacy practices.",
    bodyHtml: `
      <h1>Privacy Policy</h1>
      <p>This Privacy Policy explains how BoldREMO LLC collects, uses, and protects information when you visit our website, contact us, or communicate with us by phone, email, or text message.</p>
      <h2>Information We Collect</h2>
      <p>Name, phone number, email address, home address, and project details you provide through our forms, calls, emails, or text messages.</p>
      <h2>Mobile Information and SMS Privacy</h2>
      <p>No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties. Message and data rates may apply. Message frequency varies based on your interaction with our project and scheduling communications.</p>
      <h2>Your Choices</h2>
      <p>Text STOP to opt out of text messages, or text HELP for assistance. Contact info@boldremo.com or (832) 513-5737.</p>
    `,
  },
  "/terms": {
    path: "/terms",
    title: "Terms & Conditions | BoldREMO",
    description:
      "Terms of service for BoldREMO, including our SMS messaging program terms, opt-out instructions, and general service terms.",
    bodyHtml: `
      <h1>Terms &amp; Conditions</h1>
      <p>By using this website, requesting an estimate, booking a consultation, or communicating with BoldREMO LLC by phone, email, or text message, you agree to these Terms &amp; Conditions.</p>
      <h2>SMS Messaging Program Terms</h2>
      <p>By opting in through our website form or by sending us an inbound text message, you agree to receive customer service updates, scheduling notifications, and project estimate communications from BoldREMO by SMS text message. Message frequency varies based on your project and scheduling activity. Message and data rates may apply. Carriers are not liable for delayed or undelivered messages.</p>
      <h2>Opt-Out and Help</h2>
      <p>Text STOP to opt out at any time. Text HELP for help, or contact info@boldremo.com or (832) 513-5737.</p>
      <h2>Governing Law</h2>
      <p>These Terms &amp; Conditions are governed by the laws of the State of Texas.</p>
    `,
  },
};

/** Render the SEO content as a hidden HTML block (for crawlers). */
export function renderSeoFallback(path: string): string {
  const seo = ROUTE_SEO[path];
  if (!seo) return "";
  return `<div style="${HIDDEN_STYLE}" aria-hidden="true">${seo.bodyHtml}</div>`;
}
