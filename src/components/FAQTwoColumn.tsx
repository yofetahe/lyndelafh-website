import React, { useState } from "react";

type input = {
  faqsData: {
        question: string;
        answer: string;
    }[]
}

export const FAQTwoColumn: React.FC<input> = ({ faqsData }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="faq-section">
      <div className="faq-heading">
        <h2>Frequently Asked Questions</h2>
        <p>Got questions? We've got answers.</p>
      </div>

      <div className="faq-layout">

        {/* LEFT: Questions */}
        <div className="faq-questions">
          {faqsData.map((faq, index) => (
            <button
              key={index}
              className={`faq-question ${
                activeIndex === index ? "active" : ""
              }`}
              onClick={() => setActiveIndex(index)}
              aria-expanded={activeIndex === index}
              aria-controls="faq-answer-panel"
            >
              <span>{faq.question}</span>
              <span className="faq-arrow">
                {activeIndex === index ? "−" : "+"}
              </span>
            </button>
          ))}
        </div>

        {/* RIGHT: Selected Answer */}
        <div
          className="faq-answer"
          id="faq-answer-panel"
          aria-live="polite"
        >
          <div className="faq-answer-content" key={activeIndex}>
            <span className="faq-label">FREQUENTLY ASKED QUESTION</span>

            <h3>{faqsData[activeIndex].question}</h3>

            <div className="faq-answer-text" dangerouslySetInnerHTML={{ __html: faqsData[activeIndex].answer }}/>
            
            <div className="faq-contact">
              <p>Still have questions?</p>
              <a href="/#contact">Contact Our Team →</a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}