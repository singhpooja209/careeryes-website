// The questions, lessons and guides. Edit the words here.
// House style: British spelling, curly quotes, "practise" for the verb and "practice" for the noun.
const QUESTIONS = [
  { t: 'About you', q: 'Tell me about yourself.', tip: 'Move from present to past to future: what you do now, one experience that prepared you for this job, and why it is the right next step. Aim for about a minute.', star: 0 },
  { t: 'About you', q: 'What are your strengths?', tip: 'Choose two that the job needs. Prove each one with a short example instead of listing adjectives.', star: 0 },
  { t: 'About you', q: 'What is your biggest weakness?', tip: 'Name a real weakness that is not central to the job. Then say what you are doing about it and what has improved.', star: 0 },
  { t: 'About you', q: 'What are you most proud of?', tip: 'Pick something recent. Explain what was hard about it, what you did yourself and what the result was.', star: 1 },
  { t: 'Motivation', q: 'Why do you want to work here?', tip: 'Connect one specific thing about the company to one specific thing you want to do. Avoid praise that would fit any company.', star: 0 },
  { t: 'Motivation', q: 'Why should we hire you?', tip: 'Take the two main needs in the job description and match each one with evidence from your experience or studies.', star: 0 },
  { t: 'Motivation', q: 'Where do you see yourself in five years?', tip: 'Describe the skills and responsibilities you want to grow into, and show that this job is a sensible step towards them.', star: 0 },
  { t: 'Motivation', q: 'Why are you leaving your current job?', tip: 'Talk about what you are moving towards. Never criticise a manager or a company. If this is your first job, explain why you are ready to start now.', star: 0 },
  { t: 'Situations', q: 'Tell me about a problem you solved.', tip: 'Follow this order: situation, task, action, result. Spend most of your time on the action you took, and end with what changed.', star: 1 },
  { t: 'Situations', q: 'Describe a time when you worked in a team.', tip: 'Make your own part clear. Say “I” for what you did and “we” for the shared result.', star: 1 },
  { t: 'Situations', q: 'Tell me about a time when you failed.', tip: 'Choose a genuine failure that you recovered from. Own it quickly, then spend longer on what you changed afterwards.', star: 1 },
  { t: 'Situations', q: 'How did you handle a disagreement at work or college?', tip: 'Show that you listened first. Explain the other person’s view fairly, then describe how you reached a decision together.', star: 1 },
  { t: 'Situations', q: 'Tell me about a time when you worked under pressure.', tip: 'Explain how you decided what came first, whom you kept informed and whether you met the deadline.', star: 1 },
  { t: 'Practical', q: 'What salary do you expect?', tip: 'Research the usual range beforehand, and give a range you would accept. It is fine to ask what the budget is.', star: 0 },
  { t: 'Practical', q: 'Can you explain this gap in your resume?', tip: 'Give the reason in one honest sentence and mention anything useful you did in another. Then return to why you are ready now.', star: 0 },
  { t: 'Practical', q: 'Do you have any questions for us?', tip: 'Always have two ready. Ask what the first three months look like, or how success is measured in the role.', star: 0 }
];

