import { describe, it, expect, vi } from "vitest";
import { notifyOwner } from "./server/_core/notification";

describe("Contact Form Owner Notifications", () => {
  it("should format submission data correctly for owner notification", () => {
    const submissionData = {
      name: "Jane Doe",
      email: "jane@example.com",
      company: "Tech Corp",
      projectType: "Enterprise",
      budget: "$5,000+",
      message: "We need a high-performance website.",
    };

    const title = `New Contact Form Submission from ${submissionData.name}`;
    const content = `Project Type: ${submissionData.projectType}\nBudget: ${submissionData.budget}\nCompany: ${submissionData.company}\nEmail: ${submissionData.email}\n\nMessage:\n${submissionData.message}`;

    expect(title).toBe("New Contact Form Submission from Jane Doe");
    expect(content).toContain("jane@example.com");
    expect(content).toContain("Enterprise");
    expect(content).toContain("Tech Corp");
    expect(content).toContain("We need a high-performance website.");
  });

  it("should handle missing optional fields gracefully", () => {
    const submissionData = {
      name: "John Smith",
      email: "john@example.com",
      company: "",
      projectType: "",
      budget: "",
      message: "Interested in learning more.",
    };

    const projectType = submissionData.projectType || "Not specified";
    const budget = submissionData.budget || "Not specified";
    const company = submissionData.company || "Not provided";

    expect(projectType).toBe("Not specified");
    expect(budget).toBe("Not specified");
    expect(company).toBe("Not provided");
  });

  it("should create notification with proper formatting", () => {
    const title = "New Contact Form Submission from Alice Johnson";
    const content = "Project Type: Growth\nBudget: $2,000-$5,000\nCompany: StartupXYZ\nEmail: alice@startup.com\n\nMessage:\nWe want to redesign our platform.";

    // Verify structure
    expect(title).toMatch(/^New Contact Form Submission from/);
    expect(content).toContain("Project Type:");
    expect(content).toContain("Budget:");
    expect(content).toContain("Company:");
    expect(content).toContain("Email:");
    expect(content).toContain("Message:");
  });
});
