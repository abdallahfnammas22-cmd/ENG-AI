const sections = [...document.querySelectorAll('.section')];
const navLinks = [...document.querySelectorAll('.nav-link')];
const toast = document.getElementById('toast');

const categories = {
  vocabulary: {
    title: 'المفردات',
    description: 'أسئلة تساعد الطالب على فهم الكلمة، معناها، استعمالها، والتمييز بينها وبين كلمات قريبة.',
    questions: Array.from({ length: 20 }, (_, i) => ({
      q: [
        'What does "improve" mean?',
        'Use "practice" in a sentence.',
        'What is the opposite of "easy"?',
        'Choose a synonym for "big".',
        'What does "confident" mean in Arabic?',
        'Write a sentence with "answer".',
        'What is the difference between "say" and "tell"?',
        'Give me 3 school words in English.',
        'Use "listen" in a classroom sentence.',
        'What does "homework" mean?',
        'Choose the correct word: book / books.',
        'What is a verb?',
        'What is a noun?',
        'What does "daily" mean?',
        'Give me 2 words about family.',
        'Use "teacher" in a sentence.',
        'What is the opposite of "happy"?',
        'What does "question" mean?',
        'Write a short definition for "student".',
        'Give me 3 verbs for school actions.'
      ][i],
      a: [
        'It means يجعل الشيء أفضل أو يطوره. Example: I want to improve my English.',
        'Example: I practice English every day after school.',
        'The opposite of easy is difficult.',
        'A simple synonym for big is large.',
        'Confident تعني واثق أو مطمئن.',
        'Example: Please answer the question clearly.',
        'Say often focuses on words. Tell usually needs a person after it, مثل: tell me.',
        'Book, pencil, classroom.',
        'Example: Listen carefully to your teacher.',
        'Homework تعني الواجب المنزلي.',
        'book للمفرد و books للجمع.',
        'A verb is an action word مثل: go, read, write.',
        'A noun is a naming word مثل: school, boy, teacher.',
        'Daily تعني يومي أو بشكل يومي.',
        'Mother, brother.',
        'Example: My teacher explains the lesson well.',
        'The opposite of happy is sad.',
        'Question تعني سؤال.',
        'A student is a person who learns at school.',
        'Read, write, speak.'
      ][i]
    }))
  },
  grammar: {
    title: 'القواعد',
    description: 'أسئلة سريعة تشرح الفكرة ثم تعطي مثالًا مناسبًا للمستوى.',
    questions: Array.from({ length: 20 }, (_, i) => ({
      q: [
        'What is Present Simple?',
        'When do we use Present Continuous?',
        'Correct: He go to school.',
        'Correct: I am play football.',
        'Make a question with do.',
        'What is the past of go?',
        'What is the difference between is and are?',
        'Use because in a sentence.',
        'What is a subject in grammar?',
        'What is an object in grammar?',
        'Make a negative sentence with do not.',
        'Give an example of can.',
        'What is the plural of child?',
        'Use there is in a sentence.',
        'Use there are in a sentence.',
        'Correct: She have a book.',
        'Correct: They is happy.',
        'When do we use was?',
        'Give a sentence with will.',
        'What is the difference between a and an?'
      ][i],
      a: [
        'Present Simple is used for habits and facts. Example: I study every day.',
        'Present Continuous is used for actions happening now. Example: I am studying now.',
        'Correct: He goes to school.',
        'Correct: I play football. أو I am playing football now حسب المعنى.',
        'Example: Do you like English?',
        'The past of go is went.',
        'is للمفرد، are للجمع أو مع you.',
        'Example: I study English because I like it.',
        'The subject is the doer of the action, مثل: Ali in "Ali reads".',
        'The object receives the action, مثل: the book in "I read the book".',
        'Example: I do not like noise.',
        'Example: I can speak English.',
        'The plural of child is children.',
        'Example: There is a book on the desk.',
        'Example: There are three students in the class.',
        'Correct: She has a book.',
        'Correct: They are happy.',
        'We use was with I / he / she / it in the past.',
        'Example: I will revise tonight.',
        'We use a before most consonant sounds, and an before vowel sounds.'
      ][i]
    }))
  },
  speaking: {
    title: 'المحادثة',
    description: 'أسئلة تدريبية تجعل الطالب يجيب شفهيًا ويطوّر ثقته بنفسه.',
    questions: Array.from({ length: 20 }, (_, i) => ({
      q: [
        'How do you introduce yourself?',
        'Talk about your school day.',
        'What is your favorite subject?',
        'What do you do after school?',
        'Describe your best friend.',
        'What are your hobbies?',
        'Talk about your family in 3 sentences.',
        'How do you ask for help in English?',
        'How do you answer “How are you?”',
        'What do you say when you do not understand?',
        'Describe your classroom.',
        'Talk about a weekend activity.',
        'How do you ask a question politely?',
        'Say 3 sentences about your goals.',
        'What do you want to improve in English?',
        'How do you start a conversation?',
        'What do you say when you agree?',
        'What do you say when you disagree politely?',
        'Describe your favorite food.',
        'Talk about a useful app for learning.'
      ][i],
      a: [
        'Example: My name is Ahmad. I am a student. I live in Jordan.',
        'Example: I go to school in the morning. I study English and science. I return home in the afternoon.',
        'You can say: My favorite subject is English because it is useful and interesting.',
        'Example: After school, I rest, do my homework, and practice English.',
        'Describe appearance and personality simply: He is kind and helpful.',
        'Example: I like reading, football, and watching educational videos.',
        'Example: I live with my parents and my brother. We eat together. My family supports me.',
        'Example: Can you help me, please?',
        'Example: I am fine, thank you. And you?',
        'Example: Sorry, I do not understand. Can you repeat, please?',
        'Example: My classroom is clean and bright. It has many desks.',
        'Example: On weekends, I visit my family or study for tests.',
        'Example: Could you explain this, please?',
        'Example: I want to improve my English, get better grades, and speak confidently.',
        'Say: I want to improve speaking because I need more confidence.',
        'Start with greeting + question. Example: Hello, how are you today?',
        'Example: I agree. / Yes, that is true.',
        'Example: I see your point, but I think differently.',
        'Example: My favorite food is mansaf because it is delicious.',
        'Example: A dictionary app is useful because it gives meanings and pronunciation.'
      ][i]
    }))
  },
  writing: {
    title: 'الكتابة',
    description: 'أسئلة وأنماط إجابة تساعد الطالب على كتابة جمل وفقرات قصيرة بشكل منظم.',
    questions: Array.from({ length: 20 }, (_, i) => ({
      q: [
        'How do you write a simple paragraph?',
        'Write about your school.',
        'Write 3 sentences about your family.',
        'How do you start an email?',
        'How do you end an email politely?',
        'Write about your favorite hobby.',
        'Write a daily routine.',
        'How can AI help your writing?',
        'How do you organize ideas before writing?',
        'Write 4 sentences about your future job.',
        'What is a topic sentence?',
        'How do you connect sentences?',
        'Write a sentence with first, then, finally.',
        'How do you check your writing?',
        'Write about your weekend.',
        'Write a short self-introduction.',
        'What should you avoid in writing?',
        'How do you improve spelling?',
        'Write 3 advice sentences for learning English.',
        'What is the benefit of rewriting a paragraph?'
      ][i],
      a: [
        'Start with one main idea, add supporting details, and finish clearly.',
        'Example: My school is big and clean. I like my teachers. I learn many useful things there.',
        'Example: I have a small family. My father works hard. My mother helps me study.',
        'A simple start: Dear Teacher, / Hello Sir or Madam, depending on formality.',
        'A polite ending: Best regards, / Thank you.',
        'Example: My favorite hobby is reading because it helps me learn new ideas.',
        'Example: I wake up at 6. I go to school. I do my homework in the evening.',
        'AI can suggest better words, correct mistakes, and improve sentence order.',
        'Write key words first, then put them in a logical order.',
        'Example: I want to be an engineer. I like solving problems. I will work hard to reach my goal.',
        'A topic sentence is the main sentence that tells the reader what the paragraph is about.',
        'Use words like and, but, because, then, after that.',
        'Example: First, I open the book. Then, I read the text. Finally, I answer the questions.',
        'Check spelling, grammar, punctuation, and if your meaning is clear.',
        'Example: Last weekend, I visited my grandmother and finished my homework.',
        'Example: My name is Sara. I am in grade ten. I love learning English.',
        'Avoid very long confusing sentences and copying without understanding.',
        'Read often, use a dictionary, and rewrite difficult words.',
        'Example: Practice every day. Read short texts. Do not fear mistakes.',
        'Rewriting helps you make your paragraph clearer and more correct.'
      ][i]
    }))
  }
};