// say: pairs of [what people often say, a better way to say it].
const LESSONS = [
  { id: 'communication', name: 'Communication', line: 'Say it so that people act on it',
    points: ['Lead with the point. Say what you need first, then give the background.', 'Use short sentences and everyday words.', 'Check that you were understood. Ask the other person what they will do next.'],
    say: [['I was just wondering if maybe you could look at this.', 'Could you please review this by Friday?'], ['As I already told you…', 'To recap, the meeting is at 3 pm.']],
    task: 'Rewrite the last long message you sent in three sentences: the request, the reason and the date.',
    q: 'Your manager asks how the report is going. You are one day behind. What do you say?',
    a: [['“It is going fine. I am nearly there.”', 'This hides the delay. Your manager will find out later, with less time to help.'], ['“It will be ready on Thursday, a day late, because the sales figures arrived late. Is that all right?”', 'The new date comes first, then the reason, then a question your manager can answer.', 1], ['“The sales figures came late and then the format was wrong, so it has been difficult.”', 'This gives the background but not the answer. When will the report be ready?']] },
  { id: 'confidence', name: 'Confidence', line: 'Speak up before you feel ready',
    points: ['Prepare your first sentence. Starting is the hardest part.', 'Slow down and pause. A pause feels longer to you than it does to your listeners.', 'Leave out “just” and “sorry” when there is nothing to apologise for.'],
    say: [['Sorry, this may be a silly question.', 'I have a question about the second point.'], ['I am not an expert, but…', 'In my experience, this works well.']],
    task: 'Say one thing in the first ten minutes of your next class or meeting, even if it is a question.',
    q: 'In an interview, you are asked about something you do not know. What is the best response?',
    a: [['Guess, and sound certain.', 'A follow-up question will usually expose a guess, and it will cost you their trust.'], ['Apologise and wait for the next question.', 'This is honest, but it ends the conversation. Show how you think instead.'], ['Say that you have not done it yet, then explain how you would find out.', 'This is honest and useful. The interviewer learns how you handle something new.', 1]] },
  { id: 'teamwork', name: 'Teamwork', line: 'Be easy to work with',
    points: ['Agree on who will do what and by when, and write it down.', 'Mention a delay as soon as you see it coming.', 'Give credit by name.'],
    say: [['That is not my job.', 'Priya handles that. Let me connect you.'], ['You did not send me the file.', 'I have not received the file yet. Could you please send it again?']],
    task: 'Thank one person today for something specific they did, and say why it helped.',
    q: 'A teammate keeps missing deadlines on a shared project. What do you do first?',
    a: [['Do their part yourself.', 'The work gets done this time, but the problem remains and you do twice the work.'], ['Talk to them privately and ask what is getting in the way.', 'You may find a simple cause, and you treat your teammate with respect.', 1], ['Tell the manager straight away.', 'That may be necessary later. Speak to the person first.']] },
  { id: 'time', name: 'Time management', line: 'Finish what matters first',
    points: ['Choose the one task that would make today a success, and do it early.', 'Estimate how long a task will take, then add some spare time.', 'Keep one list, not five.'],
    say: [['I will do it as soon as possible.', 'I will send it by 4 pm tomorrow.'], ['I am too busy.', 'I can start this on Wednesday. Would that work for you?']],
    task: 'Tonight, write down the three things that matter most tomorrow, and set a time for the first one.',
    q: 'Two people each want something from you by 5 pm, and you can finish only one. What do you do now?',
    a: [['Tell both of them now, and ask which task can wait.', 'Both people can plan, and the decision is based on what matters most to the work.', 1], ['Work on both as fast as you can.', 'You risk two unfinished tasks and two unhappy colleagues.'], ['Do the one for the more senior person.', 'A senior person’s task is not always the urgent one. Ask before you assume.']] },
  { id: 'problems', name: 'Problem solving', line: 'Break it down, then fix it',
    points: ['Write the problem in one sentence before you look for answers.', 'Keep asking “Why?” until you reach a cause you can change.', 'Try the smallest fix that would teach you something.'],
    say: [['This is not working.', 'The form does not open on a phone. It works on a laptop.'], ['What should I do?', 'I see two options, and I suggest the first. Do you agree?']],
    task: 'Take one thing that annoys you every week and ask “Why?” five times. Write down the last answer.',
    q: 'Customers complain that replies are slow. What is the best first step?',
    a: [['Ask everyone to reply faster.', 'This treats the symptom. You do not know the cause yet.'], ['Buy a new support tool.', 'It may help, but at this point it is an expensive guess.'], ['Look at a few slow replies and find out where each one was delayed.', 'Now you will know which step to fix.', 1]] },
  { id: 'etiquette', name: 'Workplace etiquette', line: 'Small habits that people notice',
    points: ['Arrive five minutes early, for online meetings too.', 'Give every email a clear subject and only one request.', 'Put your phone away when someone is talking to you.'],
    say: [['Please do the needful.', 'Please approve the attached form by Monday.'], ['Kindly revert back.', 'Please reply by Tuesday.']],
    task: 'Write an email subject line that would still make sense a month from now.',
    q: 'You are going to be late for an interview. What do you do?',
    a: [['Hurry, and explain when you arrive.', 'The interviewer is left waiting without knowing whether you are coming.'], ['Call before the start time, apologise once and say when you will arrive.', 'The interviewer can adjust the schedule, and you show how you handle problems.', 1], ['Email the next day to ask for a new date.', 'By then, you have missed the interview without a word.']] }
];

