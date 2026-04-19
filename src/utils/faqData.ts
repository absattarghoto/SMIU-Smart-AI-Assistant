
export type FAQItem = {
  q: string;
  a: string;
};

export type FAQCategory = {
  category: string;
  questions: FAQItem[];
};

export const INITIAL_FAQS: FAQCategory[] = [
  {
    category: 'Admissions',
    questions: [
      {
        q: 'When are admissions open for Fall 2026?',
        a: 'Admissions for Fall 2026 are expected to open in July 2026. Keep an eye on the official SMIU website for exact dates and application deadlines.',
      },
      {
        q: 'What are the basic eligibility criteria for Undergraduate programs?',
        a: 'The basic eligibility criteria for most undergraduate programs is at least 50% marks in Intermediate (HSC) or equivalent qualification.',
      },
      {
        q: 'How can I apply for admission?',
        a: 'You can apply online through the SMIU Admission Portal. You will need to create an account, fill in your details, upload required documents, and pay the processing fee.',
      },
      {
        q: 'Is there an entrance test for admissions?',
        a: 'Yes, most undergraduate and graduate programs require an entrance test followed by an interview for successful candidates.',
      }
    ],
  },
  {
    category: 'Fees & Finance',
    questions: [
      {
        q: 'What is the semester fee for Computer Science?',
        a: 'The semester fee for BS Computer Science is approximately PKR 65,000 - 75,000. This is subject to change as per university policy.',
      },
      {
        q: 'Are there any scholarships available?',
        a: 'Yes, SMIU offers several scholarships including Merit-based, Need-based, and HEC Need-based scholarships for deserving students.',
      },
      {
        q: 'How can I pay my fees?',
        a: 'Fees can be paid through designated bank branches using the system-generated fee voucher or via online banking portals as specified by the accounts office.',
      }
    ],
  },
  {
    category: 'Exams & Schedule',
    questions: [
      {
        q: 'When are the mid-term exams usually held?',
        a: 'Mid-term exams are typically held in the 8th or 9th week of the semester. Exact dates are provided in the academic calendar.',
      },
      {
        q: 'Where can I find my exam schedule?',
        a: 'Exam schedules are posted on the official SMIU CMS and university notice boards at least two weeks before the exams start.',
      },
      {
        q: 'What is the policy for make-up exams?',
        a: 'Make-up exams are only allowed in extreme cases (medical or emergency) with proper documentation and approval from the department head.',
      }
    ],
  },
  {
    category: 'Campus Life',
    questions: [
      {
        q: 'What are the library timings?',
        a: 'The university library is open from 8:30 AM to 8:00 PM on weekdays and 9:00 AM to 5:00 PM on Saturdays.',
      },
      {
        q: 'How can I get my student ID card?',
        a: 'New students can apply for their ID cards at the IT department after completing their admission formalities.',
      },
      {
        q: 'Does SMIU provide transport facilities?',
        a: 'Yes, SMIU provides pick-and-drop services for students on designated routes across the city.',
      }
    ]
  }
];
