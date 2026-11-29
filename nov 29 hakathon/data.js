/**
 * AI-Powered Career Development Platform
 * data.js - Contains all knowledge base data:
 * 1. Career profiles with required skills and suggestions
 * 2. 5 multiple-choice questions per programming skill
 * 3. Learning roadmap topics and free resource links
 */

const CAREER_PROFILES = {
    "Web Developer": {
        title: "Web Developer",
        tagline: "Build dynamic websites, modern web apps, and user experiences.",
        requiredSkills: ["HTML", "CSS", "JavaScript", "SQL"],
        goodToHave: ["Python", "Java"],
        matchInterests: ["Web Development", "Cloud"],
        guidance: "Web development is one of the most accessible and exciting entry points for engineering students. You will master both front-end (what users see) and back-end (database & server logic). Starting with HTML, CSS, and modern JavaScript will get you building real apps within weeks!",
        projects: [
            {
                title: "Personal Portfolio & Resume Builder",
                difficulty: "Beginner",
                desc: "A responsive personal site with dark mode, interactive projects showcase, and contact form using localStorage.",
                tech: "HTML5, CSS3, JavaScript"
            },
            {
                title: "Interactive Student Task & Habit Tracker",
                difficulty: "Beginner",
                desc: "A kanban-style task manager allowing students to add, edit, filter, and track daily assignment deadlines.",
                tech: "HTML, CSS Flexbox, JavaScript DOM"
            },
            {
                title: "Live Weather & Forecast Web App",
                difficulty: "Intermediate",
                desc: "Fetches real-time weather using OpenWeather API with location search, temperature conversions, and animated icons.",
                tech: "JavaScript Async/Fetch API, CSS Grid"
            },
            {
                title: "Campus Food Court Online Ordering UI",
                difficulty: "Intermediate",
                desc: "E-commerce style food ordering website with a live shopping cart, bill calculation, and receipt generation.",
                tech: "JavaScript, HTML5, CSS Animations"
            },
            {
                title: "College Tech Fest Event Registration Portal",
                difficulty: "Intermediate",
                desc: "Form validation, event ticket generator, and participant dashboard saved in browser storage.",
                tech: "HTML5, CSS, JavaScript (localStorage)"
            }
        ]
    },
    "Data Scientist": {
        title: "Data Scientist",
        tagline: "Turn raw data into actionable insights, visual stories, and predictions.",
        requiredSkills: ["Python", "SQL"],
        goodToHave: ["Java", "C++"],
        matchInterests: ["Data Science", "AI/ML"],
        guidance: "Data Science combines statistical thinking, coding, and business acumen. As a beginner, focus on mastering Python (Pandas, NumPy, Matplotlib) and SQL to extract insights from real-world datasets like sports statistics, movie ratings, or finance trends.",
        projects: [
            {
                title: "Student Exam Performance & Grade Predictor",
                difficulty: "Beginner",
                desc: "Analyze study habits, attendance, and past test marks to visualize grade correlations using statistical plots.",
                tech: "Python, Pandas, Matplotlib"
            },
            {
                title: "IMDb Movie Ratings & Box Office Analysis",
                difficulty: "Beginner",
                desc: "Query public movie datasets to identify top directors, profitable genres, and trend shifts over decades.",
                tech: "SQL, Python, Seaborn"
            },
            {
                title: "Spotify Songs Audio Features Explorer",
                difficulty: "Intermediate",
                desc: "Cluster songs by danceability, energy, and acousticness to build custom playlist recommendation dashboards.",
                tech: "Python, NumPy, Scikit-learn basics"
            },
            {
                title: "Supermarket Sales & Customer Spend Analysis",
                difficulty: "Intermediate",
                desc: "Perform Exploratory Data Analysis (EDA) on retail data to find peak shopping hours and top-selling items.",
                tech: "SQL Joins, Python Pandas"
            },
            {
                title: "COVID-19 Vaccination & Health Trend Tracker",
                difficulty: "Beginner",
                desc: "Clean messy tabular data and display clean bar charts and line graphs showing trends over time.",
                tech: "Python, Jupyter Notebook, Pandas"
            }
        ]
    },
    "ML Engineer": {
        title: "Machine Learning Engineer",
        tagline: "Design intelligent algorithms that learn from data and automate complex tasks.",
        requiredSkills: ["Python", "SQL", "C++"],
        goodToHave: ["Java"],
        matchInterests: ["AI/ML", "Data Science"],
        guidance: "Machine Learning Engineering bridges data science and software engineering. You will train models and deploy them into real software systems. Start with clean Python fundamentals, linear algebra, and basic classifiers like Decision Trees before diving into Deep Learning.",
        projects: [
            {
                title: "Spam Email & SMS Filter",
                difficulty: "Beginner",
                desc: "Train a Naive Bayes classifier on text messages to detect spam with over 95% accuracy.",
                tech: "Python, Scikit-Learn, NLTK"
            },
            {
                title: "Handwritten Digit Recognizer (MNIST)",
                difficulty: "Beginner",
                desc: "The 'Hello World' of ML: train a model to accurately recognize digits 0-9 from pixel grayscale values.",
                tech: "Python, PyTorch or TensorFlow, NumPy"
            },
            {
                title: "House Price Prediction Model",
                difficulty: "Beginner",
                desc: "Use Multiple Linear Regression to forecast real estate prices based on square footage, location, and rooms.",
                tech: "Python, Scikit-Learn, Pandas"
            },
            {
                title: "Customer Sentiment Analyzer for Product Reviews",
                difficulty: "Intermediate",
                desc: "Classify Amazon/Twitter user reviews as Positive, Neutral, or Negative using natural language processing.",
                tech: "Python, Transformers / Scikit-Learn"
            },
            {
                title: "Plant Disease Detection from Leaf Photos",
                difficulty: "Intermediate",
                desc: "Use a simple Convolutional Neural Network (CNN) to detect leaf blight and healthy crops from agricultural photos.",
                tech: "Python, Keras / PyTorch"
            }
        ]
    },
    "Cybersecurity Analyst": {
        title: "Cybersecurity Analyst",
        tagline: "Defend computer networks, software, and data from attacks and vulnerabilities.",
        requiredSkills: ["Python", "C", "SQL"],
        goodToHave: ["JavaScript", "HTML"],
        matchInterests: ["Cybersecurity", "Cloud"],
        guidance: "Cybersecurity is in massive demand. Knowing low-level languages like C helps you understand buffer overflows and memory vulnerabilities, while Python allows you to automate security audits, penetration testing scripts, and network packet sniffing.",
        projects: [
            {
                title: "Python Port Scanner & Network Mapper",
                difficulty: "Beginner",
                desc: "Build a socket-based CLI utility that scans an IP address to detect open ports and running network services.",
                tech: "Python (socket library), Networking"
            },
            {
                title: "Password Strength Auditor & SHA-256 Hasher",
                difficulty: "Beginner",
                desc: "Analyze user password entropy, check against common wordlists, and generate cryptographic hashes.",
                tech: "Python (hashlib), RegEx"
            },
            {
                title: "SQL Injection (SQLi) Vulnerability Lab Demo",
                difficulty: "Intermediate",
                desc: "Create an educational vulnerable login form and show how parameterized SQL queries neutralize attacks.",
                tech: "HTML, JavaScript, SQL"
            },
            {
                title: "Automated File Integrity Monitor",
                difficulty: "Intermediate",
                desc: "Monitor critical directory files; calculate MD5/SHA hashes and trigger alerts whenever a file is modified.",
                tech: "Python (os, hashlib), Linux Basics"
            },
            {
                title: "Basic Web Scraper for CVE Vulnerability Feeds",
                difficulty: "Beginner",
                desc: "Scrape the NIST National Vulnerability Database for top security alerts and compile a daily markdown briefing.",
                tech: "Python, BeautifulSoup"
            }
        ]
    },
    "Software Developer": {
        title: "Software Developer",
        tagline: "Engineer robust, scalable software, data structures, and core desktop/backend applications.",
        requiredSkills: ["Java", "C++", "SQL"],
        goodToHave: ["Python", "C"],
        matchInterests: ["Cloud", "Web Development"],
        guidance: "Software Development is the bedrock of computer science. Focus heavily on Data Structures & Algorithms (arrays, linked lists, trees, graphs) using C++ or Java. Master Object-Oriented Programming (OOP) to design clean, modular systems.",
        projects: [
            {
                title: "College Library Management System",
                difficulty: "Beginner",
                desc: "Manage book checkouts, overdue fines, and student borrower records with OOP classes and file/SQL storage.",
                tech: "Java or C++, OOP Principles, SQL"
            },
            {
                title: "ATM Banking Simulator with Multi-Account Support",
                difficulty: "Beginner",
                desc: "CLI or GUI simulator featuring PIN authentication, fund transfers, balance checks, and mini-statement logs.",
                tech: "C++ or Java, Data Structures"
            },
            {
                title: "CLI File Compression Tool (Huffman Coding)",
                difficulty: "Intermediate",
                desc: "Compress and decompress text files using binary trees and greedy Huffman encoding algorithms.",
                tech: "C++, Binary Trees, Bitwise Operations"
            },
            {
                title: "Student Record Sorting & Search Engine",
                difficulty: "Beginner",
                desc: "Compare performance of QuickSort vs MergeSort on 10,000 generated student records with custom search filters.",
                tech: "Java / C++, Algorithms Benchmarking"
            },
            {
                title: "Real-Time Chat & Socket Server",
                difficulty: "Intermediate",
                desc: "Multi-threaded client-server communication allowing multiple terminal users to message simultaneously.",
                tech: "Java Sockets / C++ Networking"
            }
        ]
    },
    "Android Developer": {
        title: "Android Developer",
        tagline: "Build native mobile experiences, handheld apps, and touch-driven mobile tools.",
        requiredSkills: ["Java", "SQL"],
        goodToHave: ["Python", "HTML", "CSS"],
        matchInterests: ["Mobile Apps", "Web Development"],
        guidance: "Mobile apps touch millions of lives daily. Learning Java gives you a strong foundation in Android SDK, Activities, Fragments, and SQLite local storage. You'll quickly transition into building useful everyday utilities.",
        projects: [
            {
                title: "Campus Notes & Checklist Android App",
                difficulty: "Beginner",
                desc: "A clean mobile notebook app allowing students to write, categorize, pin, and search their lecture notes.",
                tech: "Java, Android Studio, SQLite"
            },
            {
                title: "Daily Student Habit & Water Tracker",
                difficulty: "Beginner",
                desc: "Track daily hydration and study goals with interactive progress rings and daily push notifications.",
                tech: "Java, SharedPreferences, Android UI"
            },
            {
                title: "Engineering Formula Calculator & Cheat-Sheet",
                difficulty: "Beginner",
                desc: "Compute values for physics and electrical engineering equations with a simple tabbed Android UI.",
                tech: "Java, Material Design, XML Layouts"
            },
            {
                title: "Local Currency & Unit Converter App",
                difficulty: "Intermediate",
                desc: "Offline unit converter (length, weight, temperature) plus online currency rates fetched via REST API.",
                tech: "Java, Android Volley/Retrofit, JSON"
            },
            {
                title: "Student Flashcard Quiz App",
                difficulty: "Beginner",
                desc: "Interactive flip-card study tool with timer, sound effects, and score summary at the end of each deck.",
                tech: "Java, Android Views, SQLite"
            }
        ]
    }
};