const CHECK = [
  { q: 'Is your resume ready to send today?', a: ['Yes, it is up to date', 'It needs some work', 'I do not have one yet'], go: 'resume' },
  { q: 'Could you answer “Tell me about yourself” right now?', a: ['Yes, confidently', 'I would ramble a little', 'I would freeze'], go: 'interview' },
  { q: 'How do you feel about speaking up in a group?', a: ['I am comfortable', 'It depends on who is there', 'I avoid it'], go: 'softskills' }
];

const SAMPLE = {
  name: 'Asha Rao', job: 'Customer Support Associate', email: 'asha@example.com', phone: '+91 00000 00000', city: 'Hyderabad',
  sum: 'Commerce graduate with two years of part-time customer service experience. Calm on difficult calls and careful with records.',
  exp: [
    { role: 'Customer Service Assistant', org: 'Lakeside Bookshop', when: '2024 to 2026', did: 'Answered about 40 customer questions a day by phone and email\nTrained 3 new assistants on the billing system\nReduced wrong deliveries by checking every order before packing' },
    { role: 'Event Volunteer', org: 'College Career Fair', when: '2023', did: 'Organised the welcome desk for 25 employers\nPrepared the visitor schedule' }],
  edu: [{ role: 'Bachelor of Commerce', org: 'Example College', when: '2021 to 2024', did: '' }],
  skills: 'Customer service, Email writing, Excel, Billing software, English, Telugu, Hindi'
};

const LETTER = {
  company: 'City Books', role: 'Customer Support Associate', to: '', match: 'I have two years of part-time customer service experience, and I stay calm and careful when a call is difficult.',
  proof: 'At a busy bookshop, I answered about 40 questions a day by phone and email. I also trained three new assistants on the billing system.',
  why: 'I have been a customer of City Books since college, and I like the way your team recommends books instead of simply selling them. I would like to give your phone and email customers the same careful help.'
};
// Example jobs for the tracker. "in" is the number of days from today.
const JOBS = [
  { co: 'City Books', role: 'Customer Support Associate', st: 'Interview', next: 'Practise three questions', in: 2 },
  { co: 'Northside Clinic', role: 'Front Desk Assistant', st: 'Applied', next: 'Send a follow-up email', in: 5 },
  { co: 'Bright Travel', role: 'Booking Agent', st: 'To apply', next: 'Tailor my resume', in: 1 }
];

const TRACKS = [
  { img: 'student', alt: 'A student writing in a notebook beside a stack of books', name: 'Students and first jobs', text: 'You may not have work experience yet, but your projects, volunteering and coursework can show what you can do.', list: ['Turn projects into resume points', 'Prepare for common interview questions', 'Become comfortable speaking up'], go: 'guide-no-experience', cta: 'Start without experience' },
  { img: 'change', alt: 'A person working at a laptop by a window', name: 'Changing jobs', text: 'You already have the experience. The next step is to choose the right parts of it for each job.', list: ['Match your resume to the job description', 'Write a letter for each company', 'Keep every application in one place'], go: 'tracker', cta: 'Track your applications' },
  { img: 'back', alt: 'Hands resting beside a laptop and a cup of coffee', name: 'Returning to work', text: 'After a break, what helps most is a short, honest explanation and a little practice in giving it.', list: ['Explain a gap in two sentences', 'Refresh your resume', 'Rehearse until it feels natural'], go: 'guide-career-gap', cta: 'Explain a career gap' }
];

