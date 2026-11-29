import { createClient } from "@/lib/supabase/server";
import { getAvailabilityLabel } from "@/config/constants";

export interface ExperienceListItem {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  posterUrl: string | null;
  categoryName: string;
  nextSessionId: string | null;
  nextSessionDate: string | null;
  nextSessionTime: string | null;
  venueName: string | null;
  city: string | null;
  priceInPaise: number;
  availableSeats: number;
  totalCapacity: number;
  availabilityLabel: "Available" | "Filling Fast" | "Sold Out";
}

export interface SessionDetail {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  priceInPaise: number;
  maxParticipants: number;
  confirmedSeats: number;
  reservedSeats: number;
  availableSeats: number;
  maxSeatsPerBooking: number;
  status: string;
  venue: {
    id: string;
    name: string;
    address: string;
    city: string;
    mapsLink: string | null;
  };
}

export interface ExperienceDetail {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  posterUrl: string | null;
  galleryUrls: string[];
  inclusions: string[];
  ageGuidelines: string;
  faqs: { question: string; answer: string }[];
  cancellationPolicy: string;
  seoTitle: string;
  seoDescription: string;
  categoryName: string;
  sessions: SessionDetail[];
}

// Fallback fixtures matching seed.sql for instant preview if DB is offline/empty
const FALLBACK_EXPERIENCES: ExperienceDetail[] = [
  {
    id: "e0000000-0000-0000-0000-000000000001",
    title: "Clay Painting Workshop — Weekend Special",
    slug: "clay-painting-workshop",
    shortDescription:
      "Pick a raw clay product, splash your colours, sip your coffee, and create unforgettable memories.",
    description:
      "Join us for a relaxing 2-hour clay painting workshop at Snowberry Café, Haridwar. Whether you are an absolute beginner or an experienced hobbyist, this guided session gives you everything you need to unwind and make something beautiful. All materials, guided tips, and a complimentary beverage are included. Take home your finished artwork!",
    posterUrl:
      "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1200&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80",
    ],
    inclusions: [
      "1 handcrafted clay product to paint & keep",
      "All painting supplies, acrylics, brushes & aprons",
      "Step-by-step guidance by our host",
      "Complimentary café beverage / snack",
      "Safe packaging to carry your artwork home",
    ],
    ageGuidelines:
      "Suitable for ages 8 and above. Children under 12 must be accompanied by an adult.",
    faqs: [
      {
        question: "Do I need any prior painting experience?",
        answer:
          "None at all! Our workshops are designed to be fun, beginner-friendly and therapeutic.",
      },
      {
        question: "What should I wear?",
        answer:
          "Wear clothes you don't mind getting a tiny bit of paint on. We provide aprons, but acrylics can be adventurous!",
      },
      {
        question: "Can I take my painted piece home?",
        answer:
          "Yes, absolutely! We provide protective packaging so you can take your piece home immediately after it dries.",
      },
    ],
    cancellationPolicy:
      "Full refund if cancelled at least 48 hours before the workshop session. 50% refund up to 24 hours prior. No refunds within 24 hours of session start.",
    seoTitle: "Clay Painting Workshop in Haridwar | Clazy",
    seoDescription:
      "Book your spot for the Weekend Clay Painting Workshop in Haridwar. All materials and complimentary café beverage included.",
    categoryName: "Clay Painting",
    sessions: [
      {
        id: "s0000000-0000-0000-0000-000000000001",
        date: "2026-12-05",
        startTime: "11:00",
        endTime: "13:00",
        priceInPaise: 34900,
        maxParticipants: 20,
        confirmedSeats: 14,
        reservedSeats: 2,
        availableSeats: 4,
        maxSeatsPerBooking: 6,
        status: "BOOKING_OPEN",
        venue: {
          id: "v0000000-0000-0000-0000-000000000001",
          name: "Snowberry Café",
          address: "Shivalik Nagar, BHEL Road, Haridwar",
          city: "Haridwar",
          mapsLink: "https://maps.google.com/?q=Snowberry+Cafe+Haridwar",
        },
      },
      {
        id: "s0000000-0000-0000-0000-000000000002",
        date: "2026-12-05",
        startTime: "15:00",
        endTime: "17:00",
        priceInPaise: 34900,
        maxParticipants: 20,
        confirmedSeats: 4,
        reservedSeats: 0,
        availableSeats: 16,
        maxSeatsPerBooking: 6,
        status: "BOOKING_OPEN",
        venue: {
          id: "v0000000-0000-0000-0000-000000000001",
          name: "Snowberry Café",
          address: "Shivalik Nagar, BHEL Road, Haridwar",
          city: "Haridwar",
          mapsLink: "https://maps.google.com/?q=Snowberry+Cafe+Haridwar",
        },
      },
    ],
  },
  {
    id: "e0000000-0000-0000-0000-000000000002",
    title: "Couple Clay Painting & Coffee Date",
    slug: "couple-clay-painting-coffee",
    shortDescription:
      "A dreamy creative date night with clay products, coffee, and laughter in Dehradun.",
    description:
      "Looking for something special beyond the usual dinner date? Experience a warm, intimate afternoon painting matching clay pieces side by side. Includes 2 clay products, special date-themed prompts, and two specialty coffees at The Mountain Brew, Rajpur Road.",
    posterUrl:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80",
    ],
    inclusions: [
      "2 handcrafted clay pieces",
      "Premium paints, brushes & palettes",
      "2 specialty coffees or smoothies",
      "Polaroid photo souvenir",
    ],
    ageGuidelines: "Ages 16 and above.",
    faqs: [
      {
        question: "Is the price per person or per couple?",
        answer:
          "Bookings are per participant (single seat). Book 2 seats for a couple!",
      },
    ],
    cancellationPolicy:
      "Full refund if cancelled 48 hours prior to the session start time.",
    seoTitle: "Couple Clay Painting Date in Dehradun | Clazy",
    seoDescription:
      "A creative and cozy date experience at The Mountain Brew, Dehradun. Book your seats now.",
    categoryName: "Clay Painting",
    sessions: [
      {
        id: "s0000000-0000-0000-0000-000000000003",
        date: "2026-12-06",
        startTime: "14:00",
        endTime: "16:30",
        priceInPaise: 49900,
        maxParticipants: 24,
        confirmedSeats: 8,
        reservedSeats: 0,
        availableSeats: 16,
        maxSeatsPerBooking: 4,
        status: "BOOKING_OPEN",
        venue: {
          id: "v0000000-0000-0000-0000-000000000002",
          name: "The Mountain Brew",
          address: "Rajpur Road, Near Jakhan, Dehradun",
          city: "Dehradun",
          mapsLink: "https://maps.google.com/?q=The+Mountain+Brew+Dehradun",
        },
      },
    ],
  },
  {
    id: "e0000000-0000-0000-0000-000000000003",
    title: "Rishikesh Sunset Clay Jam",
    slug: "rishikesh-sunset-clay-jam",
    shortDescription:
      "Paint by the river as the sun sets over the Ganga foothills in Tapovan.",
    description:
      "An enchanting evening of art, river breeze, and acoustic vibes. Gather on the terrace overlooking the Ganga as we guide you through painting spiritual and contemporary clay motifs.",
    posterUrl:
      "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=80",
    galleryUrls: [],
    inclusions: [
      "Handmade terracotta dish or planter",
      "Vibrant waterproof acrylic paints",
      "Herbal tea and light cookies",
      "Sunset terrace seating",
    ],
    ageGuidelines: "All ages welcome.",
    faqs: [],
    cancellationPolicy: "Standard 48-hour cancellation policy applies.",
    seoTitle: "Sunset Clay Jam in Rishikesh | Clazy",
    seoDescription:
      "Paint clay art by the Ganga river during sunset in Rishikesh. Perfect for travellers and locals.",
    categoryName: "Art & Coffee",
    sessions: [
      {
        id: "s0000000-0000-0000-0000-000000000004",
        date: "2026-12-12",
        startTime: "16:30",
        endTime: "18:30",
        priceInPaise: 39900,
        maxParticipants: 18,
        confirmedSeats: 0,
        reservedSeats: 0,
        availableSeats: 18,
        maxSeatsPerBooking: 6,
        status: "BOOKING_OPEN",
        venue: {
          id: "v0000000-0000-0000-0000-000000000003",
          name: "Ganga View Terrace Lounge",
          address: "Tapovan, Near Laxman Jhula, Rishikesh",
          city: "Rishikesh",
          mapsLink: "https://maps.google.com/?q=Ganga+View+Terrace+Rishikesh",
        },
      },
    ],
  },
];

