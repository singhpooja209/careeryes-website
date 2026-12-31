// The questions, lessons and quiz. Edit the words here.
const QUESTIONS = [
  { t: 'About you', q: 'Tell me about yourself.', tip: 'Go present, past, future: what you do now, one thing that prepared you, and why this job is next. Aim for about a minute.', star: 0 },
  { t: 'About you', q: 'What are your strengths?', tip: 'Choose two that the job needs. Prove each with one short example instead of listing adjectives.', star: 0 },
  { t: 'About you', q: 'What is your biggest weakness?', tip: 'Name a real one that is not central to the job, then say what you are doing about it and what has improved.', star: 0 },
  { t: 'About you', q: 'What are you most proud of?', tip: 'Pick something recent. Explain what was hard about it, what you did yourself and what came of it.', star: 1 },
  { t: 'Motivation', q: 'Why do you want to work here?', tip: 'Connect one specific thing about the company to one specific thing you want to do. Avoid praise that fits any company.', star: 0 },
  { t: 'Motivation', q: 'Why should we hire you?', tip: 'Take the two main needs in the job advert and match each with evidence from your experience or studies.', star: 0 },
  { t: 'Motivation', q: 'Where do you see yourself in five years?', tip: 'Describe skills and responsibility you want to grow into, and show that this job is a sensible step there.', star: 0 },
  { t: 'Motivation', q: 'Why are you leaving your current job?', tip: 'Talk about what you are moving towards. Never criticise a manager or company. New to work? Say why now is the time to start.', star: 0 },
  { t: 'Situations', q: 'Tell me about a problem you solved.', tip: 'Situation, task, action, result. Spend most of your time on the action you took, and end with what changed.', star: 1 },
  { t: 'Situations', q: 'Describe a time you worked in a team.', tip: 'Make your own part clear: say "I" for what you did and "we" for the shared result.', star: 1 },
  { t: 'Situations', q: 'Tell me about a time you failed.', tip: 'Choose a genuine but recoverable failure. Own it quickly, then spend longer on what you changed afterwards.', star: 1 },
  { t: 'Situations', q: 'How did you handle a disagreement at work or college?', tip: 'Show that you listened first. Explain the other view fairly, then how you both reached a decision.', star: 1 },
  { t: 'Situations', q: 'Tell me about a time you worked under pressure.', tip: 'Explain how you decided what came first, who you told, and whether you met the deadline.', star: 1 },
  { t: 'Practical', q: 'What salary do you expect?', tip: 'Research the usual range beforehand and give a range you would accept. It is fine to ask what the budget is.', star: 0 },
  { t: 'Practical', q: 'Can you explain this gap in your resume?', tip: 'One honest sentence on the reason, one on anything useful you did, then return to why you are ready now.', star: 0 },
  { t: 'Practical', q: 'Do you have any questions for us?', tip: 'Always have two. Ask what the first three months look like, or how success is measured in the job.', star: 0 }
];