// body: [heading, paragraph, list]. A paragraph that starts with a curly quote is shown as a quotation.
// In a list, a short label before a colon is shown in bold.
const GUIDES = [
  { id: 'no-experience', topic: 'Resume', mins: 3, name: 'Write a resume with no work experience', line: 'Projects, volunteering and coursework all count. Here is how to present them.', tool: ['resume', 'Open the resume builder'], body: [
    ['Put what you have done where jobs usually go', 'Call the section “Experience” and list your college projects, volunteering, internships, event work or help in a family business. Employers want proof that you finish what you start, and all of these provide it.'],
    ['Write each point in the same way', 'Start with a verb, say what you did, then say what the result was.', ['Weak: Was part of the college fest team', 'Better: Organised the welcome desk for a two-day fest and scheduled 12 volunteers']],
    ['Lead with education while it is your strongest section', 'Include your course, college and dates. Add your marks only if they help you, and mention one or two subjects that match the job.'],
    ['Keep it to one page', 'With less than five years of experience, one page is enough. Leave out hobbies unless they show a skill the job needs.']] },
  { id: 'match-advert', topic: 'Resume', mins: 3, name: 'Match your resume to a job description', line: 'Ten minutes of editing for each application is better than sending the same page everywhere.', tool: ['resume', 'Compare with a job description'], body: [
    ['Mark up the job description first', 'Underline each skill or task it mentions. Anything that is mentioned twice, or listed first, is likely to matter most to the employer.'],
    ['Use their words when they are true for you', 'If the job description says “customer support” and you wrote “client service”, change it. Both people and software look for the words the employer used.'],
    ['Move the best match to the top', 'For each job, put your most relevant point first. Many readers skim only the beginning.'],
    ['Never add a skill you do not have', 'It will come up in the interview. If you are still learning a skill, say so: “Excel (currently learning pivot tables)”.']] },
  { id: 'star', topic: 'Interview', mins: 4, name: 'Answer with a story: the STAR method', line: 'A simple structure for any question that begins with “Tell me about a time when…”', tool: ['interview', 'Practise a question'], body: [
    ['The four parts', 'Keep the first two parts short. Spend most of your time on what you did.', ['Situation: where you were and what was happening', 'Task: what you had to do', 'Action: the steps you took yourself', 'Result: what changed, with a number if you have one']],
    ['An example', '“Our stall at the college fair ran out of forms on the first morning (situation). I had to keep the queue moving (task). I made an online form on my phone, printed the link in large type and asked a friend to guide people to it (action). We signed up everyone who came, and we had no paper forms to type up later (result).”'],
    ['Prepare five stories, not fifty answers', 'Choose a problem you solved, a team effort, a mistake, a tight deadline and something you are proud of. These five will help you with most questions.']] },
  { id: 'week-before', topic: 'Interview', mins: 2, name: 'The week before an interview', line: 'A checklist that takes you from seven days before to the moment you walk in.', tool: ['interview', 'Practise a question'], body: [
    ['Five to seven days before', '', ['Read the company’s website and recent news', 'Read the job description again and note the three main needs', 'Choose one story for each need']],
    ['Two to four days before', '', ['Answer five common questions aloud, against a timer', 'Prepare two questions to ask the interviewer', 'Check the route, or test the video link and sound']],
    ['The day before', '', ['Lay out your clothes and documents', 'Print your resume, or save it on your phone', 'Stop preparing early and sleep well']],
    ['On the day', '', ['Arrive ten minutes early', 'Put your phone on silent', 'Greet everyone you meet']]] },
  { id: 'follow-up', topic: 'Interview', mins: 2, name: 'Follow up after an interview', line: 'What to send, when to send it and what to do if nobody replies.', tool: ['tracker', 'Add a reminder to the tracker'], body: [
    ['Send a short thank-you message within a day', 'Three or four sentences are enough. Mention one thing you talked about, so that your message does not read like a template.'],
    ['A message you can adapt', '“Thank you for your time today. I enjoyed hearing how the team handles busy weekends, and it made me even more interested in the role. If you need anything else from me, please let me know. I look forward to hearing from you.”'],
    ['If you hear nothing', 'Wait until the date they gave you. If they did not give one, write once after about a week. If a second message also gets no reply, put your energy into other applications.']] },
  { id: 'career-gap', topic: 'Interview', mins: 2, name: 'Explain a career gap', line: 'Two calm sentences are enough. Then talk about the job.', tool: ['interview', 'Rehearse your answer'], body: [
    ['Say it plainly', 'Give the reason in one sentence, without apologising. You do not have to share private details. “I took two years off for family reasons” is a complete answer.'],
    ['Say why you are ready now', 'Add one sentence about what you did to stay prepared, or why this is the right time.'],
    ['An example', '“I took two years off for family reasons. That is settled now, and I have been refreshing my Excel skills since March.”'],
    ['Return to the job', 'Finish with something about the role, so that the next question is about your work and not about your break.'],
    ['Show it on your resume', 'List the period in the same style as a job, with one line of explanation. An unexplained gap raises more questions than a short, clear entry.']] },
  { id: 'first-90-days', topic: 'Soft skills', mins: 3, name: 'Make a good start in a new job', line: 'Small habits in the first few weeks that make people glad they hired you.', tool: ['softskills', 'See the lessons'], body: [
    ['Weeks one and two: listen', 'Learn people’s names, take notes and ask how your manager likes to be updated. Ask questions early, while everyone expects them.'],
    ['Weeks three to six: finish small things', 'Choose tasks that you can complete and hand over properly. When you are reliable with small tasks, people trust you with bigger ones.'],
    ['After that: ask for feedback', 'Ask one specific question, such as “What should I do differently in the next report?” It is easier to answer than “How am I doing?”']] },
  { id: 'speak-up', topic: 'Soft skills', mins: 2, name: 'Speak up in meetings when you are quiet', line: 'You do not have to be loud. You only need to be early and specific.', tool: ['softskills', 'Try the confidence lesson'], body: [
    ['Speak in the first ten minutes', 'The longer you wait, the harder it gets. Asking a question counts.'],
    ['Prepare one sentence', 'Read the agenda and write down one point or question before the meeting. When you speak, begin with that sentence.'],
    ['Build on what someone else said', 'Try “I agree with Meera, and I would add one thing.” It is an easy way to join in, and it gives a colleague credit.'],
    ['If someone talks over you', 'Pause, then say, “I would like to finish that point.” Say it once, calmly, and carry on.']] }
];