/**
 * Fetch all published experiences with active session summaries.
 */
export async function getPublishedExperiences(filters?: {
  city?: string;
}): Promise<ExperienceListItem[]> {
  try {
    const supabase = await createClient();

    const query = supabase
      .from("experiences")
      .select(`
        id,
        title,
        slug,
        short_description,
        poster_url,
        categories (name),
        sessions (
          id,
          session_date,
          start_time,
          price_in_paise,
          max_participants,
          confirmed_seats,
          reserved_seats,
          status,
          venues (
            name,
            city
          )
        )
      `)
      .eq("status", "PUBLISHED");

    const { data, error } = await query;

    if (error || !data || data.length === 0) {
      return getFallbackExperienceList(filters?.city);
    }

    const items: ExperienceListItem[] = [];

    for (const exp of data as unknown as Array<{
      id: string;
      title: string;
      slug: string;
      short_description: string;
      poster_url: string | null;
      categories: { name: string } | null;
      sessions: Array<{
        id: string;
        session_date: string;
        start_time: string;
        price_in_paise: number;
        max_participants: number;
        confirmed_seats: number;
        reserved_seats: number;
        status: string;
        venues: { name: string; city: string } | null;
      }>;
    }>) {
      const sessions = (exp.sessions || []).filter(
        (s) => s.status === "BOOKING_OPEN" || s.status === "PUBLISHED"
      );

      if (sessions.length === 0) continue;

      const firstSession = sessions[0];
      const venue = firstSession.venues;

      if (filters?.city && venue?.city.toLowerCase() !== filters.city.toLowerCase()) {
        continue;
      }

      const available = Math.max(
        0,
        firstSession.max_participants -
          (firstSession.confirmed_seats || 0) -
          (firstSession.reserved_seats || 0)
      );

      items.push({
        id: exp.id,
        title: exp.title,
        slug: exp.slug,
        shortDescription: exp.short_description,
        posterUrl: exp.poster_url,
        categoryName: exp.categories?.name || "Workshop",
        nextSessionId: firstSession.id,
        nextSessionDate: firstSession.session_date,
        nextSessionTime: firstSession.start_time,
        venueName: venue?.name || "TBA",
        city: venue?.city || "Haridwar",
        priceInPaise: firstSession.price_in_paise,
        availableSeats: available,
        totalCapacity: firstSession.max_participants,
        availabilityLabel: getAvailabilityLabel(available, firstSession.max_participants),
      });
    }

    return items.length > 0 ? items : getFallbackExperienceList(filters?.city);
  } catch {
    return getFallbackExperienceList(filters?.city);
  }
}