const LESSONS = [
  { id: 'communication', name: 'Communication', line: 'Say it so people act on it',
    points: ['Lead with the point. Say what you need first, then the background.', 'Use short sentences and ordinary words.', 'Check it landed: ask the other person what they will do next.'],
    task: 'Rewrite the last long message you sent in three sentences: the request, the reason and the date.',
    q: 'Your manager asks how the report is going. You are one day behind. What do you say?',
    a: [['"It is going fine, nearly there."', 'This hides the delay. Your manager will find out later, with less time to help.'], ['"It will be ready on Thursday, a day late. The sales figures came in late. Is that all right?"', 'The new date comes first, then the reason, then a question they can answer.', 1], ['"The sales figures came late and then the format was wrong, so it has been difficult."', 'This gives the background but not the answer: when will it be ready?']] },
  { id: 'confidence', name: 'Confidence', line: 'Speak up before you feel ready',
    points: ['Prepare your first sentence. Starting is the hardest part.', 'Slow down and pause. A pause sounds longer to you than to them.', 'Drop "just", "sorry" and "I might be wrong" when you are not sorry or wrong.'],
    task: 'Say one thing in the first ten minutes of your next class or meeting, even if it is a question.',
    q: 'In an interview you are asked something you do not know. What is best?',
    a: [['Guess, and sound certain.', 'A follow-up question will usually expose a guess, and it costs you trust.'], ['Apologise and wait for the next question.', 'Honest, but it ends the conversation. Show how you think instead.'], ['Say you have not done that yet, then explain how you would find out.', 'Honest and useful: they learn how you handle something new.', 1]] },
  { id: 'teamwork', name: 'Teamwork', line: 'Be easy to work with',
    points: ['Say who does what by when, and write it down.', 'Raise a delay as soon as you see it.', 'Give credit by name.'],
    task: 'Thank one person today for something specific they did, and say why it helped.',
    q: 'A teammate keeps missing their part of a shared project. What do you do first?',
    a: [['Do their part yourself.', 'The work gets done once, but the problem stays and you carry double.'], ['Talk to them privately and ask what is getting in the way.', 'You may find a simple cause, and they keep their dignity.', 1], ['Tell the manager straight away.', 'That may be needed later. Start with the person.']] },
  { id: 'time', name: 'Time management', line: 'Finish what matters first',
    points: ['Choose the one task that would make today a success. Do it early.', 'Guess how long a task takes, then add some spare time.', 'Keep one list, not five.'],
    task: 'Tonight, write down the three things that matter tomorrow and put a time next to the first.',
    q: 'Two people each want something from you by 5 pm, and you can finish only one. What now?',
    a: [['Tell both now, and ask which one can wait.', 'Both can plan, and the choice is made on what matters to the work.', 1], ['Work as fast as you can on both.', 'You risk two unfinished tasks and two surprised people.'], ['Do the one from the more senior person.', 'Seniority is not urgency. Ask before you assume.']] },
  { id: 'problems', name: 'Problem solving', line: 'Break it down, then fix it',
    points: ['Write the problem in one sentence before you look for answers.', 'Ask "why?" until you reach a cause you can change.', 'Try the smallest fix that would teach you something.'],
    task: 'Take one thing that annoys you every week and ask "why?" five times. Write down the last answer.',
    q: 'Customers complain that replies are slow. What is the best first step?',
    a: [['Ask everyone to reply faster.', 'That treats the symptom. You do not know the cause yet.'], ['Buy a new support tool.', 'It may help, but it is a costly guess at this point.'], ['Look at a few slow replies and find where each one waited.', 'Now you know which step to fix.', 1]] },
  { id: 'etiquette', name: 'Workplace etiquette', line: 'Small habits people notice',
    points: ['Arrive five minutes early, online too.', 'Give emails a clear subject and one request each.', 'Put your phone away when someone is talking to you.'],
    task: 'Write an email subject that would make sense on its own a month from now.',
    q: 'You are going to be late for an interview. What do you do?',
    a: [['Hurry, and explain when you arrive.', 'They are left waiting without knowing whether you are coming.'], ['Call before the start time, apologise once and give a new arrival time.', 'They can rearrange, and you show how you handle problems.', 1], ['Email the next day to ask for a new date.', 'By then you have missed it without a word.']] }
];

const CHECK = [
  { q: 'Is your resume ready to send today?', a: ['Yes, it is up to date', 'It needs work', 'I do not have one'], go: 'resume' },
  { q: 'Could you answer "Tell me about yourself" right now?', a: ['Yes, confidently', 'I would ramble a bit', 'I would freeze'], go: 'interview' },
  { q: 'How do you feel about speaking up in a group?', a: ['Comfortable', 'It depends who is there', 'I avoid it'], go: 'softskills' }
];

const SAMPLE = {
  name: 'Asha Rao', job: 'Customer support associate', email: 'asha@example.com', phone: '555 0142', city: 'Hyderabad',
  sum: 'Commerce graduate with two years of part-time customer service. Calm with difficult calls and careful with records.',
  exp: [
    { role: 'Customer service assistant', org: 'City Books', when: '2024 to 2026', did: 'Answered about 40 customer questions a day by phone and email\nTrained 3 new assistants on the billing system\nReduced wrong deliveries by checking orders before packing' },
    { role: 'Event volunteer', org: 'College Career Fair', when: '2023', did: 'Organised the welcome desk for 25 employers\nCreated the visitor schedule' }],
  edu: [{ role: 'Bachelor of Commerce', org: 'Example College', when: '2021 to 2024', did: '' }],
  skills: 'Customer service, Email writing, Excel, Billing software, English, Telugu, Hindi'
};