const FAQS = [
  ['How much does it cost?', 'CV writing starts from ₹599 and LinkedIn profile optimisation from ₹1,999. Interview preparation and coaching start from ₹500 an hour, and group training from ₹2,000 an hour. These are starting prices. Send us a booking request, and we will confirm the price for what you need.'],
  ['Do you train companies and colleges?', 'Yes. We offer corporate training, college and institutional training, and online workshops and webinars. Tell us about your group and the topic on the booking page.'],
  ['Do I need an account to use the tools?', 'No. You can use the resume builder, cover letter builder, interview practice, lessons and job tracker straight away.'],
  ['Where is my information kept?', 'What you type is saved only in this browser, on this device, so you will not see it on another device. Booking requests are the exception: when you send one, we receive the details in it so that we can contact you. If you share this computer, delete your saved work on the About page when you finish.'],
  ['Does the answer check use AI?', 'No. It counts your words and looks for things such as numbers, results and filler words. Treat it as a quick guide, not a verdict.'],
  ['Will my resume pass every hiring system?', 'Nobody can promise that. However, your PDF has selectable text and plain headings, which are easier for software to read.'],
  ['Which resume layout should I choose?', 'Classic suits formal fields such as banking and government. Modern works for most jobs. Compact helps when you have a lot to fit on one page.'],
  ['What is the difference between the tools and a coach?', 'The tools let you prepare on your own, at any time. A coach listens to your answers, reads your CV and tells you what to change.']
];
