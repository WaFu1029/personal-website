export type Story = {
  slug: string;
  /** ISO month, so ordering doesn't depend on the array's order. */
  date: string;
  what: string;
  /** Null until written; the column just stays empty. */
  why: string | null;
};

const stories: Story[] = [
  {
    slug: "name-tag-guy",
    date: "2026-09",
    what:
      "for the first two months of my first semester of college, i wore a " +
      "name tag almost every day. i would stylize them with things like my " +
      "major or my name in chinese. i was inspired by that one instagram reel " +
      "from etymologynerd. it really did make it easier to make friends; not " +
      "only were the nametags a conversation starter, but people were less " +
      "intimidated because my name was right there. i quickly built a " +
      "reputation as “the name-tag guy,” and people would even jokingly call " +
      "me out when i didn’t have one.",
    why:
      "i probably looked a little silly, but it helped me make friends. as in " +
      "other stories, i’m not shy to achieve my goals (this does not mean, " +
      "of course, i will purposely be disruptive in doing so).",
  },
  {
    slug: "bedroom-algae",
    date: "2024-09",
    what:
      "i was really bored one day, and had the idea to grow algae in my " +
      "bedroom. i applied for a grant from this organization called griptape " +
      "and use the money to purchase tanks, growth lights, pumps, " +
      "thermometers, heaters, and, of course, culture. i quickly ran out of " +
      "the growth medium that came with my initial purchase, and made my own " +
      "using boiled spinach. at peak, i had 8 gallons on my desk. the algae " +
      "eventually died off.",
    why:
      "this was the first time i think i concretely realized that you can " +
      "just do things. i remember showing photos of my algae to classmates, " +
      "only for them to laugh at me—but i didn’t really care.",
  },
  {
    slug: "wafus-waffles",
    date: "2025-05",
    what:
      "when i was in my junior year of high school, i ran for student body " +
      "president. my friends and i came up with a clever stunt called " +
      "“wafu’s waffles,” wherein i would make a buttload of waffles and " +
      "give them out to the student body after class. one tuesday evening, i " +
      "made ~400 waffles from 11pm–4am in my kitchen. since we had a limited " +
      "campaign budget of $25, i borrowed items from my friends. i came to " +
      "school the next day with powdered sugar, fruits, syrup, whipped cream, " +
      "etc, and put my items in a fridge in the teacher’s lounge. we set up " +
      "the booth after school and ran out in 20 minutes.",
    why:
      "i love telling people this story because it shows two things about me: " +
      "that i’m willing to get my hands very, very dirty, and that i’m not " +
      "embarrassed to do so.",
  },
];

/** Newest first. */
export function getStories(): Story[] {
  return [...stories].sort((a, b) => b.date.localeCompare(a.date));
}
