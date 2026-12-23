export type WritingEntry = {
  slug: string;
  /** May mark italics with *asterisks*; use plainTitle() where markup can't go. */
  title: string;
  /** ISO date, so sorting stays honest regardless of how it's displayed. */
  date: string;
} & (
  | {
      /** One string per line — poems break where the poet broke them. */
      lines: string[];
      paragraphs?: never;
    }
  | {
      /** One string per paragraph. *italics* and [links](https://…) are rendered. */
      paragraphs: string[];
      lines?: never;
    }
);

// Newest first.
const entries: WritingEntry[] = [
  {
    slug: "you-can-cheat-on-everything",
    title: "*You Can Cheat on Everything*: We Need to Move on from Elizabeth Holmes",
    date: "2026-12-23",
    paragraphs: [
      "Over spring break of my senior year of high school, I flew out to San Francisco to work at a startup called Sperm Racing. Having gone viral on the Internet only months before after its first sperm race—[a fratty showdown between UCLA and USC](https://www.uscannenbergmedia.com/2025/04/28/usc-swims-to-victory-in-historic-sperm-race/)—Sperm Racing is one of many (in)famous biotech startups to come out of Silicon Valley, a category home to industry giants like Genentech and Mammoth Biosciences, and titanic wreckage at the bottom of the Gulf of California, like Theranos.",
      "Since 2016, amidst the downfall of her healthtech juggernaut, Elizabeth Holmes has [strategically retreated](https://www.nytimes.com/2023/05/07/business/elizabeth-holmes-theranos-interview.html) from the public eye—that is, she *had*, until the premiere of Nathan Fielder and Lance Oppenheim’s *You Can See Everything* only months ago at the Telluride Film Festival. A radical return under a less controversial spotlight, Holmes’ role in the documentary is at least a little unnerving. As Fielder presses her on the nature of her crimes, Holmes insists, with an eerie smile and stabbing blue eyes (which played an outsized role in the documentary’s promotion), on her pristine innocence. Sadly, despite the title, we cannot rationally believe that Holmes is letting us see everything. If someone lies once, they can lie again. It is heavily implied by the tense ending of the documentary that even Fielder has been manipulated by Holmes, transforming from an interrogative skeptic to a reluctant defender of her character.",
      "Still, I take a similar position to Fielder.",
      "Just as Holmes’ persona is not entirely genuine, so is her character (likely) not entirely contrived. Our imperfect world contains little absolutes. This is to say that there are some aspects of Holmes’ entrepreneurial journey that are probably admirable. For one, Holmes pursued a meaningful problem with powerful conviction (powerful, still, to a criminal fault). [Prominent investor and UVA Darden Professor Lester F. Alexander III](https://news.darden.virginia.edu/articles/theranos-darden-case) writes that “[her] vision of disrupting blood testing would have been a great thing if it were successful”—still acknowledging that “it’s not okay to commit fraud.” It’s not unlikely that Holmes had a strong passion for biosciences, and technology at large: After her freshman year at Stanford, Holmes didn’t work at a cushy firm, [but instead at a laboratory at the Genome Institute of Singapore](https://www.newyorker.com/magazine/2014/12/15/blood-simpler); even in high school, Holmes [sold C++ compilers to Chinese Universities](https://fortune.com/2014/06/12/theranos-blood-holmes/). Importantly, I don’t paint a blameless picture of Holmes: I believe that [she was significantly responsible for the suicide of Ian Gibbons](https://www.cbsnews.com/news/theranos-scientist-widow-elizabeth-holmes/), Theranos’ chief scientist, and that journalist [Joseph Rago’s death could have been prevented](https://www.wired.com/story/how-elizabeth-holmes-tricked-wired-and-everyone-else/) had Theranos’ technology not given him a false sense of security. But it is undeniable that certain aspects of Holmes’ character are solid—enough, at least, to briefly [inspire the next generation of female founders](https://fortune.com/2015/10/12/elizabeth-holmes-calls-on-women/).",
      "Really, I think that *You Can See Everything*’s explosive reception invites us to re-examine Holmes, perhaps even compare her to the entrepreneurs of today, now that we may view her with some chronological and mental distance from her crimes. Indeed, I fear that writing Holmes off as a criminal lacking a single aspirational trait, paradoxically enough, hampers our ability to examine the issues with Silicon Valley now.",
      "These problems, I think, are concentrated most in Chungin “Roy” Lee. In February 2026, writer Sam Kriss released a satirical, but thoughtful essay in *Harper’s Magazine* titled [“Child’s Play”](https://harpers.org/archive/2026/03/childs-play-sam-kriss-ai-startup-roy-lee/) detailing his thoughts and observations of modern San Francisco, focusing most intensely on Lee, the outspoken co-founder and CEO of Cluely [who had dropped out of Columbia following his suspension](https://www.columbiaspectator.com/news/2025/04/07/this-isnt-even-really-cheating-interview-coder-founders-drop-out-amid-disciplinary-action-over-ai-software/). Roy was suspended, Kriss explains, because of his software Interview Coder, meant to help students cheat on engineering interviews for Amazon and Google. Cluely was built on this same premise, except for any sort of online meeting: Their manifesto leads with [“we want to cheat on everything.”](https://cluely.com/manifesto)",
      "More notable is Kriss’ analysis of Roy’s character. He notes that Lee “didn’t see anything valuable in overcoming adversity”; talking about his company and its thesis to “cheat on everything,” Lee seems OK with creating “a world of rapid inequality” with “well-placed cheaters [becoming] massively more productive” if it meant “a world in which AI could frictionlessly everyone whatever they wanted at any time.” Indeed, Lee does not care about the implications of his company’s technology, or whether it should be built—that he *can* is sufficient, a mindset that Kriss calls being “high agency.” To be high agency means that you just do things, without much thought for why (actually, reflecting too much on why often slows you down in executing, so why reflect at all?) Kriss, [and many others](https://www.nytimes.com/2026/04/01/opinion/high-agency-silicon-valley.html), have observed that VCs nowadays love throwing checks at people as long as they are agentic. Lee is “clearly a highly agentic person, but what was all this agency being used for?” Sure, we *can* just do things, but we must consider *what* we do. Whether Holmes committed fraud or not, I imagine most would agree that Theranos’ purpose is more meaningful than Cluely’s—cheaply testing for disease vs. creating a wild west where everybody cheats and nobody wins.",
      "This is my argument. We must stop beating the blue-eyed, lipstick-wearing, turtleneck-swaddled horse, and address those lacking the only admirable traits the horse had. It is not productive to further examine Holmes; she committed fraud, but we already *know* that fraud is condemnable. What Silicon Valley does not yet seem to know is that agency, absent purpose, is not decency. Our reluctance to let off Holmes, eliding the fact that bad actors can have meaningful purpose, produces the illusion that meaningful purpose is not needed to be a good actor at all. *Both* purpose and agency are necessary, but not independently sufficient, for great founders.",
      "I’m hesitant to offer a solution here. Holmes cared so much about bettering the world that she broke its rules and people to do it; Lee has not broken any rules (loosely), but has broken Silicon Valley’s culture. Is the way forward doing meaningful things, moving on when they don’t work, and repeating until success? We might turn to the nostalgic beginnings of Silicon Valley: Is that not, after all, what Steve Jobs did? Perhaps Holmes only wore the outfit, but didn’t step into the shoes.",
      "In his article, Kriss also mentions Eric Zhu, the CEO of Sperm Racing. I idolized Eric from 11th grade, admiring the *agency* he displayed in starting VC funds by taking meetings out of his high school bathroom (a true story.) When I went to work for him, I was disillusioned. Sperm Racing was a clown car that was all gas, no brakes, and no direction. Not only did they race sperm, but they made sperm-enhancing gummies, sperm-enhancing underwear, a gambling site called Shaft Kings, and AI pornography. Though the culture was not hostile like Theranos’, I couldn’t help but feel depressed. Why was it that the most capable, highest-velocity, highest-agency people put their efforts into encouraging cheating or producing synthetic pornography? I quit the company because I couldn’t believe in any it.",
      "It’s not worth breaking the law for, but founders need to build things *we* can believe in.",
    ],
  },
  {
    slug: "apple-seed",
    title: "apple seed",
    date: "2026-12-01",
    lines: [
      "dark barely escaped",
      "palms swallowing sharp blue glass",
      "i am born again",
    ],
  },
];

export function getWriting(): WritingEntry[] {
  return [...entries].sort((a, b) => b.date.localeCompare(a.date));
}

export function plainTitle(entry: WritingEntry): string {
  return entry.title.replaceAll("*", "");
}

export function getWritingEntry(slug: string): WritingEntry | undefined {
  return entries.find((entry) => entry.slug === slug);
}


