export interface ServiceData {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  extendedContent: string;
  benefits: string[];
  specs: {
    materials: string[];
    turnaround: string;
    warranty: string;
    compliance: string;
  };
  faqs: { q: string; a: string }[];
  projects: { title: string; client: string; location: string; desc: string }[];
}

export const LANDING_SERVICES: Record<string, ServiceData> = {
  'monument-signs': {
    id: 'monument-signs',
    slug: 'monument-signs',
    title: 'Monument Signs in Texas',
    tagline: 'Premium Freestanding Masonry & Architectural Monument Signs in Frisco',
    description: 'We design, manufacture, and install heavy-duty, beautiful monument signs in Texas. Built on solid ground-level foundations of premium local Texas limestone, brick, stone, or custom aluminum framing, our monument signs are engineered to provide maximum storefront branding presence for shopping plazas, corporate headquarters, and residential communities.',
    extendedContent: `When it comes to selecting monument signs in Texas, building owners choose Texas Signs Inc. to deliver visual authority. We coordinate directly with local zoning and city boards to ensure that your street-facing monument sign perfectly reflects your corporate identity while remaining fully code-compliant with the City of Frisco Unified Development Code (UDC). Whether you are located in the PGA Corridor, Warren Parkway, or Preston Road, our local craftsmen construct monument bases using hand-chiselled local limestone and robust internal structural steel that can withstand winds up to 120 mph. These monuments serve as prestigious local landmarks that guide customers directly to your storefront or corporate park day and night.`,
    benefits: [
      'Built with premium local hand-hewn Texas limestone and architectural masonry.',
      'Fully code-compliant with City of Frisco, Plano, Board of Adjustment, and McKinney height restrictions.',
      'Integrated energy-efficient weatherproof double-sided LED floodlighting or internally illuminated cabinet plates.',
      'Engineered with wind-load certifications up to 120 Mph by registered Texas structural engineers.',
      'Enhances driveby commercial foot traffic and establishes trust with local Dallas-Fort Worth residents.'
    ],
    specs: {
      materials: ['Genuine Texas Limestone', '6061-T6 Structural Steel Channels', 'Routed Aluminum Faces with Push-Through Acrylic', 'Weatherproof Under-ground Conduit Assemblies'],
      turnaround: '4 to 6 weeks (including municipal city permitting)',
      warranty: 'Standard lifetime structural masonry guarantee & 5-year LED warranty',
      compliance: 'Requires civil engineering stamp, structural setback filing, and localized masonry height zoning approval.'
    },
    faqs: [
      {
        q: 'How tall can a monument sign be in Frisco, TX?',
        a: 'Under the Frisco Unified Development Code (UDC), monument signs in low-speed corridors are typically limited to 6 or 8 feet in height, with specific face boundaries. In high-speed arterial and freeway corridors, height limits vary up to 15 feet. We handle all city variance filings and calculations for your business!'
      },
      {
        q: 'Are your masonry signs illuminated?',
        a: 'Yes! We configure our monuments with either internal LED cabinets (push-through custom acrylic letters) or external premium ground-mounted LED wash fixtures.'
      }
    ],
    projects: [
      {
        title: 'PGA Parkway Office Plaza Entry',
        client: 'PGA District Offices',
        location: 'PGA Pkwy, Frisco, TX',
        desc: 'Custom-built double-sided local stone monument using white limestone, carved metallic channel accents, and halo LED glow systems.'
      },
      {
        title: 'Stonebriar Medical Center Landmark',
        client: 'Stonebriar Health Group',
        location: 'Warren Pkwy, Frisco, TX',
        desc: 'A heavy-duty architectural concrete and aluminum composite structure with push-through acrylic logos and digital clock.'
      }
    ]
  },
  'channel-letter-signs': {
    id: 'channel-letter-signs',
    slug: 'channel-letter-signs',
    title: 'Custom Channel Letter Signs',
    tagline: 'High-Visibility LED Front-Lit & Halo-Lit Storefront Channel Letters in Texas',
    description: 'Amplify your retail presence with custom storefront channel letter signs in Frisco, TX. Our high-fidelity LEDs and rustproof aluminum letters are precision CNC laser-cut and hand-welded. Designed to look magnificent day and night, these illuminated signs command attention on major Texas tollroads and commercial centers.',
    extendedContent: `The most popular option for national retail centers and corporate parks, channel letters are individual three-dimensional letters mounted directly onto a building facade. At Texas Signs Inc., we manufacture front-lit acrylic face letters (for vibrant solid colors that pop from miles away), reverse-lit halo letters (which project a soft, luxurious glow onto the background wall for an upscale boardroom or boutique feel), and dual-lit structures. Each letter is built using thick 063 aluminum returns, which are completely rustproof under hostile Texas weather conditions, and sealed block diodes that won't fade or burn out. We handle the entire engineering process, from manufacturing to rigging on heavy-duty boom trucks in Frisco, Dallas, and surrounding areas.`,
    benefits: [
      'Hand-welded rustproof .063 folded alloy returns and thick acrylic faces.',
      'UL-Listed low-voltage IP67 waterproof LED diodes with optional automated dusk-to-dawn sensors.',
      'Choose between flush-mount (direct stud pinning) or raceway-mount to protect historical facades.',
      'Optimized with custom layouts matching your branding, color schemes, and exact font outlines.',
      'Meets all national electrical standards with integrated power transformers.'
    ],
    specs: {
      materials: ['Alloy 3003 Aluminum Returns', 'Impact-Resistant Cast PMMA Acrylic Faces', 'Concealed UL-Listed Powersports Nodes', 'Threaded Heavy-Duty Steel Placement Rods'],
      turnaround: '2 to 3 weeks',
      warranty: '5-year heavy-duty replacement warranty on all electrical components and LEDs',
      compliance: 'Requires UL electrical certification, commercial structural permit, and architectural review approval.'
    },
    faqs: [
      {
        q: 'What is the difference between front-lit and halo-lit channel letters?',
        a: 'Front-lit letters glow directly through the front acrylic face of the letters, while halo-lit (reverse-lit) letters are solid metal on the face and open on the back, causing light to bounce off the wall to create a soft "halo" effect around each letter.'
      },
      {
        q: 'Does the city of Frisco allow glowing storefront signs?',
        a: 'Yes, but they must follow structural zoning boundaries and comply with strict brightness (nit) regulations. We verify all specifications beforehand to guarantee fully compliant custom signs in Frisco.'
      }
    ],
    projects: [
      {
        title: 'Legacy West Boutique Signage',
        client: 'The Velvet Rose Boutique',
        location: 'Windhaven Pkwy, Plano, TX',
        desc: 'Stainless steel reverse-lit halo letters in custom brass finish, casting a pure warm gold glow onto a natural wooden cladding.'
      },
      {
        title: 'Frisco Square Cafe Storefront',
        client: 'Crust & Crumb Bakery',
        location: 'Frisco Square Blvd, Frisco, TX',
        desc: 'Front-lit letters with red acrylic faces and black trim overlays, mounted directly on structural brick walls.'
      }
    ]
  },
  'storefront-signs': {
    id: 'storefront-signs',
    slug: 'storefront-signs',
    title: 'Custom Storefront Signs',
    tagline: 'High-Impact Business Storefront Signs in Frisco & North Texas Cities',
    description: 'Enhance your street-facing visibility with custom storefront signs in Frisco. From sleek illuminated sign cabinets and elegant projecting blade signs to custom dimensional letters, we build high-performing exterior signs customized for the Texas retail environment.',
    extendedContent: `First impressions are permanent. A premier business storefront sign in Frisco can increase foot traffic by up to 40%. At Texas Signs Inc., we understand how to blend traditional signage techniques with modern design materials to capture drive-by traffic along Preston Rd or the Dallas North Tollway. Whether your business is a dentist clinic, a premium corporate advisor, a bakery, or a boutique, we consult with you on sightlines, traffic speeds, and architectural constraints. Our storefront signs in Texas are crafted using structural steel and lightweight high-impact acrylics coated with protective UV-resistant layerings that shield your sign against peeling or fading in the extreme Texas summer heat.`,
    benefits: [
      'Durable sign solutions designed to fit into retail strips, strip centers, or standalone structures.',
      'High contrast ratios with custom layout options matching standard signs in Texas.',
      'Treated with specialized UV-cured automotive paints to prevent Texas sun scaling.',
      'Highly-visible illuminated box signs, cloud cabinets, and projection blade signs.'
    ],
    specs: {
      materials: ['Extruded Sign Cabinets', 'Non-glare UV-Shielded Polycarbonate Faces', 'Vibrant Translucent Vinyl Prints', 'Heavy-Duty Cantilever Mounting Plates'],
      turnaround: '2 to 3 weeks',
      warranty: '3-year standard material and LED lighting coverage',
      compliance: 'Permit rules mandate specific letter-to-facade scale proportions and safe building anchorage reviews.'
    },
    faqs: [
      {
        q: 'Can you update my existing storefront sign face?',
        a: 'Absolutely! If you already have a functional, permitted lightbox cabinet or pylon structure, we can manufacture a new custom acrylic face with your brand colors to save you money on structural installation costs.'
      },
      {
        q: 'Are your signs weather-resistant against Texas storms?',
        a: 'Yes, our external signs are fully sealed to protect all electronic components from heavy rain, humidity, hail, and strong North Texas wind gusts.'
      }
    ],
    projects: [
      {
        title: 'Eldorado Retail Center Signage',
        client: 'Alpha Dental Care',
        location: 'Eldorado Pkwy, Frisco, TX',
        desc: 'Double-sided illuminated projecting cabinet sign with rounded edges and translucent high-output teal faceplates.'
      },
      {
        title: 'Preston Crossing Retail Suite',
        client: 'NextGen Financial Specialists',
        location: 'Preston Rd, Plano, TX',
        desc: 'Flush-mounted flat-surface architectural backing board with dimensional brushed steel letters.'
      }
    ]
  },
  'vehicle-wraps': {
    id: 'vehicle-wraps',
    slug: 'vehicle-wraps',
    title: 'Custom Vehicle Wraps & Fleet Graphics',
    tagline: 'Mobile Publicity with Premium Commercial Vehicle Wraps in Frisco, TX',
    description: 'Transform your service vans, pick-up trucks, box trucks, and company cars into non-stop mobile billboards. We design, print, and install durable, high-definition partial and full vehicle wraps in Texas using premium 3M and Avery Dennison cast vinyls.',
    extendedContent: `Why pay for temporary digital ads when you can own your advertising space? A single vehicle wrap in Texas generates between 30,000 to 70,000 views per day. We build beautiful, high-intent custom vehicle wraps in Frisco and larger DFW corridors that look professionally aligned, seamless, and stunning. Our climate-controlled installation garage ensures that your wrap is applied under immaculate, dust-free conditions, preventing peeling edges or bubbling. We serve all service contractors—hvac repair, plumbing, carpentry, catering, real estate—and large logistics fleets, delivering high-impact color reproduction and maximum brand exposure on every highway.`,
    benefits: [
      'Saves advertising costs with continuous, non-expiring local brand awareness on Texas highways.',
      'Protects your vehicle\'s native factory paint and preserves resale value of your corporate fleet.',
      'We use top-grade 3M 2080 Wrap Films and cast laminate coatings for ultimate UV protection.',
      'Accurate custom wrap templeting ensures door handles, hinges, and seams line up flawlessly.',
      'Removable, easily updated, and highly noticeable layout structures.'
    ],
    specs: {
      materials: ['3M Cast Vinyl Films', 'Avery Dennison Supreme Wrapping Films', 'Gloss or Matte UV Overlaminates', 'Edge-sealing Primer Treatments'],
      turnaround: '3 to 5 business days per vehicle',
      warranty: '3-year warranty against peeling, bubbling, and premature color fade under the Texas sun',
      compliance: 'Meets complete DOT vehicle identification requirements and does not interfere with vehicle light reflectivity.'
    },
    faqs: [
      {
        q: 'Do vehicle wraps damage my car\'s paint?',
        a: 'No! If applied to original factory paint, highly premium wraps actually act as a protective barrier from sun fading and minor micro-scratches. They are fully removable when you decide to sell the vehicle.'
      },
      {
        q: 'How long do custom commercial vehicle wraps last in Texas?',
        a: 'With proper routine washing and care, our wraps last between 5 to 7 years. The protective UV laminate prevents the harsh Texas heat from yellowing or cracking the vinyl.'
      }
    ],
    projects: [
      {
        title: 'Frisco Plumbing Transit Fleet',
        client: 'Frisco Flow Plumbing Pros',
        location: 'Warren Pkwy, Frisco, TX',
        desc: 'A full fleet of three Ford Transit Cargo Vans wrapped in a high-contrast corporate blue and neon green wave layout.'
      },
      {
        title: 'Dallas HVAC Flatbed Truck Wrap',
        client: 'Texas Air Comfort Systems',
        location: 'Stemmons Freeway, Dallas, TX',
        desc: 'Partial flatbed cargo wrap featuring photo-realistic cooling elements and bold reflective lettering.'
      }
    ]
  },
  'lobby-signs': {
    id: 'lobby-signs',
    slug: 'lobby-signs',
    title: 'Custom Lobby & Office Signs',
    tagline: 'Professional Corporate Reception Signs & Custom Lobby Signs in Frisco, TX',
    description: 'Welcome your clients with absolute prestige. Our luxury custom lobby signs in Frisco combine precision-cut metals, acrylic layers, and warm LED backlighting to elevate corporate reception lounges and professional boardrooms.',
    extendedContent: `When clients step into your office, they form an instant opinion about your business scale and credibility. A custom-built, luxury lobby sign in Frisco validates your legal authority and executive standard. At Texas Signs Inc., we specialize in manufacturing high-end interior lobby plaques and dimensional lettering using pure metal alloys, CNC-finished brass, frosted acrylic panels, and custom-lit low-voltage LED tracks. We mount our signs using brushed stainless steel standoffs to create floating 3D drop-shadow effects on marble, wooden paneling, or drywall backings, turning your office reception area into a sophisticated interior showroom.`,
    benefits: [
      'CNC routed metal finishes including Brushed Brass, Polished Aluminum, and Black Anodized Steel.',
      'Seamless flat-surface or multi-drop spacer mounting that projects custom drop-shadows.',
      'Dimmable, remote-controlled low-profile LED tracks to match corporate office moods.',
      'Custom-suited typography pairing and modern color finishes.',
      'Durable, indoor climate-isolated styling that keeps its luster forever.'
    ],
    specs: {
      materials: ['Solid C360 Brushed Brass Plates', 'Anodized 6061 Billet Aluminum', 'High-Gloss Laser Edge Acrylics', 'Stainless Wall-Spacer Standoff Pegs'],
      turnaround: '1.5 to 2 weeks',
      warranty: 'Lifetime finish warranty and full power adapter replacement coverage',
      compliance: 'Meets class-A interior safety requirements and corporate building regulations.'
    },
    faqs: [
      {
        q: 'How are lobby signs mounted to dry-wall?',
        a: 'We use high-security stainless steel stud spacers anchored into structural wood or metal wall studs behind the drywall to support weight and allow for a clean, floating 3D layout.'
      },
      {
        q: 'Can you match our exact corporate Pantone branding color?',
        a: 'Yes! We mix precision paint formulas in-house to match your exact corporate hex codes, Pantone formulas, or brushed metallic preferences.'
      }
    ],
    projects: [
      {
        title: 'Executive Reception Grid Logo',
        client: 'Apex Capital Headquarters',
        location: 'Dallas Parkway, Frisco, TX',
        desc: 'A luxurious combination of solid CNC machined brass plates floating dynamically on dark oak reception walls.'
      },
      {
        title: 'Tollway Tech Lounge Entry',
        client: 'Synthetix Solutions Labs',
        location: 'Preston Rd, Frisco, TX',
        desc: 'Dimmable color-controlled LED backlit corporate lounge sign mounted on floating matte charcoal backing.'
      }
    ]
  },
  'wayfinding-signs': {
    id: 'wayfinding-signs',
    slug: 'wayfinding-signs',
    title: 'Wayfinding & Directional Signs',
    tagline: 'Safe, Clear Directional Signs in Frisco and Signs in Texas Business Parks',
    description: 'Help customers and employees navigate your facility effortlessly. We manufacture modular commercial wayfinding signs, directories, and room signs that improve safety, reduce confusion, and blend with your architecture.',
    extendedContent: `Professional wayfinding signs in Texas are essential for multi-story buildings, hospital parks, shopping complexes, and parking structures. At Texas Signs Inc., we design cohesive navigation signage packages. By studying pedestrian flows and architectural layouts, we place clear directing indicators exactly where they are needed most. This includes custom directories, suspended corridor directories, elevator signs, exterior campus trail maps, and parking grid markers. All of our wayfinding installations incorporate high-contrast typography, recognizable icons, and weather-defending finishes to ensure reliable utility for years to come.`,
    benefits: [
      'Creates a clean, positive interior and exterior customer traffic flow.',
      'Highly recognizable standard iconography paired with clean typography.',
      'Modular layouts that allow you to slide-out and reload individual suite titles as tenants move.',
      'Meets municipal development requirements for building egress and public accessibility.'
    ],
    specs: {
      materials: ['Extruded Modular Aluminum Channels', 'Non-glare Matte Acrylics', 'Tactile Textured Inks', 'Tamper-Resistant Wall Tracks'],
      turnaround: '2 to 3 weeks',
      warranty: '5-year material warranty on all exterior and interior directional signs',
      compliance: 'Aligns with regional safety egress rules, local building codes, and fire hazard visibility regulations.'
    },
    faqs: [
      {
        q: 'Can modular wayfinding signs be updated as tenants change?',
        a: 'Yes, we specialize in modular slide-out systems where individual text strips can be quickly swapped out without having to rebuild the entire sign framework.'
      },
      {
        q: 'Do you offer exterior wayfinding signs?',
        a: 'Absolutely! We build exterior directional signs using heavy-duty treated aluminum poles and weather-proof printing for directional signposts in parking lots and campuses.'
      }
    ],
    projects: [
      {
        title: 'Frisco North Business Park Campus',
        client: 'Texas Heritage Park Office Complex',
        location: 'Eldorado Pkwy, Frisco, TX',
        desc: 'Complete outdoor wayfinding package including custom entry pillars, parking lane directional arrows, and directory board towers.'
      },
      {
        title: 'Stonebriar Medical Suites Directory',
        client: 'Stonebriar Physio Suites',
        location: 'Lebanon Rd, Frisco, TX',
        desc: 'Beautiful aluminum modular directory sign inside lobby with clear frosted sub-plates.'
      }
    ]
  },
  'ada-signs': {
    id: 'ada-signs',
    slug: 'ada-signs',
    title: 'ADA Compliant Signs & Braille Signs',
    tagline: 'Guaranteed Regulatory Compliance with Custom ADA Braille Signs in Frisco, TX',
    description: 'Ensure your business meets all local, state, and federal accessibility guidelines. We manufacture custom tactile signs, exit signs, and Braille signs in Texas that combine absolute ADA code compliance with your unique brand design.',
    extendedContent: `ADA-compliant signs in Texas do not have to be ugly or boring. Federal guidelines specify exact font sizing, letter height, contrast ratios, and Braille dome specs, but you are still able to select custom colors, shapes, and backing textures that line up with your interior business brand. At Texas Signs Inc., we utilize advanced thermal printing and precision photopolymer carving to create beautiful, code-compliant ADA signs in Frisco and Dallas. We prevent expensive building inspection failures and protect your business against litigation by guaranteeing 100% compliance with every sign we deliver.`,
    benefits: [
      '100% compliance guarantee with Americans with Disabilities Act (ADA) guidelines.',
      'Tactile raised characters (1/32" minimum height) and precise Grade 2 Braille texturing.',
      'High contrast combinations using matte, glare-free colors to help visually impaired visitors.',
      'Built with ultra-durable materials that resist heavy cleaning solvents and scratches.',
      'We supply complete installation blueprints specifying exact regulatory mounting heights.'
    ],
    specs: {
      materials: ['Cast Photopolymer Panels', 'Grade 2 Raised Polymer Braille Domes', 'High-Density Impact Thermoplastics', 'Double-Sided Heavy Duty VHB Structural Adhesives'],
      turnaround: '1 to 2 weeks',
      warranty: 'Lifetime structural warranty against tactical letter shearing or Braille damage',
      compliance: 'Meets title III ADA regulations, Texas Accessibility Standards (TAS), and ANSI accessibility requirements.'
    },
    faqs: [
      {
        q: 'Which rooms in my building require ADA signs?',
        a: 'Any room that has a permanent designation (like restrooms, storage closets, electrical rooms, break rooms, exits) must have a tactile raised-letter Braille sign.'
      },
      {
        q: 'What are the mounting height rules for Braille lettering?',
        a: 'Federal guidelines mandate that Braille tactile characters must be mounted between 48 to 60 inches measured from the floor surface to the baseline of the characters. We provide full layout guidelines!'
      }
    ],
    projects: [
      {
        title: 'Downtown Frisco Coworking Suites',
        client: 'The Hub Co-Living Suites',
        location: 'Main St, Frisco, TX',
        desc: 'Custom wooden ADA restroom and office plaque signs featuring minimalist white photopolymer raised Braille codes.'
      },
      {
        title: 'DFW Corporate Plaza ADA Audit',
        client: 'Prestige Advisory Group',
        location: 'Tollway Road, Dallas, TX',
        desc: 'Total facility-wide retrofit of 140 ADA signs, matching dark navy backplates with matte silver outlines.'
      }
    ]
  }
};