const worksheets = [
  ['Vocabulary Match', 'وصل الكلمة بمعناها ثم استخدم 5 كلمات في جمل.', ['مفردات', 'صفي']],
  ['Daily Routine Builder', 'رتّب جمل اليوم الدراسي ثم اكتب روتينك الخاص.', ['كتابة', 'مبتدئ']],
  ['Present Simple Practice', 'أكمل 15 فراغًا باستخدام الفعل المناسب في الحاضر البسيط.', ['قواعد', 'تدريب']],
  ['Speaking Cards', 'بطاقات أسئلة شفوية قصيرة للمحادثة الثنائية داخل الصف.', ['محادثة', 'تفاعلي']],
  ['Reading and Comprehension', 'اقرأ النص ثم أجب عن 8 أسئلة فهم.', ['قراءة', 'فهم']],
  ['Correct My Sentence', 'صحّح 12 جملة تحتوي على أخطاء شائعة.', ['قواعد', 'تصحيح']],
  ['Email Writing Task', 'اكتب رسالة قصيرة إلى معلمك حول واجبك المنزلي.', ['كتابة', 'عملي']],
  ['School Objects Worksheet', 'تعرف على أدوات الصف واكتب أسماءها ووظائفها.', ['مفردات', 'صور']],
  ['Conversation Ladder', 'ابدأ بالسؤال الأول ثم أكمل حوارًا متدرجًا.', ['محادثة', 'ثقة']],
  ['AI Reflection Sheet', 'ماذا طلبت من أداة الذكاء الاصطناعي؟ ماذا تعلّمت؟ ماذا ستطوّر؟', ['تفكير', 'تقييم ذاتي']]
];