/**
 * 5 Multiple-Choice Questions for each language:
 * C, C++, Java, Python, JavaScript, HTML/CSS, SQL
 */
const QUIZ_QUESTIONS = {
    "C": [
        {
            id: "c1",
            question: "Which format specifier is used in C to print an integer using printf()?",
            options: ["%f", "%d", "%s", "%c"],
            answerIndex: 1,
            explanation: "%d (or %i) is the standard format specifier for signed integer output in C."
        },
        {
            id: "c2",
            question: "What does the '&' operator represent when used before a variable in scanf()?",
            options: ["Logical AND", "Bitwise AND", "Address-of operator", "Pointer dereference"],
            answerIndex: 2,
            explanation: "The ampersand '&' operator gets the memory address of the variable so scanf can write into it."
        },
        {
            id: "c3",
            question: "In C, which function is used to allocate dynamic memory on the heap?",
            options: ["alloc()", "malloc()", "create()", "new"],
            answerIndex: 1,
            explanation: "malloc() (Memory Allocation) is included in <stdlib.h> to allocate memory dynamically."
        },
        {
            id: "c4",
            question: "What is the index of the first element in any C array?",
            options: ["1", "-1", "0", "Depends on declaration"],
            answerIndex: 2,
            explanation: "Arrays in C are zero-indexed, meaning the first element is located at index 0."
        },
        {
            id: "c5",
            question: "What does a pointer variable in C store?",
            options: ["The value of another variable", "The memory address of another variable", "The size of an array", "A float value"],
            answerIndex: 1,
            explanation: "A pointer is a variable whose value is the memory address of another variable."
        }
    ],
    "C++": [
        {
            id: "cpp1",
            question: "Which of the following is NOT one of the 4 core pillars of Object-Oriented Programming?",
            options: ["Encapsulation", "Compilation", "Inheritance", "Polymorphism"],
            answerIndex: 1,
            explanation: "The 4 pillars are Encapsulation, Abstraction, Inheritance, and Polymorphism. Compilation is a build phase."
        },
        {
            id: "cpp2",
            question: "Which keyword is used to allocate memory dynamically in C++?",
            options: ["malloc", "alloc", "new", "create"],
            answerIndex: 2,
            explanation: "In C++, 'new' is the dynamic memory allocation operator, paired with 'delete' for deallocation."
        },
        {
            id: "cpp3",
            question: "Which Standard Template Library (STL) container represents a dynamic-size array in C++?",
            options: ["std::map", "std::vector", "std::stack", "std::queue"],
            answerIndex: 1,
            explanation: "std::vector is a sequence container that encapsulates dynamic size arrays."
        },
        {
            id: "cpp4",
            question: "What is the name of a special class function that is automatically called when an object is created?",
            options: ["Destructor", "Constructor", "Initializer", "Virtual Method"],
            answerIndex: 1,
            explanation: "A Constructor shares the name of the class and executes automatically during object instantiation."
        },
        {
            id: "cpp5",
            question: "Which operator in C++ is used for stream insertion to print to the console (e.g., with std::cout)?",
            options: [">>", "<<", "::", "->"],
            answerIndex: 1,
            explanation: "The '<<' stream insertion operator feeds data into output streams such as std::cout."
        }
    ],
    "Java": [
        {
            id: "java1",
            question: "What does the JVM stand for in Java?",
            options: ["Java Variable Machine", "Java Virtual Machine", "Java Visual Mechanism", "Java Vector Module"],
            answerIndex: 1,
            explanation: "JVM stands for Java Virtual Machine, which executes compiled Java bytecode (.class files)."
        },
        {
            id: "java2",
            question: "Which keyword is used by a child class to inherit from a parent class in Java?",
            options: ["inherits", "implements", "extends", "super"],
            answerIndex: 2,
            explanation: "'extends' is used for class inheritance, while 'implements' is used for implementing interfaces."
        },
        {
            id: "java3",
            question: "Which of these data types in Java is a primitive type?",
            options: ["String", "int", "Integer", "Scanner"],
            answerIndex: 1,
            explanation: "'int' is a primitive data type. String and Scanner are classes, and Integer is a wrapper class."
        },
        {
            id: "java4",
            question: "What does the 'static' keyword mean when applied to a method in Java?",
            options: [
                "The method cannot be modified",
                "The method belongs to the class rather than an individual instance",
                "The method runs on a background thread",
                "The method cannot return a value"
            ],
            answerIndex: 1,
            explanation: "Static methods belong to the class itself and can be called without creating an object instance."
        },
        {
            id: "java5",
            question: "Which block in Java exception handling ALWAYS executes regardless of whether an exception occurs?",
            options: ["try", "catch", "finally", "throw"],
            answerIndex: 2,
            explanation: "The 'finally' block always executes after try-catch, making it ideal for cleanup code like closing files."
        }
    ],
    "Python": [
        {
            id: "py1",
            question: "How is a code block (such as an if-statement or loop body) defined in Python?",
            options: ["Curly braces { }", "Indentation (whitespace)", "Parentheses ( )", "begin ... end tags"],
            answerIndex: 1,
            explanation: "Python enforces clean syntax by using indentation (typically 4 spaces) to define code blocks."
        },
        {
            id: "py2",
            question: "Which of the following built-in collection types in Python is IMMUTABLE (cannot be changed after creation)?",
            options: ["List [ ]", "Dictionary { }", "Tuple ( )", "Set { }"],
            answerIndex: 2,
            explanation: "Tuples are immutable sequences in Python. Once created, their items cannot be altered or removed."
        },
        {
            id: "py3",
            question: "Which keyword is used to declare a function in Python?",
            options: ["func", "function", "def", "lambda"],
            answerIndex: 2,
            explanation: "'def' (short for define) is used to create user-defined functions in Python."
        },
        {
            id: "py4",
            question: "What will `len(['apple', 'banana', 'cherry'])` evaluate to in Python?",
            options: ["3", "18", "2", "Error"],
            answerIndex: 0,
            explanation: "The len() function returns the number of items in the list, which is 3."
        },
        {
            id: "py5",
            question: "What is the output of `print(type(42.0))` in Python?",
            options: ["<class 'int'>", "<class 'float'>", "<class 'double'>", "<class 'number'>"],
            answerIndex: 1,
            explanation: "Numbers containing a decimal point are of type 'float' in Python."
        }
    ],
    "JavaScript": [
        {
            id: "js1",
            question: "Which keyword should be preferred in modern JavaScript to declare a variable that will NOT be reassigned?",
            options: ["var", "let", "const", "static"],
            answerIndex: 2,
            explanation: "'const' creates block-scoped variables that cannot be reassigned."
        },
        {
            id: "js2",
            question: "What does DOM stand for in web development?",
            options: [
                "Document Object Model",
                "Data Operations Module",
                "Desktop Oriented Mode",
                "Digital Optimization Method"
            ],
            answerIndex: 0,
            explanation: "DOM stands for Document Object Model, representing the structured tree of an HTML document."
        },
        {
            id: "js3",
            question: "Which method is commonly used to find an HTML element by its ID attribute in JavaScript?",
            options: [
                "document.queryId()",
                "document.getElementById()",
                "document.searchId()",
                "window.findId()"
            ],
            answerIndex: 1,
            explanation: "document.getElementById('myId') is the fast native method to select an element by its ID."
        },
        {
            id: "js4",
            question: "What is the result of `'5' + 2` in JavaScript?",
            options: ["7", "'52'", "NaN", "TypeError"],
            answerIndex: 1,
            explanation: "JavaScript performs string concatenation because one operand is a string, yielding the string '52'."
        },
        {
            id: "js5",
            question: "Which method adds a click listener to an HTML button element?",
            options: [
                "button.attach('click', fn)",
                "button.addEventListener('click', fn)",
                "button.listenClick(fn)",
                "button.bind('click', fn)"
            ],
            answerIndex: 1,
            explanation: "addEventListener('click', callback) is the standard modern method to handle user events."
        }
    ],
    "HTML/CSS": [
        {
            id: "hc1",
            question: "Which HTML5 tag is the most semantic choice for marking up the main navigation links of a website?",
            options: ["<div>", "<navigation>", "<nav>", "<menu>"],
            answerIndex: 2,
            explanation: "The <nav> semantic tag indicates a section of navigation links for accessibility and SEO."
        },
        {
            id: "hc2",
            question: "In CSS Box Model, what is the space between the content boundary and the border called?",
            options: ["Margin", "Padding", "Outline", "Gap"],
            answerIndex: 1,
            explanation: "Padding is the space inside the border around the content; margin is the space outside the border."
        },
        {
            id: "hc3",
            question: "Which CSS property is used to create a flexible one-dimensional layout of items in rows or columns?",
            options: ["display: flex", "display: float", "display: block", "display: table"],
            answerIndex: 0,
            explanation: "Flexbox (display: flex) offers powerful alignment and space distribution across a single axis."
        },
        {
            id: "hc4",
            question: "Which HTML attribute specifies an alternative text description for an image when it fails to load?",
            options: ["title", "src", "alt", "description"],
            answerIndex: 2,
            explanation: "The 'alt' attribute provides alternative text for screen readers and in case images fail to load."
        },
        {
            id: "hc5",
            question: "How do you select an element with class name 'card' in a CSS stylesheet?",
            options: ["#card", ".card", "*card", "card"],
            answerIndex: 1,
            explanation: "Class selectors in CSS are prefixed with a dot (.), while ID selectors are prefixed with a hash (#)."
        }
    ],
    "SQL": [
        {
            id: "sql1",
            question: "Which SQL clause is used to retrieve data from a database table?",
            options: ["GET", "EXTRACT", "SELECT", "FETCH"],
            answerIndex: 2,
            explanation: "SELECT is the fundamental SQL statement used to query and fetch records from tables."
        },
        {
            id: "sql2",
            question: "Which clause is used to filter rows based on a specific condition in SQL?",
            options: ["ORDER BY", "WHERE", "GROUP BY", "HAVING"],
            answerIndex: 1,
            explanation: "The WHERE clause filters rows before any grouping occurs based on comparison conditions."
        },
        {
            id: "sql3",
            question: "What is a PRIMARY KEY in a relational database?",
            options: [
                "A column that allows duplicate values",
                "A field that uniquely identifies each record in a table",
                "The first table created in a database",
                "A foreign security password"
            ],
            answerIndex: 1,
            explanation: "A PRIMARY KEY uniquely identifies each row and cannot contain NULL or duplicate values."
        },
        {
            id: "sql4",
            question: "Which SQL command is used to add new rows of data into an existing table?",
            options: ["ADD RECORD", "INSERT INTO", "UPDATE", "APPEND"],
            answerIndex: 1,
            explanation: "INSERT INTO table_name (columns) VALUES (values) is the SQL standard command to create new rows."
        },
        {
            id: "sql5",
            question: "Which SQL JOIN returns all records when there is a match in either the left or right table?",
            options: ["INNER JOIN", "FULL OUTER JOIN", "LEFT JOIN", "CROSS JOIN"],
            answerIndex: 1,
            explanation: "FULL OUTER JOIN returns all matching rows plus unmatched rows from both tables."
        }
    ]
};