const LETTER = {
  company: 'City Books', role: 'Customer support associate', to: '', match: 'I have two years of part-time customer service behind me, and I stay calm and careful when a call is difficult.',
  proof: 'At a busy bookshop I answered about 40 questions a day by phone and email, and trained 3 new assistants on the billing system.',
  why: 'I have been a customer of yours since college, and I like that your team recommends books rather than just selling them. I want to give your phone and email customers the same careful help.'
};
// Example jobs for the tracker. "in" is the number of days from today.
const JOBS = [
  { co: 'City Books', role: 'Customer support associate', st: 'Interview', next: 'Practise three questions', in: 2 },
  { co: 'Northside Clinic', role: 'Front desk assistant', st: 'Applied', next: 'Send a follow-up email', in: 5 },
  { co: 'Bright Travel', role: 'Booking agent', st: 'To apply', next: 'Match resume to the advert', in: 1 }
];

const TRACKS = [
  { img: 'student', alt: 'A student writing in a notebook beside a stack of books', name: 'Students and first jobs', text: 'You have little work history, so projects, volunteering and coursework do the talking.', list: ['Turn projects into resume points', 'Learn the questions every interviewer asks', 'Get comfortable speaking up'], go: 'guide-no-experience', cta: 'Start without experience' },
  { img: 'change', alt: 'A person working at a laptop by a window', name: 'Changing jobs', text: 'You have the experience. The work is choosing the right parts of it for each job.', list: ['Match your resume to the advert', 'Write a letter for each company', 'Keep every application in one place'], go: 'tracker', cta: 'Track your applications' },
  { img: 'back', alt: 'Hands resting beside a laptop and a coffee', name: 'Returning to work', text: 'After a break, you need a short, honest explanation and some practice saying it.', list: ['Explain a gap in two sentences', 'Refresh your resume', 'Rehearse until it feels normal'], go: 'guide-career-gap', cta: 'Explain a career gap' }
];