/**
 * Fetch a single experience by its slug with its available upcoming sessions.
 */
export async function getExperienceBySlug(
  slug: string
): Promise<ExperienceDetail | null> {
  try {
    const supabase = await createClient();

    const { data: exp, error } = await supabase
      .from("experiences")
      .select(`
        id,
        title,
        slug,
        short_description,
        description,
        poster_url,
        gallery_urls,
        inclusions,
        age_guidelines,
        faqs,
        cancellation_policy,
        seo_title,
        seo_description,
        categories (name),
        sessions (
          id,
          session_date,
          start_time,
          end_time,
          price_in_paise,
          max_participants,
          confirmed_seats,
          reserved_seats,
          max_seats_per_booking,
          status,
          venues (
            id,
            name,
            address,
            city,
            maps_link
          )
        )
      `)
      .eq("slug", slug)
      .eq("status", "PUBLISHED")
      .single();

    if (error || !exp) {
      return FALLBACK_EXPERIENCES.find((e) => e.slug === slug) || null;
    }

    interface FetchedSession {
      id: string;
      session_date: string;
      start_time: string;
      end_time: string;
      price_in_paise: number;
      max_participants: number;
      confirmed_seats: number;
      reserved_seats: number;
      max_seats_per_booking: number;
      status: string;
      venues: {
        id?: string;
        name?: string;
        address?: string;
        city?: string;
        maps_link?: string | null;
      } | null;
    }

    interface FetchedExp {
      id: string;
      title: string;
      slug: string;
      short_description: string;
      description: string;
      poster_url: string | null;
      gallery_urls: string[];
      inclusions: string[];
      age_guidelines: string;
      faqs: { question: string; answer: string }[];
      cancellation_policy: string;
      seo_title: string;
      seo_description: string;
      categories: { name: string } | null;
      sessions: FetchedSession[];
    }

    const typedExp = exp as unknown as FetchedExp;

    const sessions: SessionDetail[] = (typedExp.sessions || []).map((s) => {
      const available = Math.max(
        0,
        s.max_participants - (s.confirmed_seats || 0) - (s.reserved_seats || 0)
      );
      return {
        id: s.id,
        date: s.session_date,
        startTime: s.start_time,
        endTime: s.end_time,
        priceInPaise: s.price_in_paise,
        maxParticipants: s.max_participants,
        confirmedSeats: s.confirmed_seats || 0,
        reservedSeats: s.reserved_seats || 0,
        availableSeats: available,
        maxSeatsPerBooking: s.max_seats_per_booking || 10,
        status: s.status,
        venue: {
          id: s.venues?.id || "",
          name: s.venues?.name || "TBA",
          address: s.venues?.address || "",
          city: s.venues?.city || "",
          mapsLink: s.venues?.maps_link || null,
        },
      };
    });

    return {
      id: typedExp.id,
      title: typedExp.title,
      slug: typedExp.slug,
      shortDescription: typedExp.short_description,
      description: typedExp.description,
      posterUrl: typedExp.poster_url,
      galleryUrls: typedExp.gallery_urls || [],
      inclusions: typedExp.inclusions || [],
      ageGuidelines: typedExp.age_guidelines,
      faqs: typedExp.faqs || [],
      cancellationPolicy: typedExp.cancellation_policy,
      seoTitle: typedExp.seo_title,
      seoDescription: typedExp.seo_description,
      categoryName: typedExp.categories?.name || "Workshop",
      sessions,
    };
  } catch {
    return FALLBACK_EXPERIENCES.find((e) => e.slug === slug) || null;
  }
}

