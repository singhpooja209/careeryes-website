// CareerYes settings. Change these and save; nothing else needs editing.
const CONFIG = {
  // Contact details shown on the About page and in the footer. Bookings go to the admin page.
  email: 'careeryes2026@gmail.com',
  whatsapp: '919911059682',   // country code + number, digits only
  location: '',           // shown on the About page when filled in

  // The three groups, in the order they appear.
  groups: [
    { name: 'Get hired', line: 'For anyone starting out, applying or changing jobs.' },
    { name: 'Skills and coaching', line: 'Improve how you speak, sell and handle pressure.' },
    { name: 'Teams and colleges', line: 'Training for companies, campuses and online groups.' }
  ],

  // price: the starting price. per: 'an hour', or '' for a fixed service. No price shows "Ask for a quote".
  // img: a file name in the photos folder, without .jpg. gets: everything the service includes.
  // bring: what the visitor should have ready, shown for services without a gets list.
  services: [
    { id: 'cv', group: 'Get hired', img: 'writing', name: 'CV and resume writing', price: '₹599', per: '',
      text: 'A CV written for the job you want, at any stage of your career.',
      gets: ['ATS-friendly CV writing', 'Professional resume writing', 'Fresher resume', 'Experienced professional resume', 'Executive resume', 'International CV (UAE and overseas)', 'Cover letter writing', 'CV review and improvement'] },
    { id: 'linkedin', group: 'Get hired', img: 'laptop', name: 'LinkedIn profile optimisation', price: '₹1,999', per: '',
      text: 'We rework your LinkedIn profile so that recruiters can quickly see what you do, what you do well and what you want next.', gets: [],
      bring: ['The link to your LinkedIn profile', 'Your latest resume, even if it is out of date', 'The kind of job you want next'] },
    { id: 'interview', group: 'Get hired', img: 'notes', name: 'Interview preparation', price: '₹500', per: 'an hour',
      text: 'Prepare for every stage, from the first HR call to the salary discussion.',
      gets: ['HR interview preparation', 'Mock interviews', 'Sales and marketing interviews', 'Banking and NBFC interviews', 'EdTech interviews', 'Management round preparation', 'Group discussion preparation', 'Salary negotiation preparation'] },
    { id: 'career', group: 'Get hired', img: 'letter', name: 'Career development', price: '', per: '',
      text: 'Decide where you want to go, and plan the steps that will take you there.',
      gets: ['Career counselling', 'Career guidance', 'Career transition support', 'Career roadmap planning', 'Professional development', 'Job readiness programmes'] },

    { id: 'softskills', group: 'Skills and coaching', img: 'team', name: 'Soft skills and personality development', price: '₹500', per: 'an hour',
      text: 'Speak clearly, carry yourself with confidence and work well with others.',
      gets: ['Communication skills', 'Business communication', 'Public speaking', 'Personality development', 'Confidence building', 'Body language and tonality', 'Workplace etiquette', 'Email and telephone etiquette', 'Presentation skills', 'Leadership communication', 'Workplace English'] },
    { id: 'sales', group: 'Skills and coaching', img: 'typing', name: 'Sales training', price: '₹500', per: 'an hour',
      text: 'Get better at sales conversations, from the first call to the close.', gets: [],
      bring: ['What you sell', 'Who your customers are', 'The part of the conversation you find hardest'] },
    { id: 'life', group: 'Skills and coaching', img: 'sea', name: 'Life and mental coaching', price: '₹500', per: 'an hour',
      text: 'Time to talk through your goals and what is getting in the way. This is coaching, and it does not replace medical care or therapy.', gets: [],
      bring: ['What you would like to change', 'What you have tried so far', 'One goal for the first session'] },

    { id: 'corporate', group: 'Teams and colleges', img: 'office', name: 'Corporate training', price: '₹2,000', per: 'an hour',
      text: 'Sessions that build the skills your team uses every day.',
      gets: ['Corporate communication', 'Sales effectiveness training', 'Customer service excellence', 'Leadership development', 'Business etiquette', 'Employee engagement workshops', 'Team building', 'Behavioural skills training'] },
    { id: 'college', group: 'Teams and colleges', img: 'training', name: 'College and institutional training', price: '₹2,000', per: 'an hour',
      text: 'Help your students move from campus to their first job.',
      gets: ['Campus to corporate training', 'Placement readiness training', 'Employability skills development', 'Interview readiness workshops', 'Resume building workshops', 'LinkedIn masterclasses', 'Group discussion and public speaking', 'Train the trainer programmes'] },
    { id: 'workshops', group: 'Teams and colleges', img: 'online', name: 'Workshops and webinars', price: '₹2,000', per: 'an hour, online',
      text: 'Online sessions for your group, one topic at a time.',
      gets: ['Public speaking workshops', 'Career development webinars', 'Resume building masterclasses', 'LinkedIn workshops', 'Interview preparation workshops', 'Personality development workshops', 'Confidence and communication workshops'] }
  ],

  // The tools visitors can use on the site itself.
  tools: [
    { open: 'resume', name: 'Resume builder', text: 'Three layouts, a live preview and a PDF to download.' },
    { open: 'letter', name: 'Cover letter builder', text: 'Answer five prompts and get a one-page letter.' },
    { open: 'interview', name: 'Interview practice', text: '16 common questions, a timer and an instant answer check.' },
    { open: 'softskills', name: 'Soft skills lessons', text: 'Six short lessons, each with a situation to handle.' },
    { open: 'tracker', name: 'Job tracker', text: 'Keep every application, its status and your next step in one place.' }
  ]
};
