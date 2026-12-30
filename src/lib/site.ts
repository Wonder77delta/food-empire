export const site = {
  name: "Food Empire",
  wordmark: "FOOD EMPIRE",
  tagline: "Every Celebration Deserves Something Sweet.",
  intro:
    "Beautifully crafted cakes, quality ingredients and affordable prices, made to make your special moments unforgettable.",
  phoneDisplay: "08033493525",
  phoneTel: "+2348033493525",
  whatsappE164: "2348033493525",
  addressLines: ["50 Ire-Akari Estate Rd", "Isaga Tedo, Lagos 100001", "Lagos, Nigeria"],
  addressOneLine: "50 Ire-Akari Estate Rd, Isaga Tedo, Lagos 100001, Lagos, Nigeria",
  mapsQuery: "50 Ire-Akari Estate Rd, Isaga Tedo, Lagos 100001",
  hours: [
    { days: "Monday–Saturday", time: "8:00 AM–8:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  credit: "Nimrod Technologies",
  sampleNotice:
    "Designs on this website are illustrative samples. They are not a price list and not photographs of cakes currently on display. Food Empire confirms the design, availability and price on WhatsApp.",
} as const;

export const steps = [
  { n: "01", title: "Explore", text: "Browse the sample catalogue and see the kinds of cakes Food Empire makes." },
  { n: "02", title: "Choose", text: "Select a sample design or describe a custom cake." },
  { n: "03", title: "Tell us", text: "Add quantity, the date, and whether you want delivery or pickup." },
  { n: "04", title: "WhatsApp", text: "Send the summary. WhatsApp opens with your request already written." },
  { n: "05", title: "Confirm", text: "Food Empire replies with availability, the final price and how to pay." },
  { n: "06", title: "Collect", text: "Arrange home delivery or in-store pickup once the order is confirmed." },
] as const;

export const reasons = [
  {
    title: "Affordable cakes",
    text: "Celebration cakes priced with care, so a beautiful cake can fit the occasion.",
  },
  {
    title: "Beautiful designs",
    text: "Thoughtful finishes for birthdays, weddings, anniversaries and other gatherings.",
  },
  {
    title: "Quality ingredients",
    text: "Cakes made with ingredients Food Empire is happy to stand behind.",
  },
] as const;
