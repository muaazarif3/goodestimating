import { business } from "@/content/business";
export function prepareQuote(data: FormData) {
  const read = (key: string) => String(data.get(key) ?? "").trim();
  const name = read("name"),
    email = read("email"),
    location = read("location"),
    notes = read("notes");
  const trades = data
    .getAll("trades")
    .map(String)
    .filter((t) =>
      ["Mechanical", "Electrical", "Plumbing", "Combined MEP"].includes(t),
    );
  if (
    !name ||
    !location ||
    !notes ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !trades.length
  )
    throw new Error(
      "Enter your name, a valid email, project location, at least one trade and project notes.",
    );
  const link = read("plans");
  if (link) {
    let parsed: URL;
    try {
      parsed = new URL(link);
    } catch {
      throw new Error(
        "Enter a complete document link starting with https:// or http://.",
      );
    }
    if (!["https:", "http:"].includes(parsed.protocol))
      throw new Error("Use an https:// or http:// document link.");
  }
  for (const [key, value] of data) {
    if (
      String(value).length >
      (key === "notes" ? 3000 : key === "plans" ? 2000 : 200)
    )
      throw new Error(
        "One of the fields is too long. Please shorten it and try again.",
      );
  }
  const summary = `Project quote enquiry — Good Estimating LLC\n\nName: ${name}\nCompany: ${read("company") || "Not provided"}\nEmail: ${email}\nPhone: ${read("phone") || "Not provided"}\nProject location: ${location}\nRequired trades: ${trades.join(", ")}\nBid deadline: ${read("deadline") || "Not provided"}\nPlans/document link: ${link || "Not provided"}\n\nProject notes:\n${notes}`;
  return {
    summary,
    href: `mailto:${business.email}?subject=${encodeURIComponent("Project quote enquiry")}&body=${encodeURIComponent(summary)}`,
  };
}
