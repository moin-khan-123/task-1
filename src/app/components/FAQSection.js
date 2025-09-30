import FAQItem from "./FAQItem";
import faqItems from "./faqItems";

export default function FAQSection() {
  return (
    <section className="bg-gradient-to-b">
      <div className="max-w-screen-xl mx-auto px-5 bg-white ">
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <h2 className="font-bold text-3xl sm:text-4xl lg:text-6xl mt-8 tracking-tight">
            Frequently asked questions
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="grid divide-y divide-neutral-200 max-w-md sm:max-w-2xl lg:max-w-4xl mx-auto mt-12">
          {faqItems.map((item, index) => (
            <FAQItem
              key={index}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
