/*
 * Extra sections and FAQs for the company pages (about, contact, quote, blog
 * index). They were 150-470 words each, and parts of them spoke to the site
 * owner rather than the buyer. Questions here deliberately avoid the ones on
 * the homepage and /faq.
 */
export type PageExtra = {
  sections: { title: string; body: string; bullets?: string[] }[];
  faqs: { question: string; answer: string }[];
};

export const pageExtras: Record<"about" | "contact" | "quote" | "blog", PageExtra> = {
  about: {
    sections: [
      {
        title: "One product family, made well",
        body:
          "The Cereal Boxes makes cereal packaging and nothing else: printed and blank cartons, mini and single-serve boxes, gable and gift formats, and the liners and mylar bags that go inside them. Keeping to one product family means every recommendation we give, from board grade to panel layout, comes from projects that look like yours.",
        bullets: [
          "Retail cereal cartons in standard and custom sizes",
          "Mini, small and sample formats for hotels, schools and promotions",
          "Inner liners and mylar bags matched to the carton",
          "Seasonal, limited-edition and personalized runs",
        ],
      },
      {
        title: "How a project runs",
        body:
          "Most projects follow the same path. You send the product, the size or fill weight and a quantity, and a quote typically comes back within 24 hours. We prepare the dieline, help with artwork if needed, and send a proof. Production usually takes about two to three weeks after the proof is approved, and the finished boxes ship flat to your address anywhere in the USA.",
      },
      {
        title: "Who we work with",
        body:
          "Our customers range from new breakfast brands printing a first short run to established makers reordering at wholesale volume. Granola and oat producers, private-label programs, subscription boxes, event planners and gift companies use the same cartons for products that are not cereal at all.",
      },
    ],
    faqs: [
      {
        question: "What does The Cereal Boxes make?",
        answer:
          "Cereal packaging: printed and blank cartons, mini and single-serve boxes, gable and gift formats, and the liners and mylar bags that sit inside them. Everything is made to your size and quantity rather than sold from a fixed catalog.",
      },
      {
        question: "Where is your office?",
        answer:
          "Our office is at 1639 70th St, Brooklyn, NY 11204. We work with brands across the United States by phone and email, and finished boxes ship to any US address.",
      },
      {
        question: "Can cereal boxes be used for products other than cereal?",
        answer:
          "Yes. Granola, oats, crackers, pet treats, tea, snack mixes and gift sets all use the same carton structures. If the product is dry and sold by weight, a cereal-style box with a liner usually suits it.",
      },
      {
        question: "Do you work with brands that are just starting out?",
        answer:
          "Yes. Low minimums and free design support exist for exactly that case, so a new brand can launch with a short run and reorder at larger quantities once the product is selling.",
      },
      {
        question: "Can private-label programs order through you?",
        answer:
          "Yes. Private-label and contract-packed cereals use the same process: we work from the retailer or brand specification, keep the dieline and artwork on file, and match color on every reorder.",
      },
      {
        question: "How does a typical project start?",
        answer:
          "With a short message or the quote form: the product, the box size or net weight, a quantity and any finish you have in mind. From there we confirm the structure and send a price.",
      },
    ],
  },
  contact: {
    sections: [
      {
        title: "Which way to get in touch",
        body:
          "Each channel suits a different stage. A phone call is quickest for a yes-or-no question about a size or material. Email works best when you want to attach artwork or a spec sheet. The form on this page sends your details straight to our packaging team and is the right choice when you want a quote.",
        bullets: [
          "Call for a quick question about formats or materials",
          "Email for artwork, dielines or a written brief",
          "Use the form or the quote page for pricing",
        ],
      },
      {
        title: "What to put in your first message",
        body:
          "A short message with the product, how much it weighs per box, the quantity you expect to order and whether the box will be printed is enough to start. If you already sell the product in a carton, the current box dimensions save a step.",
      },
    ],
    faqs: [
      {
        question: "Should I call, email or use the form?",
        answer:
          "Call for a quick question, email when you have files to send, and use the form or quote page when you want pricing. All three reach the same packaging team.",
      },
      {
        question: "What should my first message include?",
        answer:
          "The product, the net weight per box, the expected quantity and whether the box is printed or blank. Current dimensions or a photo of a similar box help us respond with the right options.",
      },
      {
        question: "Can I send artwork files by email?",
        answer:
          "Yes. Send AI, PDF or EPS files with fonts outlined, or high-resolution images if that is what you have. Large files can also be uploaded through the quote form.",
      },
      {
        question: "Who reads the messages sent through this page?",
        answer:
          "Inquiries go to our packaging team, who handle quotes, dielines and artwork questions. You will hear back from someone who can answer production questions directly.",
      },
    ],
  },
  quote: {
    sections: [
      {
        title: "What happens after you submit",
        body:
          "We read the request, check that the size, quantity and print details are complete, and ask for anything missing before pricing it. A quote typically comes back within 24 hours. If the structure you described is not the best fit for the product, the reply says so and prices the alternative as well.",
        bullets: [
          "Specs reviewed and gaps flagged",
          "Price for the structure, board, print and finish you chose",
          "Dieline and proof once you decide to go ahead",
        ],
      },
      {
        title: "If you do not know every detail yet",
        body:
          "Leave a field blank rather than guess. Tell us the product and roughly how much goes in each box, and we can suggest a size, a board and a print method. Many first quotes start with a fill weight and a photo of a box the brand likes.",
      },
    ],
    faqs: [
      {
        question: "Do I need final artwork to request a quote?",
        answer:
          "No. The price depends on the size, board, print coverage and finish, not on the finished design. Artwork can follow once you decide to order.",
      },
      {
        question: "Can I ask for prices on several sizes at once?",
        answer:
          "Yes. List each size and quantity in the project details, for example a 12 oz box and a mini sample box, and the quote prices each one so you can compare.",
      },
      {
        question: "Is the quote free?",
        answer:
          "Yes. Quotes are free and carry no obligation. You only commit once you approve a proof and confirm the order.",
      },
      {
        question: "Can I change the quantity after I receive the quote?",
        answer:
          "Yes. Send the new quantity and we re-price it. Because per-box cost falls as quantity rises, it can be worth asking for two or three quantities in the first request.",
      },
    ],
  },
  blog: {
    sections: [
      {
        title: "Where to start",
        body:
          "New to cereal packaging? Start with the guide to choosing the right box, then the posts on box sides and panels and on food-safe printing. Brands focused on sustainability should read the sustainable cereal packaging guide before writing any recycling claim on the box.",
      },
    ],
    faqs: [],
  },
};
