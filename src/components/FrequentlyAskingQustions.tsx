import "./FAQSection.css";
import { FAQTwoColumn } from "./FAQTwoColumn";
import { FAQAccordion } from "./FAQAccordion";

const faqsData = [
  {
    // General & Transitioning Care
    question:
      "What is an Adult Family Home, and how is it different from assisted living?",
    answer:
      "An Adult Family Home (AFH) is a residential home licensed by Washington State to provide 24-hour personalized care, housing, and supervision for up to six seniors in a warm, neighborhood setting. Unlike large assisted living facilities with dozens or hundreds of residents, our smaller environment ensures a high caregiver-to-resident ratio, personalized daily routines, and a true family atmosphere where no resident is ever lost in the crowd.",
  },
  {
    question:
      "How do we know if Lyndel Adult Family Home is the right fit for our loved one?",
    answer:
      "Lyndel is ideal for seniors who require assistance with daily tasks (such as bathing, medication management, mobility, or meal preparation) or specialized support (including memory care), but who prefer the comfort, quiet, and dignity of a real home over an institutional facility. We conduct a personalized intake assessment prior to admission to ensure we can meet all of your loved one’s physical, medical, and social needs.",
  },
  {
    question: "How does the admission process work?",
    answer: `
    Getting started is simple and supportive:
    <ol>
    <li>1. <b>Schedule a Tour</b>: Contact us to visit our home in Lynnwood, WA, and meet our care team.</li>
    <li>2. <b>Assessment</b>: Our licensed nursing team conducts a care assessment to evaluate your loved one's health history, daily routines, and care preferences.</li>
    <li>3. <b>Care Plan Creation</b>: We develop an individualized care plan tailored specifically to their needs.</li>
    <li>4. <b>Move-In</b>: Once paperwork and licensing requirements are complete, we welcome your family member home and assist them with a smooth, gentle transition.</li>
    </ol>`,
  },
  {
    // Care, Medical & Staffing
    question:
      "What clinical and medical qualifications does the care team have?",
    answer:
      "Our facility is licensed by the State of Washington and led by a Licensed Practical Nurse (LPN) with extensive experience in clinical care, senior health, and specialized nursing supervision. Our caregivers receive continuous training in emergency response, medication administration, dementia care, safe transfer techniques, and dignified personal assistance.",
  },
  {
    question: "Is staff available during the night?",
    answer:
      "Yes. We provide 24/7 supervision and assistance. Caregivers are available round-the-clock to respond to calls, assist with nighttime routines, manage mobility needs, and handle any urgent situations.",
  },
  {
    question: "How are medications managed?",
    answer:
      "All medications are stored securely and administered by trained staff under professional nursing oversight in compliance with Washington State regulations. We handle order tracking, pharmacy coordination, daily delivery logs, and reminder schedules so families never have to worry about missed doses.",
  },
  {
    question: "Can residents keep their own primary care doctors?",
    answer:
      "Absolutely. Residents can continue seeing their preferred physicians, specialists, and therapists. We regularly coordinate with outside health providers, physical therapists, hospice teams, and visiting nurses to ensure seamless continuity of care.",

    // Daily Life & Accommodations
  },
  {
    question:
      "Can my loved one bring their own furniture and personal belongings?",
    answer:
      "Yes! We strongly encourage residents to bring favorite chairs, photos, bedding, and personal keepsakes to make their private or companion room feel like home.",
  },
  {
    question: "What options are available for meals and special diets?",
    answer:
      "We prepare fresh, home-cooked meals daily in our central kitchen. We easily accommodate special dietary requirements—including low-sodium, diabetic, pureed, soft food, or allergy-conscious menus—tailored to each resident's care plan and personal tastes.",
  },
  {
    question: "What are your visiting hours?",
    answer:
      "Family and friends are always welcome! Our standard visiting hours are daily from 9:00 AM to 6:00 PM, though we can easily accommodate flexible visit arrangements to fit your family's schedule.",
  },
  {
    question: "How much does it cost to live at Lyndel Adult Family Home?",
    answer: `
          
        <p>
          Our monthly rates generally range from
          <strong>$6,000 to $12,000</strong>, depending on room selection,
          individual care needs, and the level of assistance and supervision required.
        </p>

        <br/>
        <p>For general guidance, our starting rates are:</p>

        <br/>
        <table>
          <thead>
            <tr>
              <th>Room Type and Care Level</th>
              <th>Starting Monthly Rate</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Shared Room – Basic Care</td>
              <td>$6,000</td>
            </tr>
            <tr>
              <td>Shared Room – Moderate Care</td>
              <td>$7,000</td>
            </tr>
            <tr>
              <td>Private Room – Basic Care</td>
              <td>$7,000</td>
            </tr>
            <tr>
              <td>Private Room – Moderate Care</td>
              <td>$8,000</td>
            </tr>
            <tr>
              <td>Private Room – Higher Care Needs</td>
              <td>$9,500+</td>
            </tr>
          </tbody>
        </table>

        <br/>
        <p>
          These are starting rates, not guaranteed prices. Your loved one's
          final monthly rate will be determined after an individual assessment
          and discussion of their care needs and room preferences.
        </p>
      
    `},
  {
    question: "What is included in the monthly rate?",
    answer: `
    <p>Our monthly rate includes:</p>

    <ul>
      <li>* Private or shared room accommodation, depending on the selected room.</li>
      <li>* Daily meals and food.</li>
      <li>* Assistance with personal care and activities of daily living.</li>
      <li>* Medication management and supervision.</li>
      <li>* Daily care, supervision, and safety monitoring.</li>
      <li>* Activities and opportunities for social engagement.</li>
    </ul>

    <br/>
    <p>
      Some services and supplies may involve additional fees, including
      admission and annual assessment fees, nurse delegation services
      when applicable, and personal care or hygiene supplies.
      We explain applicable additional costs before admission.
    </p>
  `},
  {
    question: "What is the difference between Basic Care and Moderate Care?",
    answer: `
    <p>
      We consider the amount of assistance, supervision, and caregiver
      time a resident needs when determining their care level.
    </p>

    <br />
    <b>Basic Care</b>

    <p>
      Basic Care is generally appropriate for residents who are mostly
      independent with daily activities but need occasional assistance,
      reminders, or supervision.
    </p>

    <ul>
      <li>* Mostly independent with walking and transferring.</li>
      <li>* Needs occasional reminders for bathing, dressing, or grooming.</li>
      <li>* Eats independently once meals are prepared.</li>
      <li>* Needs routine medication management.</li>
      <li>* Benefits from general supervision and safety monitoring.</li>
      <li>* Requires limited hands-on assistance with daily activities.</li>
    </ul>

    <br/>
    <b>Moderate Care</b>

    <p>
      Moderate Care is generally appropriate for residents who need
      regular hands-on assistance with several daily activities or
      more frequent supervision.
    </p>

    <ul>
      <li>* Regular assistance with bathing, dressing, or grooming.</li>
      <li>* Assistance or reminders with toileting and incontinence care.</li>
      <li>* Frequent reminders, redirection, or supervision due to memory impairment.</li>
      <li>* Assistance with walking or transferring.</li>
      <li>* Regular medication management and monitoring.</li>
      <li>* Frequent reminders or assistance with meals and hydration.</li>
    </ul>

    <br/>
    <b>Higher Care Needs</b>

    <p>
      Higher Care Needs generally describes residents who require
      more extensive or frequent assistance and supervision.
    </p>

    <ul>
      <li>* Extensive assistance with multiple daily activities.</li>
      <li>* Significant mobility or transfer assistance.</li>
      <li>* Frequent incontinence care and personal hygiene assistance.</li>
      <li>* Close supervision due to cognitive impairment or safety concerns.</li>
      <li>* More complex care routines or additional monitoring.</li>
    </ul>

    <br/>
    <p>
      These descriptions are general guidelines to help families
      understand our pricing. They are not official state-defined
      care categories.
    </p>
    `
  },
  {
    question: "How do you determine a resident's care level and monthly rate?",
    answer: `
      <p>
        Before admission, we conduct an individual assessment to understand
        the resident's abilities, preferences, health-related care needs,
        and daily routines.
      </p>

      <br/>
      <p>We consider factors such as:</p>

      <ul>
        <li>* Mobility, walking, and transfer assistance.</li>
        <li>* Bathing, dressing, grooming, and personal hygiene.</li>
        <li>* Toileting and incontinence care.</li>
        <li>* Memory, communication, and supervision needs.</li>
        <li>* Medication management and nurse delegation needs, when applicable.</li>
        <li>* Eating, meal assistance, and hydration.</li>
        <li>* Frequency of assistance during the day and night.</li>
      </ul>

      <br/>
      <p>
        The assessment helps us determine the appropriate care services
        and monthly rate. A medical diagnosis alone does not determine
        the price; we consider each resident's actual care needs.
      </p>
    `
  },
  {
    question: "Can the monthly rate change if my loved one's care needs increase?",
    answer: `
      <p>
        Yes. If a resident's care needs change over time, we may need to
        reassess their services and monthly rate. We discuss any proposed
        changes with the resident or their representative and explain
        the reasons before making adjustments.
      </p>
    `
  },
  {
    question: "Do you offer private and shared rooms?",
    answer: `
      <p>
        Yes. Lyndel Adult Family Home offers both private and shared
        room options. Pricing depends on the room selected and the
        resident's individual care needs. We encourage families to
        schedule a tour to see the available accommodations.
      </p>
    `
  },
  {
    question: "How can I get an exact monthly price?",
    answer: `
      <p>
        The best way to receive an accurate estimate is to contact us
        and schedule a conversation or tour. We will learn about your
        loved one's care needs, discuss room availability, and explain
        the expected monthly cost and any additional fees.
      </p>

      <br/>
      <p>
        <strong>
          Contact Lyndel Adult Family Home to schedule a visit and learn
          how we can support your loved one.
        </strong>
      </p>
    `
  }  
];

export default function FAQSection() {
  return (
    <section id="faq" className="faq-section">
      {/* Desktop: Two-column FAQ */}
      <div className="faq-desktop">
        <FAQTwoColumn faqsData={faqsData} />
      </div>

      {/* Mobile: Accordion FAQ */}
      <div className="faq-mobile">
        <FAQAccordion faqsData={faqsData} />
      </div>
    </section>
  );
}