const GUIDES = [
  { id: 'no-experience', topic: 'Resume', mins: 3, name: 'Write a resume with no work experience', line: 'Projects, volunteering and coursework count. Here is how to present them.', tool: ['resume', 'Open the resume builder'], body: [
    ['Put what you have done where jobs usually go', 'Call the section "Experience" and list college projects, volunteering, internships, event work or helping in a family business. Employers want proof that you finish things, and all of these show it.'],
    ['Write each point the same way', 'Start with a verb, say what you did, then say what came of it.', ['Weak: Was part of the college fest team', 'Better: Organised the welcome desk for a two-day fest and scheduled 12 volunteers']],
    ['Lead with education while it is your strongest section', 'Include your course, college and dates. Add marks only if they help you, and one or two subjects that match the job.'],
    ['Keep it to one page', 'With under five years of experience, one page is enough. Cut hobbies unless they show a skill the job needs.']] },
  { id: 'match-advert', topic: 'Resume', mins: 3, name: 'Match your resume to a job advert', line: 'Ten minutes of editing per application beats sending the same page everywhere.', tool: ['resume', 'Compare with an advert'], body: [
    ['Mark up the advert first', 'Underline each skill or task it mentions. Anything named twice, or listed first, matters most to them.'],
    ['Use their words when they are true for you', 'If the advert says "customer support" and you wrote "client service", change it. People and software both look for the words in the advert.'],
    ['Move the best match to the top', 'Reorder your points so the most relevant one is first in each job. Many readers only skim the start.'],
    ['Never add a skill you do not have', 'It will come up in the interview. If you are learning it, say so: "Excel (currently learning pivot tables)".']] },
  { id: 'star', topic: 'Interview', mins: 4, name: 'Answer with a story: the STAR method', line: 'A simple order for any question that starts "Tell me about a time".', tool: ['interview', 'Practise a question'], body: [
    ['The four parts', 'Keep the first two short. Most of your time belongs to what you did.', ['Situation: where you were and what was going on', 'Task: what you had to do', 'Action: the steps you took yourself', 'Result: what changed, with a number if you have one']],
    ['An example', '"Our stall at the college fair ran out of forms on the first morning (situation). I had to keep the queue moving (task). I made an online form on my phone, printed the link in large type and asked a friend to guide people to it (action). We signed up everyone who came and had no paper to type up later (result)."'],
    ['Prepare five stories, not fifty answers', 'Pick a problem you solved, a team effort, a mistake, a tight deadline and something you are proud of. Those five cover most questions.']] },
  { id: 'week-before', topic: 'Interview', mins: 2, name: 'The week before an interview', line: 'A checklist from seven days out to the moment you walk in.', tool: ['interview', 'Practise a question'], body: [
    ['Five to seven days before', '', ['Read the company website and recent news', 'Read the advert again and note the three main needs', 'Choose one story for each need']],
    ['Two to four days before', '', ['Answer five common questions aloud, against a timer', 'Prepare two questions to ask them', 'Check the route, or test the video link and sound']],
    ['The day before', '', ['Lay out your clothes and documents', 'Print or save your resume', 'Stop preparing early and sleep']],
    ['On the day', '', ['Arrive ten minutes early', 'Put your phone on silent', 'Say good morning to everyone you meet']]] },
  { id: 'follow-up', topic: 'Interview', mins: 2, name: 'Follow up after an interview', line: 'What to send, when to send it and what to do if nobody replies.', tool: ['tracker', 'Add a reminder to the tracker'], body: [
    ['Send a short thank-you within a day', 'Three or four sentences is plenty. Mention one thing you talked about, so it does not read like a template.'],
    ['A message you can adapt', '"Thank you for your time today. I enjoyed hearing how the team handles busy weekends, and it made me more interested in the role. If you need anything else from me, please let me know. I look forward to hearing from you."'],
    ['If you hear nothing', 'Wait until the date they gave you. If they gave none, write once after about a week. After a second message with no reply, put your energy into other applications.']] },
  { id: 'career-gap', topic: 'Interview', mins: 2, name: 'Explain a career gap', line: 'Two calm sentences are enough, and then you talk about the job.', tool: ['interview', 'Rehearse your answer'], body: [
    ['Say it plainly', 'Give the reason in one sentence without apologising. You do not have to share private details: "I took two years out for family reasons" is complete.'],
    ['Say why now', 'Add one sentence about what you did to stay ready, or why this is the right time. "That is settled now, and I have been refreshing my Excel skills since March."'],
    ['Return to the job', 'Finish with something about the role, so the next question is about your work and not your break.'],
    ['On the resume', 'List the period in the same style as a job, with one line. An unexplained blank raises more questions than a short, clear entry.']] },
  { id: 'first-90-days', topic: 'Soft skills', mins: 3, name: 'Make a good start in a new job', line: 'Small habits in the first weeks that make people glad they hired you.', tool: ['softskills', 'See the lessons'], body: [
    ['Weeks one and two: listen', 'Learn names, write things down and ask how your manager likes to be updated. Ask questions early, while everyone expects them.'],
    ['Weeks three to six: finish small things', 'Choose tasks you can complete and hand over properly. Being reliable on small work earns you bigger work.'],
    ['After that: ask for feedback', 'Ask one specific question, such as "What should I do differently in the next report?" It is easier to answer than "How am I doing?"']] },
  { id: 'speak-up', topic: 'Soft skills', mins: 2, name: 'Speak up in meetings when you are quiet', line: 'You do not have to be loud. You have to be early and specific.', tool: ['softskills', 'Try the confidence lesson'], body: [
    ['Speak in the first ten minutes', 'The longer you wait, the harder it gets. A question counts.'],
    ['Prepare one sentence', 'Read the agenda and write down one point or question before you go in. Start with it word for word.'],
    ['Build on someone else', '"I agree with Meera, and I would add one thing" is an easy way in, and it gives a colleague credit.'],
    ['If someone talks over you', 'Pause, then say, "I would like to finish that point." Say it once, calmly, and carry on.']] }
];

const FAQS = [
  ['How much does it cost?', 'CV writing starts from ₹599 and LinkedIn profile optimization from ₹1,999. Interview preparation and coaching start from ₹500 an hour, and group training from ₹2,000 an hour. These are starting prices, so tell us what you need on the booking page and ask for your price.'],
  ['Do you train companies and colleges?', 'Yes. We run corporate training, college and institutional training, and online workshops and webinars. Tell us your group and the topic on the booking page.'],
  ['Do I need an account for the tools?', 'No. The resume builder, cover letter builder, interview practice, lessons and job tracker open straight away.'],
  ['Where is my information kept?', 'What you type is saved only in this browser, on this device. The exception is a booking request: when you send one, we receive the details in it so that we can reply. Another device will not show your saved work. On a shared computer, delete it on the About page when you finish.'],
  ['Does the answer check use AI?', 'No. It counts words and looks for things such as numbers, results and filler words. Treat it as a quick guide, not a verdict.'],
  ['Will my resume pass every hiring system?', 'Nobody can promise that. The PDF has real, selectable text and plain headings, which are easier for software to read.'],
  ['Which resume layout should I choose?', 'Classic suits formal fields such as banking or government. Modern works for most jobs. Compact helps when you have a lot to fit on one page.'],
  ['What is the difference between the tools and a coach?', 'The tools let you prepare on your own, at any time. A coach listens to your answers, reads your CV and tells you what to change.']
];