/**
 * Roadmap generator knowledge base:
 * Provides phases, topics, free resource links, and small practice tasks for each skill.
 */
const SKILL_ROADMAP_MODULES = {
    "HTML": {
        phase: 1,
        title: "HTML5 Semantic Web Foundations",
        topics: ["HTML Boilerplate & Tags", "Semantic Tags (<header>, <nav>, <main>, <section>)", "Forms & Inputs", "Media & Tables", "Accessibility & SEO"],
        resources: [
            { name: "freeCodeCamp - Responsive Web Design", type: "Course", url: "https://www.freecodecamp.org/learn/2022/responsive-web-design/" },
            { name: "W3Schools - HTML Tutorial", type: "Docs", url: "https://www.w3schools.com/html/" },
            { name: "SuperSimpleDev - HTML Full Course", type: "YouTube", url: "https://www.youtube.com/watch?v=G3e-cpL7ofc" }
        ],
        task: "Build a semantic personal profile page with an 'About Me' table and a validated contact form."
    },
    "CSS": {
        phase: 1,
        title: "CSS3 Modern Styling & Responsive Layouts",
        topics: ["CSS Box Model & Specificity", "Flexbox Mastery", "CSS Grid Layouts", "Media Queries for Mobile", "Transitions & Keyframe Animations"],
        resources: [
            { name: "freeCodeCamp - Learn CSS", type: "Course", url: "https://www.freecodecamp.org/news/css-beginners-guide/" },
            { name: "W3Schools - CSS Flexbox & Grid", type: "Docs", url: "https://www.w3schools.com/css/css3_flexbox.asp" },
            { name: "Kevin Powell - CSS Demystified", type: "YouTube", url: "https://www.youtube.com/@KevinPowell" }
        ],
        task: "Create a 3-column responsive pricing card component that stacks smoothly on mobile phones."
    },
    "JavaScript": {
        phase: 2,
        title: "JavaScript Logic & Browser DOM Interactivity",
        topics: ["Variables (let/const) & Data Types", "Arrays, Objects & Loops", "DOM Manipulation & Event Listeners", "Async/Await & Fetch API", "LocalStorage API"],
        resources: [
            { name: "freeCodeCamp - JavaScript Algorithms", type: "Course", url: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/" },
            { name: "JavaScript.info - The Modern Tutorial", type: "Docs", url: "https://javascript.info/" },
            { name: "Traversy Media - JS Crash Course", type: "YouTube", url: "https://www.youtube.com/watch?v=hdI2bqOjy3c" }
        ],
        task: "Build a dynamic to-do list app where tasks are saved in the browser's localStorage."
    },
    "Python": {
        phase: 1,
        title: "Python Essentials & Problem Solving",
        topics: ["Syntax, Loops & Conditionals", "Lists, Tuples, Dictionaries", "Functions & Modules", "File I/O & Exception Handling", "Basic OOP (Classes & Objects)"],
        resources: [
            { name: "W3Schools - Python Tutorial", type: "Docs", url: "https://www.w3schools.com/python/" },
            { name: "Programming with Mosh - Python for Beginners", type: "YouTube", url: "https://www.youtube.com/watch?v=_uQrJ0TkZlc" },
            { name: "freeCodeCamp - Scientific Computing with Python", type: "Course", url: "https://www.freecodecamp.org/learn/scientific-computing-with-python/" }
        ],
        task: "Write a command-line student grade calculator that reads scores from a text file and calculates averages."
    },
    "SQL": {
        phase: 2,
        title: "Relational Databases & SQL Queries",
        topics: ["Database Schemas & Tables", "SELECT, WHERE, ORDER BY", "Aggregate Functions (COUNT, SUM, AVG)", "INNER, LEFT, FULL JOINs", "Indexes & Primary Keys"],
        resources: [
            { name: "W3Schools - SQL Tutorial", type: "Docs", url: "https://www.w3schools.com/sql/" },
            { name: "freeCodeCamp - Relational Database", type: "Course", url: "https://www.freecodecamp.org/learn/relational-database/" },
            { name: "Kaggle - Intro to SQL", type: "Interactive", url: "https://www.kaggle.com/learn/intro-to-sql" }
        ],
        task: "Design a 2-table schema for 'Students' and 'Courses', and write a query using INNER JOIN to list enrolled students."
    },
    "Java": {
        phase: 2,
        title: "Core Java & Object-Oriented Software Design",
        topics: ["Variables, Types & Control Flow", "OOP: Classes, Encapsulation & Inheritance", "Polymorphism & Abstract Classes", "Java Collections (List, Set, Map)", "Exception Handling"],
        resources: [
            { name: "W3Schools - Java Tutorial", type: "Docs", url: "https://www.w3schools.com/java/" },
            { name: "Telusko - Java Full Course", type: "YouTube", url: "https://www.youtube.com/watch?v=BGTx91t8q50" },
            { name: "freeCodeCamp - Java Programming for Beginners", type: "YouTube", url: "https://www.youtube.com/watch?v=A74TOX803D0" }
        ],
        task: "Implement a Bank Account class with deposit, withdraw, and transaction logging methods."
    },
    "C": {
        phase: 1,
        title: "C Programming & Memory Fundamentals",
        topics: ["Data Types, Operators & I/O", "Pointers & Memory Addresses", "Arrays & String Handling", "Functions & Recursion", "Dynamic Memory Allocation (malloc/free)"],
        resources: [
            { name: "W3Schools - C Tutorial", type: "Docs", url: "https://www.w3schools.com/c/" },
            { name: "freeCodeCamp - C Programming Full Course", type: "YouTube", url: "https://www.youtube.com/watch?v=KJgsSFOSQv0" },
            { name: "GeeksforGeeks - C Programming Language", type: "Docs", url: "https://www.geeksforgeeks.org/c-programming-language/" }
        ],
        task: "Write a program in C that dynamically allocates an array of integers and reverses it using pointers."
    },
    "C++": {
        phase: 2,
        title: "C++ & Data Structures & Algorithms (DSA)",
        topics: ["Pointers, References & Namespaces", "OOP in C++ (Classes & Constructors)", "Standard Template Library (std::vector, map)", "Linked Lists & Stacks", "Algorithmic Complexity (Big O)"],
        resources: [
            { name: "W3Schools - C++ Tutorial", type: "Docs", url: "https://www.w3schools.com/cpp/" },
            { name: "Cherno - C++ Series", type: "YouTube", url: "https://www.youtube.com/playlist?list=PLlrATfBNZ98dudnM48yfGUldqGD0S4G5b" },
            { name: "freeCodeCamp - C++ Full Course", type: "YouTube", url: "https://www.youtube.com/watch?v=vLnPwxZdW4Y" }
        ],
        task: "Implement a stack data structure in C++ using std::vector with push, pop, and peek functions."
    }
};
