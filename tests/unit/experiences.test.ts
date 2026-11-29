import { describe, it, expect } from "vitest";
import {
  getPublishedExperiences,
  getExperienceBySlug,
  getSessionForCheckout,
} from "@/modules/experiences/experience-service";
import { createPrivateEnquiry } from "@/modules/enquiries/enquiry-service";

describe("Experience Service (Consumer Domain)", () => {
  it("fetches published experiences with valid pricing and capacity", async () => {
    const list = await getPublishedExperiences();
    expect(list.length).toBeGreaterThan(0);

    const first = list[0];
    expect(first.title).toBeDefined();
    expect(first.slug).toBeDefined();
    expect(first.priceInPaise).toBeGreaterThanOrEqual(100);
    expect(first.totalCapacity).toBeGreaterThan(0);
    expect(["Available", "Filling Fast", "Sold Out"]).toContain(first.availabilityLabel);
  });

  it("filters workshops by city correctly", async () => {
    const haridwarList = await getPublishedExperiences({ city: "Haridwar" });
    expect(haridwarList.length).toBeGreaterThan(0);
    for (const item of haridwarList) {
      expect(item.city?.toLowerCase()).toBe("haridwar");
    }

    const dehradunList = await getPublishedExperiences({ city: "Dehradun" });
    expect(dehradunList.length).toBeGreaterThan(0);
    for (const item of dehradunList) {
      expect(item.city?.toLowerCase()).toBe("dehradun");
    }
  });

  it("fetches workshop detail by slug with sessions and inclusions", async () => {
    const experience = await getExperienceBySlug("clay-painting-workshop");
    expect(experience).not.toBeNull();
    expect(experience?.title).toContain("Clay Painting Workshop");
    expect(experience?.sessions.length).toBeGreaterThan(0);
    expect(experience?.inclusions.length).toBeGreaterThan(0);
    expect(experience?.sessions[0].venue.city).toBe("Haridwar");
  });

  it("returns null for non-existent workshop slug", async () => {
    const experience = await getExperienceBySlug("non-existent-workshop");
    expect(experience).toBeNull();
  });

  it("fetches session details for checkout by sessionId", async () => {
    const res = await getSessionForCheckout("s0000000-0000-0000-0000-000000000001");
    expect(res).not.toBeNull();
    expect(res?.session.id).toBe("s0000000-0000-0000-0000-000000000001");
    expect(res?.experience.title).toContain("Clay Painting Workshop");
    expect(res?.session.priceInPaise).toBe(34900);
  });
});

describe("Private Enquiry Service", () => {
  it("rejects invalid contact details with validation error", async () => {
    const result = await createPrivateEnquiry({
      name: "",
      phone: "invalid-phone",
      email: "bad-email",
      eventType: "Birthday Party",
      city: "Haridwar",
    });

    expect(result.success).toBe(false);
    expect(result.error).toBeDefined();
  });

  it("accepts valid enquiry submission", async () => {
    const result = await createPrivateEnquiry({
      name: "Chirag Sharma",
      phone: "9876543210",
      email: "chirag@example.com",
      eventType: "Corporate Event",
      city: "Dehradun",
      estimatedParticipants: 20,
      additionalRequirements: "Outdoor terrace preferred",
    });

    expect(result.success).toBe(true);
    expect(result.enquiryId).toBeDefined();
  });
});