const assistantSuggestions = [
  'Explain present simple in Arabic.',
  'Give me 5 speaking questions about school.',
  'Correct: She go to school every day.',
  'Help me write a short paragraph about my family.'
];

function init() {
  setTimeout(() => document.getElementById('loader')?.classList.add('hide'), 1700);
  setupNavigation();
  setupHeroButtons();
  setupStats();
  renderSuggestions();
  renderCategories();
  renderWorksheets();
  setupAssistant();
  setupSearch();
  document.getElementById('sendMessageBtn')?.addEventListener('click', () => showToast('تم إرسال الرسالة بنجاح.'));
}

function setupNavigation() {
  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      showSection(link.dataset.section);
    });
  });
  document.getElementById('menuToggle')?.addEventListener('click', () => {
    document.getElementById('sidebar')?.classList.toggle('open');
  });
}

function showSection(id) {
  sections.forEach(sec => sec.classList.toggle('active', sec.id === id));
  navLinks.forEach(link => link.classList.toggle('active', link.dataset.section === id));
  document.getElementById('sidebar')?.classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setupHeroButtons() {
  document.querySelectorAll('[data-go]').forEach(btn => btn.addEventListener('click', () => showSection(btn.dataset.go)));
}

function setupStats() {
  document.querySelectorAll('[data-target]').forEach(el => {
    const target = Number(el.dataset.target);
    let count = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const timer = setInterval(() => {
      count += step;
      if (count >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = count;
      }
    }, 35);
  });
}

function renderSuggestions() {
  const wrap = document.getElementById('assistantSuggestions');
  wrap.innerHTML = '';
  assistantSuggestions.forEach(text => {
    const btn = document.createElement('button');
    btn.className = 'suggestion-chip';
    btn.textContent = text;
    btn.addEventListener('click', () => {
      document.getElementById('assistantInput').value = text;
      askAssistant();
    });
    wrap.appendChild(btn);
  });
  document.querySelectorAll('.tag-btn').forEach(btn => btn.addEventListener('click', () => {
    document.getElementById('assistantInput').value = btn.textContent;
    askAssistant();
  }));
}

function addMessage(type, text) {
  const chat = document.getElementById('assistantChat');
  const msg = document.createElement('div');
  msg.className = `message ${type}`;
  msg.innerHTML = `
    <div class="avatar"><i class="fas ${type === 'bot' ? 'fa-robot' : 'fa-user'}"></i></div>
    <div class="bubble">${text}</div>
  `;
  chat.appendChild(msg);
  chat.scrollTop = chat.scrollHeight;
}

function generateAssistantReply(mode, input) {
  const lower = input.toLowerCase();
  if (!input.trim()) return 'اكتب سؤالك أولًا، ثم سأساعدك بخطوة واضحة ومناسبة.';

  if (mode === 'explain') {
    if (lower.includes('present simple')) return 'الحاضر البسيط يُستخدم للعادات والحقائق. مثال: <b>I study English every day.</b><br><br>متابعة مقترحة: اكتب 3 جمل عن روتينك اليومي.';
    if (lower.includes('past')) return 'الماضي البسيط يُستخدم لشيء حدث وانتهى في الماضي. مثال: <b>I visited my friend yesterday.</b><br><br>متابعة مقترحة: اكتب جملتين عن عطلة سابقة.';
    return 'الفكرة الأساسية: ابدأ بتحديد <b>متى</b> يحدث الفعل، ثم اختر الزمن المناسب. بعد ذلك، انظر إلى شكل الفعل والفاعل. هل تريد مثالًا أبسط على نفس النقطة؟';
  }

  if (mode === 'practice') {
    return 'تدريب سريع:<br>1) Complete: She ____ to school every day.<br>2) Write one sentence about your hobby.<br>3) Ask a question using <b>Do</b>.<br><br>بعد أن تجيب، قارن إجاباتك مع قاعدة الدرس.';
  }

  if (mode === 'correct') {
    if (lower.includes('i am go')) return 'التصحيح: <b>I go to school.</b><br>السبب: بعد <b>I</b> في الحاضر البسيط لا نستخدم <b>am</b> مع الفعل الأساسي بهذه الصورة.';
    if (lower.includes('she go')) return 'التصحيح: <b>She goes to school every day.</b><br>السبب: مع <b>she / he / it</b> نضيف غالبًا <b>-s / -es</b> للفعل في الحاضر البسيط.';
    return 'أرسل الجملة كما هي، وسأعيدها لك صحيحة مع شرح مبسط للخطأ.';
  }

  if (mode === 'speak') {
    return 'محادثة قصيرة:<br><b>Question 1:</b> What do you usually do after school?<br><br>نصيحة: أجب في 2 أو 3 جمل، ثم اسأل نفسك: هل استخدمت فعلًا صحيحًا؟';
  }

  return 'اختر نوع المساعدة أولًا ثم جرّب من جديد.';
}

function askAssistant() {
  const mode = document.getElementById('assistantMode').value;
  const input = document.getElementById('assistantInput').value.trim();
  addMessage('user', input || '');
  const reply = generateAssistantReply(mode, input);
  setTimeout(() => addMessage('bot', reply), 250);
}

function setupAssistant() {
  document.getElementById('assistantAskBtn')?.addEventListener('click', askAssistant);
  document.getElementById('assistantInput')?.addEventListener('keypress', e => {
    if (e.key === 'Enter') askAssistant();
  });
}

function renderCategories() {
  const tabs = document.getElementById('categoryTabs');
  tabs.innerHTML = '';
  Object.keys(categories).forEach((key, idx) => {
    const btn = document.createElement('button');
    btn.className = `category-tab ${idx === 0 ? 'active' : ''}`;
    btn.textContent = categories[key].title;
    btn.addEventListener('click', () => selectCategory(key));
    tabs.appendChild(btn);
  });
  selectCategory('vocabulary');
}

function selectCategory(key) {
  document.querySelectorAll('.category-tab').forEach((btn, idx) => {
    btn.classList.toggle('active', Object.keys(categories)[idx] === key);
  });
  const summary = document.getElementById('categorySummary');
  const grid = document.getElementById('questionGrid');
  const cat = categories[key];
  summary.innerHTML = `<h3>${cat.title}</h3><p>${cat.description}</p>`;
  grid.innerHTML = '';
  cat.questions.forEach((item, idx) => {
    const card = document.createElement('article');
    card.className = 'question-card';
    card.innerHTML = `
      <h4>${idx + 1}. ${item.q}</h4>
      <p>اضغط على "عرض الإجابة" أو "حوّلها إلى تدريب".</p>
      <div class="question-actions">
        <button class="small-btn show-answer">عرض الإجابة</button>
        <button class="small-btn turn-practice">حوّلها إلى تدريب</button>
      </div>
      <div class="answer-box"></div>
    `;
    const box = card.querySelector('.answer-box');
    card.querySelector('.show-answer').addEventListener('click', () => {
      box.innerHTML = item.a;
      box.classList.add('show');
    });
    card.querySelector('.turn-practice').addEventListener('click', () => {
      box.innerHTML = `جرّب أنت أولًا: <b>${item.q}</b><br><br>ثم قارن إجابتك بهذه الفكرة: ${item.a}`;
      box.classList.add('show');
    });
    grid.appendChild(card);
  });
}

function renderWorksheets() {
  const grid = document.getElementById('worksheetGrid');
  grid.innerHTML = '';
  worksheets.forEach((item, idx) => {
    const card = document.createElement('article');
    card.className = 'worksheet-card';
    card.dataset.no = String(idx + 1).padStart(2, '0');
    card.innerHTML = `
      <h3>${item[0]}</h3>
      <p>${item[1]}</p>
      <div class="worksheet-tags">${item[2].map(tag => `<span>${tag}</span>`).join('')}</div>
      <div class="question-actions" style="margin-top:14px">
        <button class="small-btn">معاينة</button>
        <button class="small-btn">استخدام داخل الصف</button>
      </div>
    `;
    card.querySelectorAll('.small-btn').forEach(btn => btn.addEventListener('click', () => {
      showToast(`تم فتح نموذج ${item[0]}`);
    }));
    grid.appendChild(card);
  });
}

function setupSearch() {
  document.getElementById('quickSearch')?.addEventListener('input', e => runSearch(e.target.value));
}

function runSearch(value) {
  const term = value.trim().toLowerCase();
  if (!term) return;
  if (term.includes('ورقة') || term.includes('worksheet')) {
    showSection('worksheets');
    showToast('تم نقلك إلى قسم أوراق العمل.');
    return;
  }
  if (term.includes('مفرد') || term.includes('vocab')) {
    showSection('categories');
    selectCategory('vocabulary');
    showToast('تم فتح فئة المفردات.');
    return;
  }
  if (term.includes('قاعد') || term.includes('grammar')) {
    showSection('categories');
    selectCategory('grammar');
    showToast('تم فتح فئة القواعد.');
    return;
  }
  if (term.includes('محاد') || term.includes('speak')) {
    showSection('categories');
    selectCategory('speaking');
    showToast('تم فتح فئة المحادثة.');
    return;
  }
  if (term.includes('كتاب') || term.includes('write')) {
    showSection('categories');
    selectCategory('writing');
    showToast('تم فتح فئة الكتابة.');
    return;
  }
  if (term.includes('ai') || term.includes('ساعد') || term.includes('robot')) {
    showSection('assistant');
    showToast('تم نقلك إلى المساعد الذكي.');
    return;
  }
  showToast('لم أجد قسمًا مباشرًا مطابقًا. جرّب كلمة مثل: مفردات، قواعد، محادثة، كتابة، ورقة عمل.');
}

function showToast(text) {
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2500);
}

document.addEventListener('DOMContentLoaded', init);
