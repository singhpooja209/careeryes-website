// CareerYes settings. Change these and save; nothing else needs editing.
const CONFIG = {
  // Contact details shown on the About page and in the footer. Bookings go to the admin page.
  email: 'aka.singh92@gmail.com',
  whatsapp: '919911059682',   // country code + number, digits only
  location: '',           // shown on the About page when filled in

  // The three groups, in the order they appear.
  groups: [
    { name: 'Get hired', line: 'For anyone applying, moving jobs or starting out.' },
    { name: 'Skills and coaching', line: 'Grow how you speak, sell and handle pressure.' },
    { name: 'Teams and colleges', line: 'Training for companies, campuses and online groups.' }
  ],

  // price: the starting price. per: 'an hour', or '' for a fixed service. No price shows "Ask for a quote".
  // img: a file name in the photos folder, without .jpg. gets: everything the service includes.
  services: [
    { id: 'cv', group: 'Get hired', img: 'writing', name: 'CV and resume writing', price: '₹599', per: '',
      text: 'A CV written for the job you want, whatever stage you are at.',
      gets: ['ATS-friendly CV writing', 'Professional resume writing', 'Fresher resume', 'Experienced professional resume', 'Executive resume', 'International CV (UAE and overseas)', 'Cover letter writing', 'CV review and improvement'] },
    { id: 'linkedin', group: 'Get hired', img: 'laptop', name: 'LinkedIn profile optimization', price: '₹1,999', per: '',
      text: 'We rework your LinkedIn profile so that a recruiter who opens it quickly sees what you do, what you are good at and what you want next.', gets: [] },
    { id: 'interview', group: 'Get hired', img: 'notes', name: 'Interview preparation', price: '₹500', per: 'an hour',
      text: 'Practise for the interview you have, from the first HR call to the offer.',
      gets: ['HR interview preparation', 'Mock interviews', 'Sales and marketing interviews', 'Banking and NBFC interviews', 'EdTech interviews', 'Management round preparation', 'Group discussion preparation', 'Salary negotiation preparation'] },
    { id: 'career', group: 'Get hired', img: 'letter', name: 'Career development', price: '', per: '',
      text: 'Work out where you want to go and the steps that get you there.',
      gets: ['Career counselling', 'Career guidance', 'Career transition support', 'Career roadmap planning', 'Professional development', 'Job readiness programmes'] },

    { id: 'softskills', group: 'Skills and coaching', img: 'team', name: 'Soft skills and personality development', price: '₹500', per: 'an hour',
      text: 'Speak clearly, carry yourself well and be easy to work with.',
      gets: ['Communication skills', 'Business communication', 'Public speaking', 'Personality development', 'Confidence building', 'Body language and tonality', 'Workplace etiquette', 'Email and telephone etiquette', 'Presentation skills', 'Leadership communication', 'Workplace English'] },
    { id: 'sales', group: 'Skills and coaching', img: 'typing', name: 'Sales training', price: '₹500', per: 'an hour',
      text: 'Get better at the conversations that sales depend on, from the first call to the close. Tell us what you sell and who you sell to when you book.', gets: [] },
    { id: 'life', group: 'Skills and coaching', img: 'sea', name: 'Life and mental coaching', price: '₹500', per: 'an hour',
      text: 'Time to talk through your goals and what is getting in the way. This is coaching. It does not replace medical care or therapy.', gets: [] },

    { id: 'corporate', group: 'Teams and colleges', img: 'office', name: 'Corporate training', price: '₹2,000', per: 'an hour',
      text: 'Sessions for your team on the skills your work depends on.',
      gets: ['Corporate communication', 'Sales effectiveness training', 'Customer service excellence', 'Leadership development', 'Business etiquette', 'Employee engagement workshops', 'Team building', 'Behavioural skills training'] },
    { id: 'college', group: 'Teams and colleges', img: 'training', name: 'College and institutional training', price: '₹2,000', per: 'an hour',
      text: 'Help students move from campus to their first job.',
      gets: ['Campus to corporate training', 'Placement readiness training', 'Employability skills development', 'Interview readiness workshops', 'Resume building workshops', 'LinkedIn masterclasses', 'Group discussion and public speaking', 'Train the trainer programmes'] },
    { id: 'workshops', group: 'Teams and colleges', img: 'online', name: 'Workshops and webinars', price: '₹2,000', per: 'an hour, online',
      text: 'Online sessions for your group, one topic at a time.',
      gets: ['Public speaking workshops', 'Career development webinars', 'Resume building masterclasses', 'LinkedIn workshops', 'Interview preparation workshops', 'Personality development workshops', 'Confidence and communication workshops'] }
  ],

  // The tools visitors can use on the site itself.
  tools: [
    { open: 'resume', name: 'Resume builder', text: 'Three layouts, a live preview and a PDF.' },
    { open: 'letter', name: 'Cover letter builder', text: 'Answer five prompts and get a one-page letter.' },
    { open: 'interview', name: 'Interview practice', text: '16 general questions with a timer and answer check.' },
    { open: 'softskills', name: 'Soft skills lessons', text: 'Six short lessons, each with a situation to handle.' },
    { open: 'tracker', name: 'Job tracker', text: 'Every application, its status and your next step.' }
  ]
};
