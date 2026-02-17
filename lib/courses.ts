export type PriceTier = {
  lessons: number;
  price: number;
  originalPrice?: number;
  label?: string;
};

export type Course = {
  id: number;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  whoIsItFor: string[];
  ages: string;
  level: string;
  format: string;
  image: string | null;
  color: string;
  learning: string[];
  price: number;
  priceNote: string;
  priceTiers: PriceTier[];
};

export function getMinPrice(course: Course): number {
  return Math.min(...course.priceTiers.map((t) => t.price));
}

export const courses: Course[] = [
  {
    id: 1,
    slug: 'python-101',
    title: 'Python Coding 101',
    description: 'Start coding with Python—the language used in data science, automation, and web backends. You\'ll write real programs from day one and build a small project by the end.',
    longDescription: 'Python is one of the most versatile and beginner-friendly languages. In this course you\'ll go from zero to writing real programs: variables and types, conditionals and loops, functions, and working with lists and dictionaries. We focus on typing every line yourself (no copy-paste) so the concepts stick. By the end you\'ll have built a small project—whether a CLI tool, a data script, or a simple automation—and have a clear path to keep learning.',
    whoIsItFor: [
      'Total beginners who have never written code',
      'Students or professionals who want to automate tasks or explore data',
      'Anyone considering data science, backend development, or scripting',
    ],
    ages: 'All levels',
    level: 'Beg',
    format: 'Virtual',
    image: '/python-101-course.png',
    color: 'from-amber-500/20 to-orange-600/20',
    price: 119,
    priceNote: 'per 4 lessons',
    priceTiers: [
      { lessons: 4, price: 119, label: 'Starter' },
      { lessons: 8, price: 209, originalPrice: 238, label: 'Popular' },
      { lessons: 12, price: 299, originalPrice: 357, label: 'Best value' },
    ],
    learning: [
      'Variables, data types (int, float, str, bool), and basic input/output with print() and input()',
      'Conditionals: if, elif, else and writing clear logic without nesting too deep',
      'Loops: for (including over ranges and sequences) and while, and when to use each',
      'Functions: defining them, parameters, return values, and organizing code into reusable pieces',
      'Lists and dictionaries: creating, indexing, slicing, and common operations',
      'Reading and writing text files so your programs can work with data on disk',
      'Handling errors and invalid input so your programs don\'t crash on bad data',
      'Building a small end-to-end project (e.g. a CLI tool, data processor, or simple script)',
    ],
  },
  {
    id: 2,
    slug: 'web-dev-101',
    title: 'Web Development 101',
    description: 'Learn how the web works and build real pages with HTML, CSS, and JavaScript. From structure and style to interactivity—no prior experience required.',
    longDescription: 'This course takes you through the three pillars of the web: HTML for structure, CSS for layout and style, and JavaScript for behavior. You\'ll learn how browsers interpret code, how to design responsive layouts with Flexbox and Grid, and how to make pages interactive with the DOM and events. Every lesson includes typing the code yourself; by the end you\'ll build a multi-page or single-page project you can deploy.',
    whoIsItFor: [
      'Beginners who want to build websites or understand how the web works',
      'Designers or content creators who want to implement their own pages',
      'Anyone aiming for front-end or full-stack development later',
    ],
    ages: 'All levels',
    level: 'Beg',
    format: 'Virtual',
    image: '/web-dev-101-course.png',
    color: 'from-emerald-500/20 to-teal-600/20',
    price: 119,
    priceNote: 'per 4 lessons',
    priceTiers: [
      { lessons: 4, price: 119, label: 'Starter' },
      { lessons: 8, price: 209, originalPrice: 238, label: 'Popular' },
      { lessons: 12, price: 299, originalPrice: 357, label: 'Best value' },
    ],
    learning: [
      'HTML: document structure, semantic tags (header, main, section, article), links, images, and forms',
      'CSS: selectors, specificity, colors, typography, and the box model',
      'Layout with Flexbox: alignment, wrapping, and building common page structures',
      'Layout with Grid: rows, columns, and combining with Flexbox for responsive design',
      'Responsive design: viewport, media queries, and mobile-first thinking',
      'JavaScript basics: variables, types, conditionals, loops, and functions in the browser context',
      'The DOM: selecting elements, reading and changing content and attributes, and styling from JS',
      'Events: click, submit, input, and how to wire up interactive behavior without jQuery',
      'Debugging in the browser: DevTools, console, and fixing layout and script errors',
      'Building and polishing a multi-page or single-page project from scratch',
    ],
  },
  {
    id: 3,
    slug: 'java-101',
    title: 'Java Coding 101',
    description: 'Get a solid foundation in Java—object-oriented programming, syntax, and tools. Ideal for anyone eyeing Android, enterprise apps, or computer science fundamentals.',
    longDescription: 'Java is used everywhere: Android apps, enterprise systems, and university CS courses. This class covers core syntax, control flow, methods, and then dives into object-oriented ideas: classes, objects, constructors, and basic inheritance. You\'ll work with arrays and collections like ArrayList, handle input and errors, and finish with a small console or desktop project. Perfect if you\'re heading toward Android, backend Java, or want a strong OOP foundation.',
    whoIsItFor: [
      'Beginners who want a structured, typed language and OOP from the start',
      'Students taking or planning CS courses that use Java',
      'Anyone interested in Android development or enterprise Java later',
    ],
    ages: 'All levels',
    level: 'Beg',
    format: 'Virtual',
    image: '/java-101-course.png',
    color: 'from-sky-500/20 to-blue-600/20',
    price: 119,
    priceNote: 'per 4 lessons',
    priceTiers: [
      { lessons: 4, price: 119, label: 'Starter' },
      { lessons: 8, price: 209, originalPrice: 238, label: 'Popular' },
      { lessons: 12, price: 299, originalPrice: 357, label: 'Best value' },
    ],
    learning: [
      'Setting up a Java environment and running programs from the command line or an IDE',
      'Variables, primitive types, operators, and type conversion',
      'Control flow: if/else, switch, for, while, and break/continue',
      'Methods: parameters, return types, overloading, and organizing code',
      'Classes and objects: fields, constructors, and the idea of state and behavior',
      'Encapsulation and basic OOP: why we use private fields and public methods',
      'Arrays and the ArrayList class: creation, iteration, and common operations',
      'Reading user input (e.g. Scanner) and handling invalid input and exceptions',
      'Strings and basic string methods you\'ll use every day',
      'Building a small Java project (e.g. console app, simple game, or data task)',
    ],
  },
  {
    id: 4,
    slug: 'ai-agents-101',
    title: 'AI Agents 101',
    description: 'Introduction to AI agents: what they are, how they use tools and reasoning, and how to design and build simple agent-style workflows.',
    longDescription: 'AI agents go beyond single prompts: they plan, use tools (search, code, APIs), and iterate toward a goal. In this course you\'ll learn what makes an agent different from a chatbot, how to design prompts and tool calls, and how to wire up simple agent loops (e.g. with an LLM API and a few tools). You\'ll also touch on evaluating behavior and designing tasks so agents stay on track. The class includes a hands-on project: building a small agent (e.g. research assistant or coding helper) that uses real tools and data.',
    whoIsItFor: [
      'Developers or technical users who want to build with LLMs in an agentic way',
      'Product or eng folks exploring AI-powered workflows and automation',
      'Anyone who has used ChatGPT and wants to go deeper into reasoning and tools',
    ],
    ages: 'All levels',
    level: 'Beg-Int',
    format: 'Virtual',
    image: '/ai-agents-101-course.png',
    color: 'from-violet-500/20 to-purple-600/20',
    price: 149,
    priceNote: 'per 4 lessons',
    priceTiers: [
      { lessons: 4, price: 149, label: 'Starter' },
      { lessons: 8, price: 269, originalPrice: 298, label: 'Popular' },
      { lessons: 12, price: 349, originalPrice: 447, label: 'Best value' },
    ],
    learning: [
      'What AI agents are: definitions, examples, and how they differ from single-turn chatbots',
      'Core concepts: prompts, system vs user messages, and token basics',
      'Tools and function calling: defining tools, passing them to the model, and handling responses',
      'Agent loops: plan → act (call tools) → observe → repeat until done or max steps',
      'Designing good tasks and instructions so agents stay on goal and avoid drift',
      'Using external APIs and data inside agent loops (e.g. search, databases, code execution)',
      'Structuring outputs (e.g. JSON) and parsing tool results for the next step',
      'Error handling and timeouts so agent workflows fail gracefully',
      'Evaluating agent behavior: correctness, safety, and when to add guardrails',
      'Hands-on project: build a simple agent (e.g. research or coding helper) with real tools',
    ],
  },
  {
    id: 5,
    slug: 'scratch-101',
    title: 'Scratch 101',
    description: 'Learn programming concepts by building games and animations in Scratch. Drag-and-drop blocks, no typing required—perfect for total beginners and younger learners.',
    longDescription: 'Scratch teaches the same ideas as “real” programming—sequences, loops, conditionals, variables, and events—without typing or syntax. You\'ll use the stage, sprites, and blocks to create motion, looks, and sound, then combine them into control flow and simple data. By the end you\'ll design and build your own short game or animation and understand how those concepts carry over to text-based coding later.',
    whoIsItFor: [
      'Young learners (roughly 8–14) who want to create games and animations',
      'Total beginners of any age who prefer visual programming first',
      'Parents or educators supporting kids in their first coding experience',
    ],
    ages: 'All levels',
    level: 'Beg',
    format: 'Virtual',
    image: '/scratch-101-course.png',
    color: 'from-orange-400/20 to-amber-500/20',
    price: 99,
    priceNote: 'per 4 lessons',
    priceTiers: [
      { lessons: 4, price: 99, label: 'Starter' },
      { lessons: 8, price: 179, originalPrice: 198, label: 'Popular' },
      { lessons: 12, price: 249, originalPrice: 297, label: 'Best value' },
    ],
    learning: [
      'The Scratch interface: stage, sprites, backdrops, and the block palette',
      'Motion blocks: moving, turning, bouncing, and gliding sprites',
      'Looks and sound: costumes, size, visibility, and playing sounds',
      'Events: when green flag clicked, when key pressed, and when sprite clicked',
      'Control flow: repeat loops, forever, and if/else conditionals',
      'Variables: creating them, showing/hiding on stage, and using them in scripts',
      'Broadcasting and receiving messages so sprites can coordinate',
      'Designing a project: planning sprites, behaviors, and win/lose conditions',
      'Building and sharing a short game or animation from start to finish',
    ],
  },
];

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}

export function getAllCourseSlugs(): string[] {
  return courses.map((c) => c.slug);
}
