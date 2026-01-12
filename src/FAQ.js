import React, { useState } from "react";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(-1);

  const faqData = [
    {
      question: "Does this product have a guarantee?",
      answer: "Yes, we provide a 1-year warranty guarantee for our products.",
    },
    {
      question: "How long does shipping usually take?",
      answer:
        "Typically, shipping takes between 5-7 business days depending on your location.",
    },
    {
      question: "How do I return a damaged item?",
      answer:
        "You can initiate a return by contacting our customer support team with your order number and photos of the damaged item.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <div className="faq-container">
      <h1 className="faq-title">Frequently Asked Questions</h1>
      <div className="faq-list">
        {faqData.map((item, index) => (
          <div
            key={index}
            className={`faq-item ${openIndex === index ? "open" : ""}`}
          >
            <button
              className="faq-question"
              onClick={() => toggleFAQ(index)}
              aria-expanded={openIndex === index}
            >
              <span className="faq-number">
                {index + 1 < 10
                  ? String(index + 1).padStart(2, "0")
                  : String(index + 1)}
              </span>
              <span className="faq-text">{item.question}</span>
              <span className="faq-toggle">
                {openIndex === index ? "-" : "+"}
              </span>
            </button>
            {openIndex === index && (
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
