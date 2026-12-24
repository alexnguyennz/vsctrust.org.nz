import Marquee from "@/components/ui/marquee";

const quotes = [
  {
    quote: "Thank you for all that you do to take care of people in the city.",
  },
  {
    quote: "Love Take 10, thanks for all the positive mahi.",
  },
  {
    quote:
      "These guys offer such a valuable service, having an opportunity to stop and rest is a very important mission.",
  },
  {
    quote:
      "I feel like they truly care about people on the street, making sure they are getting home safely.",
  },
];

const Card = ({ quote }: { name?: string; quote: string }) => {
  return (
    <figure
      className={
        "relative w-80 cursor-default overflow-hidden rounded-3xl border border-orange-100 bg-[#fdf0e9] p-7 sm:w-96"
      }
    >
      <span aria-hidden="true" className="block font-serif text-5xl leading-none text-orange-500">&ldquo;</span>
      <blockquote className="mt-1 text-base leading-relaxed text-gray-800 sm:text-lg">{quote}</blockquote>
    </figure>
  );
};

export function Quotes() {
  return (
    <Marquee pauseOnHover className="[--duration:45s]">
      {quotes.map((quote, idx) => (
        <Card key={idx} {...quote} />
      ))}
    </Marquee>
  );
}