/**
 * Fetch a single session by its ID with experience details for checkout.
 */
export async function getSessionForCheckout(sessionId: string): Promise<{
  session: SessionDetail;
  experience: { id: string; title: string; posterUrl: string | null; slug: string };
} | null> {
  for (const exp of FALLBACK_EXPERIENCES) {
    const s = exp.sessions.find((session) => session.id === sessionId);
    if (s) {
      return {
        session: s,
        experience: {
          id: exp.id,
          title: exp.title,
          posterUrl: exp.posterUrl,
          slug: exp.slug,
        },
      };
    }
  }

  try {
    const supabase = await createClient();
    const { data: s, error } = await supabase
      .from("sessions")
      .select(`
        id,
        session_date,
        start_time,
        end_time,
        price_in_paise,
        max_participants,
        confirmed_seats,
        reserved_seats,
        max_seats_per_booking,
        status,
        venues (
          id,
          name,
          address,
          city,
          maps_link
        ),
        experiences (
          id,
          title,
          poster_url,
          slug
        )
      `)
      .eq("id", sessionId)
      .single();

    if (error || !s) return null;

    interface DbSessionRaw {
      id: string;
      session_date: string;
      start_time: string;
      end_time: string;
      price_in_paise: number;
      max_participants: number;
      confirmed_seats: number;
      reserved_seats: number;
      max_seats_per_booking: number;
      status: string;
      venues: {
        id: string;
        name: string;
        address: string;
        city: string;
        maps_link: string | null;
      } | null;
      experiences: {
        id: string;
        title: string;
        poster_url: string | null;
        slug: string;
      } | null;
    }

    const typedSession = s as unknown as DbSessionRaw;

    const available = Math.max(
      0,
      typedSession.max_participants - (typedSession.confirmed_seats || 0) - (typedSession.reserved_seats || 0)
    );

    return {
      session: {
        id: typedSession.id,
        date: typedSession.session_date,
        startTime: typedSession.start_time,
        endTime: typedSession.end_time,
        priceInPaise: typedSession.price_in_paise,
        maxParticipants: typedSession.max_participants,
        confirmedSeats: typedSession.confirmed_seats,
        reservedSeats: typedSession.reserved_seats,
        availableSeats: available,
        maxSeatsPerBooking: typedSession.max_seats_per_booking,
        status: typedSession.status,
        venue: {
          id: typedSession.venues?.id || "",
          name: typedSession.venues?.name || "TBA",
          address: typedSession.venues?.address || "",
          city: typedSession.venues?.city || "",
          mapsLink: typedSession.venues?.maps_link || null,
        },
      },
      experience: {
        id: typedSession.experiences?.id || "",
        title: typedSession.experiences?.title || "Workshop",
        posterUrl: typedSession.experiences?.poster_url || null,
        slug: typedSession.experiences?.slug || "",
      },
    };
  } catch {
    return null;
  }
}

function getFallbackExperienceList(cityFilter?: string): ExperienceListItem[] {
  let list = FALLBACK_EXPERIENCES.map((e) => {
    const firstSession = e.sessions[0];
    const available = firstSession?.availableSeats ?? 10;
    const capacity = firstSession?.maxParticipants ?? 20;

    return {
      id: e.id,
      title: e.title,
      slug: e.slug,
      shortDescription: e.shortDescription,
      posterUrl: e.posterUrl,
      categoryName: e.categoryName,
      nextSessionId: firstSession?.id ?? null,
      nextSessionDate: firstSession?.date ?? null,
      nextSessionTime: firstSession?.startTime ?? null,
      venueName: firstSession?.venue.name ?? "TBA",
      city: firstSession?.venue.city ?? "Haridwar",
      priceInPaise: firstSession?.priceInPaise ?? 34900,
      availableSeats: available,
      totalCapacity: capacity,
      availabilityLabel: getAvailabilityLabel(available, capacity),
    };
  });

  if (cityFilter && cityFilter !== "All") {
    list = list.filter((item) => item.city?.toLowerCase() === cityFilter.toLowerCase());
  }

  return list;
}
