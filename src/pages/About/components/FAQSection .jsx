import React from "react";

const FAQItem = ({ question, children, defaultOpen }) => {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);
  return (
    <div className={`border-b border-gray-200 cursor-pointer transition-all duration-300 ${isOpen ? 'bg-pink-50' : 'hover:bg-gray-50'}`} onClick={() => setIsOpen(!isOpen)}>
      <div className="flex justify-between items-center py-4 px-6">
        <span className={`text-lg font-medium ${isOpen ? 'text-pink-600' : 'text-gray-800'}`}>{question}</span>
        <span className="text-2xl text-gray-500">{isOpen ? '—' : '+'}</span>
      </div>
      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100 py-2 px-6' : 'max-h-0 opacity-0'}`}>
        <p className="text-gray-600 pb-4">{children}</p>
      </div>
    </div>
  );
};

const FAQSection = () => (
  <section className="container mx-auto px-4 py-16">
    <h2 className="text-4xl font-extrabold text-gray-800 text-center mb-12">Frequently Asked Questions</h2>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
      <div className="border border-gray-200 rounded-2xl overflow-hidden">
        <FAQItem question="Are CEEN Cosmetics products sulfate-free?" defaultOpen={true}>
          Yes, all of our products are completely sulfate-free...
        </FAQItem>
        <FAQItem question="Do your products contain any harmful chemicals?">
          We are committed to clean beauty...
        </FAQItem>
      </div>
      <div className="border border-gray-200 rounded-2xl overflow-hidden">
        <FAQItem question="How can I find the right product for my skin type?">
          We offer a quick and easy Skin Quiz...
        </FAQItem>
        <FAQItem question="Do you offer international shipping?">
          Yes, we proudly ship to over 50 countries...
        </FAQItem>
        <FAQItem question="What is your return policy?">
          We offer a 30-day, no-questions-asked money-back guarantee...
        </FAQItem>
      </div>
    </div>
  </section>
);

export default FAQSection;
