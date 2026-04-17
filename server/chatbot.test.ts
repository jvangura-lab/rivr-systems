import { describe, it, expect } from "vitest";
import { CHATBOT_SYSTEM_PROMPT, CHATBOT_KNOWLEDGE_BASE } from "./chatbot-knowledge-base";

describe("Chatbot Knowledge Base", () => {
  it("should have a valid system prompt", () => {
    expect(CHATBOT_SYSTEM_PROMPT).toBeDefined();
    expect(typeof CHATBOT_SYSTEM_PROMPT).toBe("string");
    expect(CHATBOT_SYSTEM_PROMPT.length).toBeGreaterThan(0);
    expect(CHATBOT_SYSTEM_PROMPT).toContain("RIVR Assistant");
  });

  it("should have company information", () => {
    expect(CHATBOT_KNOWLEDGE_BASE.company).toBeDefined();
    expect(CHATBOT_KNOWLEDGE_BASE.company.name).toBe("RIVR Systems");
    expect(CHATBOT_KNOWLEDGE_BASE.company.contactEmail).toBe("jonas@rivrsystems.com");
    expect(CHATBOT_KNOWLEDGE_BASE.company.responseTime).toBe("Within 1 business day");
  });

  it("should have core principles", () => {
    expect(CHATBOT_KNOWLEDGE_BASE.corePrinciples).toBeDefined();
    expect(CHATBOT_KNOWLEDGE_BASE.corePrinciples.length).toBe(4);
    expect(CHATBOT_KNOWLEDGE_BASE.corePrinciples[0]).toContain("Precision Over Volume");
  });

  it("should have four core services", () => {
    expect(CHATBOT_KNOWLEDGE_BASE.services).toBeDefined();
    const services = Object.keys(CHATBOT_KNOWLEDGE_BASE.services);
    expect(services.length).toBe(4);
    expect(services).toContain("webDesign");
    expect(services).toContain("development");
    expect(services).toContain("branding");
    expect(services).toContain("motionAnd3D");
  });

  it("should have three pricing tiers", () => {
    expect(CHATBOT_KNOWLEDGE_BASE.pricing).toBeDefined();
    const tiers = Object.keys(CHATBOT_KNOWLEDGE_BASE.pricing);
    expect(tiers.length).toBe(3);
    expect(tiers).toContain("launchpad");
    expect(tiers).toContain("scale");
    expect(tiers).toContain("enterprise");
  });

  it("should have correct pricing for Launchpad tier", () => {
    const launchpad = CHATBOT_KNOWLEDGE_BASE.pricing.launchpad;
    expect(launchpad.name).toBe("Launchpad");
    expect(launchpad.price).toBe("$500");
    expect(launchpad.includes).toContain("Up to 5 pages");
    expect(launchpad.excludes).toContain("Custom 3D elements");
  });

  it("should have correct pricing for Scale tier", () => {
    const scale = CHATBOT_KNOWLEDGE_BASE.pricing.scale;
    expect(scale.name).toBe("Scale");
    expect(scale.price).toBe("$1,500");
    expect(scale.badge).toBe("Most Popular");
    expect(scale.includes).toContain("Up to 12 pages");
    expect(scale.includes).toContain("Advanced animations & GSAP");
  });

  it("should have correct pricing for Enterprise tier", () => {
    const enterprise = CHATBOT_KNOWLEDGE_BASE.pricing.enterprise;
    expect(enterprise.name).toBe("Enterprise");
    expect(enterprise.price).toBe("Custom");
    expect(enterprise.badge).toBe("Enterprise");
    expect(enterprise.includes).toContain("Unlimited pages");
    expect(enterprise.includes).toContain("Full 3D & WebGL experience");
  });

  it("should have add-ons", () => {
    expect(CHATBOT_KNOWLEDGE_BASE.addOns).toBeDefined();
    expect(CHATBOT_KNOWLEDGE_BASE.addOns.length).toBeGreaterThan(0);
    const branding = CHATBOT_KNOWLEDGE_BASE.addOns.find((a) => a.name === "Branding Package");
    expect(branding).toBeDefined();
    expect(branding?.price).toBe("From $200");
  });

  it("should have process steps", () => {
    expect(CHATBOT_KNOWLEDGE_BASE.process).toBeDefined();
    const steps = Object.keys(CHATBOT_KNOWLEDGE_BASE.process);
    expect(steps.length).toBe(5);
    expect(steps).toContain("discovery");
    expect(steps).toContain("strategy");
    expect(steps).toContain("design");
    expect(steps).toContain("build");
    expect(steps).toContain("launch");
  });

  it("should have FAQ entries", () => {
    expect(CHATBOT_KNOWLEDGE_BASE.faq).toBeDefined();
    expect(CHATBOT_KNOWLEDGE_BASE.faq.length).toBeGreaterThan(0);
    const timelineQ = CHATBOT_KNOWLEDGE_BASE.faq.find((f) => f.question.includes("How long"));
    expect(timelineQ).toBeDefined();
    expect(timelineQ?.answer).toContain("1-3 weeks");
  });

  it("should have contact information", () => {
    expect(CHATBOT_KNOWLEDGE_BASE.contactInfo).toBeDefined();
    expect(CHATBOT_KNOWLEDGE_BASE.contactInfo.email).toBe("jonas@rivrsystems.com");
    expect(CHATBOT_KNOWLEDGE_BASE.contactInfo.projectTypes).toEqual(["Launchpad", "Scale", "Enterprise"]);
    expect(CHATBOT_KNOWLEDGE_BASE.contactInfo.budgetRanges.length).toBeGreaterThan(0);
  });

  it("should have all services with deliverables", () => {
    Object.values(CHATBOT_KNOWLEDGE_BASE.services).forEach((service) => {
      expect(service.name).toBeDefined();
      expect(service.description).toBeDefined();
      expect(service.deliverables).toBeDefined();
      expect(service.deliverables.length).toBeGreaterThan(0);
    });
  });
});
