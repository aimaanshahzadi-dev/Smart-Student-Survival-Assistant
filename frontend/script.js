// SMART STUDENT SURVIVAL ASSISTANT

const $ = (id) => document.getElementById(id);

// --------------------------------------------------
// 1. API HELPER
// --------------------------------------------------

async function api(url, method = "GET", body = null) {
    const options = {
        method,
        headers: { "Content-Type": "application/json" }
    };

    if (body !== null) {
        options.body = JSON.stringify(body);
    }

    const response = await fetch(url, options);
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(data.error || data.message || "Something went wrong");
    }

    return data;
}

// --------------------------------------------------
// 2. EMERSON UNIVERSITY - OFFICIAL BS PROGRAM LIST
// --------------------------------------------------

const faculties = {
    "Faculty of Computer Science and Emerging Technologies": [
        { id: "bscs", name: "BS Computer Science" },
        { id: "bsit", name: "BS Information Technology" },
        { id: "bsse", name: "BS Software Engineering" },
        { id: "bsds", name: "BS Data Science" },
        { id: "bscy", name: "BS Cyber Security" },
        { id: "bsai", name: "BS Artificial Intelligence" }
    ]
};
// --------------------------------------------------
// 3. VERIFIED SEMESTER-WISE STUDY DATA
// --------------------------------------------------

// Note:
// This data contains semester-wise course titles found
// on official Emerson curriculum pages.
// Topics/revision notes are added only where prepared
// as learning material; a course title is not itself
// a complete official course outline.

const curriculum = {
    bscs: {
  1: ["Programming Fundamentals", "Discrete Structure", "Information and Communication Technology", "Functional English", "Applied Physics", "Fehm-e-Quran","Ideology and Constitution of Pakistan","General Mathematics"],

    2: [
    "Object Oriented Programming",
    "Database Systems",
    "Digital Logic Design",
    "Expository Writing",
    "Islamic Studies",
    "Pre-Mathematics II",
    "Principles of Management"
],
3: [
    "Data Structures",
    "Artificial Intelligence",
    "Information Security",
    "Computer Networks",
    "Probability & Statistics",
    "Quantitative Reasoning / Calculus"
],

4: [
    "Software Engineering",
    "Computer Organization & Assembly Language",
    "Operating Systems",
    "Advanced Database Management Systems",
    "Linear Algebra",
    "Multivariable Calculus"
],

5: [
    "Theory of Automata",
    "HCI & Computer Graphics",
    "Computer Architecture",
    "Web Technologies",
    "Technical & Business Writing",
    "Professional Practices"
],

6: [
    "Compiler Construction",
    "Parallel & Distributed Computing",
    "Web Engineering",
    "Cyber Security",
    "Advanced Programming",
    "Principles of Marketing"
],

7: [
    "Analysis of Algorithms",
    "Cloud Computing",
    "Software Testing & Quality Assurance",
    "Mobile Application Development",
    "Computer Graphics",
    "Entrepreneurship"
],

8: [
    "Final Year Project - II",
    "Object Oriented Analysis & Design",
    "Web Engineering / Elective",
    "Mobile Application Development II / Elective",
    "University Elective Language"
]
    },
bsit: {
  1: ["Programming Fundamentals", "Discrete Structure", "Information and Communication Technology", "Functional English", "Applied Physics", "Fehm-e-Quran", "General Mathematics", "Ideology and Constitution of Pakistan"],

 2: ["Object Oriented Programming", "Digital Logic Design", "Linear Algebra", "Technical and Business Writing", "Pakistan Studies", "Islamic Studies / Ethics", "Fehm-e-Quran - II", "University Elective - I"],
  3: ["Data Structures and Algorithms", "Database Systems", "Computer Organization and Assembly Language", "Probability and Statistics", "Communication Skills", "Fehm-e-Quran - III"],
  4: ["Operating Systems", "Computer Networks", "Software Engineering", "Theory of Automata", "Human Computer Interaction", "Fehm-e-Quran - IV"],
  5: ["Web Technologies", "Information Systems", "IT Elective - I", "Entrepreneurship", "Professional Practices"],
  6: ["Artificial Intelligence", "Data and Network Security", "IT Elective - II", "Cloud Computing", "University Elective - II"],
  7: ["Final Year Project - I", "IT Elective - III", "IT Elective - IV", "Technology Management"],
  8: ["Final Year Project - II", "IT Elective - V", "Internship / Capstone"]
},
// BS SOFTWARE ENGINEERING
bsse: {
1: [
    "Programming Fundamentals",
    "Discrete Mathematics",
    "Application of Information and Communication Technologies",
    "Functional English",
    "Applied Physics",
    "Ideology and Constitution of Pakistan",
    "Fehm-e-Quran"
], 2: [
        "Object Oriented Programming",
        "Database Systems",
        "Digital Logic Design",
        "Multivariable Calculus",
        "Linear Algebra"
    ],

    3: [
        "Data Structures",
        "Information Security",
        "Artificial Intelligence",
        "Computer Networks",
        "Software Engineering",
        "Probability and Statistics"
    ],

    4: [
        "Computer Organization and Assembly Language",
        "Software Design and Architecture",
        "Software Construction and Development",
        "Applied Physics",
        "Expository Writing",
        "Islamic Studies"
    ],

    5: [
        "Operating Systems",
        "Software Quality Engineering",
        "Software Requirement Engineering",
        "Domain Elective 1",
        "Domain Elective 2",
        "Introduction to Management"
    ],

    6: [
        "Software Project Management",
        "Parallel and Distributed Computing",
        "Domain Elective 3",
        "Domain Elective 4",
        "Domain Elective 5",
        "Domain Elective 6"
    ],

    7: [
        "Final Year Project - I",
        "Analysis of Algorithms",
        "Domain Elective 7",
        "Introduction to Marketing",
        "Technical and Business Writing",
        "Entrepreneurship"
    ],

    8: [
        "Final Year Project - II",
        "Ideology and Constitution of Pakistan",
        "Professional Practices",
        "Civics and Community Engagement"
    ]
},
bsai: {
    1: [
        "Programming Fundamentals",
        "Discrete Mathematics",
        "Application of Information and Communication Technologies",
        "Functional English",
        "Applied Physics",
        "Ideology and Constitution of Pakistan",
        "Fehm-e-Quran"
    ],

    2: [
        "Object Oriented Programming",
        "Digital Logic Design",
        "Linear Algebra",
        "Calculus",
        "Expository Writing",
        "Islamic Studies"
    ],

    3: [
        "Data Structures and Algorithms",
        "Database Systems",
        "Probability and Statistics",
        "Computer Organization and Assembly Language",
        "Communication Skills"
    ],

    4: [
        "Artificial Intelligence",
        "Machine Learning",
        "Computer Networks",
        "Software Engineering",
        "Multivariable Calculus"
    ],

    5: [
        "Deep Learning",
        "Operating Systems",
        "Computer Vision",
        "Natural Language Processing",
        "Human Computer Interaction"
    ],

    6: [
        "Reinforcement Learning",
        "Data Mining",
        "Big Data Analytics",
        "Cloud Computing"
    ],

    7: [
        "Final Year Project - I",
        "AI Ethics and Governance",
        "Robotics",
        "Entrepreneurship"
    ],

    8: [
        "Final Year Project - II",
        "Professional Practices",
        "Technical and Business Writing",
        "Civics and Community Engagement"
    ]
}, 
bsds: {

    1: [
        "Introduction to ICT",
        "Programming Fundamentals",
        "Discrete Structures",
        "Calculus and Analytic Geometry",
        "English Composition and Comprehension"
    ],

    2: [
        "Object Oriented Programming",
        "Database Systems",
        "Linear Algebra",
        "Probability and Statistics",
        "Communication and Presentation Skills"
    ],

    3: [
        "Data Structures and Algorithms",
        "Information Security",
        "Artificial Intelligence",
        "Digital Logic Design",
        "Differential Equations"
    ],

    4: [
        "Computer Networks",
        "Computer Organization and Assembly Language",
        "Analysis of Algorithms",
        "Introduction to Data Science",
        "Advanced Statistics"
    ],

    5: [
        "Operating Systems",
        "Data Mining",
        "Data Warehousing and Business Intelligence",
        "Machine Learning",
        "Deep Learning",
        "University Elective - I"
    ],

    6: [
        "Parallel and Distributed Computing",
        "Big Data Analytics",
        "Data Visualization",
        "Privacy Preservation",
        "Text Mining",
        "University Elective - II"
    ],

    7: [
        "Final Year Project - I",
        "Software Engineering",
        "University Elective - III",
        "Technical and Business Writing",
        "Islamic Studies / Ethics"
    ],

    8: [
        "Final Year Project - II",
        "University Elective - IV",
        "Professional Practices",
        "Pakistan Studies"
    ]

},

bscy: {

    1: [
        "Programming Fundamentals",
        "Applications of ICT",
        "Discrete Structures / Discrete Mathematics",
        "Calculus and Analytic Geometry",
        "Functional English"
    ],

    2: [
        "Object Oriented Programming",
        "Database Systems",
        "Digital Logic Design",
        "Calculus II / Multivariable Calculus",
        "Linear Algebra"
    ],

    3: [
        "Data Structures and Algorithms",
        "Artificial Intelligence",
        "Information Security",
        "Computer Organization and Assembly Language",
        "Probability and Statistics",
        "Expository Writing / Communication Skills"
    ],

    4: [
        "Introduction to Cyber Security",
        "Computer Networks",
        "Operating Systems",
        "Software Engineering",
        "Theory of Automata",
        "Pakistan Studies / Islamic Studies"
    ],

    5: [
        "Cyber Security Fundamentals",
        "Network Security",
        "Cryptography",
        "Information Assurance",
        "Design and Analysis of Algorithms",
        "Ideology and Constitution of Pakistan"
    ],

    6: [
        "Ethical Hacking / Penetration Testing",
        "Secure Software Design and Development",
        "Digital Forensics",
        "Web Security / Cloud Security",
        "Parallel and Distributed Computing",
        "Entrepreneurship"
    ],

    7: [
        "Cyber Threat Intelligence",
        "Malware Analysis / Reverse Engineering",
        "Governance, Risk and Compliance (GRC)",
        "Domain Elective - I",
        "Domain Elective - II",
        "Final Year Project - I"
    ],

    8: [
        "Final Year Project - II",
        "Internship",
        "Professional Practices",
        "Civics and Community Engagement"
    ]

},
};

// --------------------------------------------------
// 4. LEARNING MATERIAL FOR AVAILABLE SUBJECTS
// --------------------------------------------------

const learningMaterial = {

    "Programming Fundamentals": {
        topics: [
            "Introduction to Programming",
            "Algorithms and Flowcharts",
            "Structure of a C++ Program",
            "Variables and Constants",
            "Data Types and Operators",
            "Input and Output Statements",
            "If, If-Else and Nested If",
            "Switch Statements",
            "For, While and Do-While Loops",
            "Arrays",
            "Functions",
            "Structures"
        ],
        revision: [
            "A program is a set of instructions given to a computer.",
            "An algorithm is a step-by-step solution to a problem.",
            "Variables store values in memory.",
            "Data types define the kind of data a variable can store.",
            "If-else statements are used for decision making.",
            "Loops repeat a block of code.",
            "Arrays store multiple values of the same data type.",
            "Functions organize reusable blocks of code.",
            "Structures group related variables under one name."
        ]
    },

    "Applications of ICT": {
        topics: [
            "Introduction to Information and Communication Technology",
            "Computer Fundamentals",
            "Hardware and Software",
            "Input and Output Devices",
            "CPU and Memory",
            "Operating Systems",
            "Internet and Web Browsers",
            "Computer Networks",
            "Email and Online Communication",
            "Office Applications",
            "Cyber Security and Data Privacy"
        ],
        revision: [
            "ICT stands for Information and Communication Technology.",
            "Hardware means the physical parts of a computer.",
            "Software is a set of programs and instructions.",
            "CPU is the main processing unit of a computer.",
            "An operating system manages computer hardware and software.",
            "The Internet connects computers around the world.",
            "Cyber security protects systems and information from digital threats."
        ]
    },

    "Discrete Structures": {
        topics: [
            "Introduction to Discrete Mathematics",
            "Propositions and Logical Operators",
            "Truth Tables",
            "Logical Equivalence",
            "Predicates and Quantifiers",
            "Set Theory",
            "Set Operations",
            "Relations",
            "Functions",
            "Sequences and Summations",
            "Algorithms and Complexity",
            "Counting Techniques",
            "Permutations and Combinations",
            "Graph Theory",
            "Trees"
        ],
        revision: [
            "A proposition is a statement that is either true or false.",
            "AND is true when both propositions are true.",
            "OR is false only when both propositions are false.",
            "A set is a collection of distinct objects.",
            "Union combines the elements of sets.",
            "Intersection contains common elements.",
            "A relation describes a connection between elements.",
            "A function assigns each input exactly one output.",
            "A graph consists of vertices and edges."
        ]
    },

    "Functional English": {
        topics: [
            "Parts of Speech",
            "Sentence Structure",
            "Tenses",
            "Subject-Verb Agreement",
            "Reading Comprehension",
            "Skimming and Scanning",
            "Vocabulary Development",
            "Paragraph Writing",
            "Essay Writing",
            "Summary Writing",
            "Communication Skills",
            "Presentation Skills"
        ],
        revision: [
            "A noun is the name of a person, place, thing or idea.",
            "A verb expresses an action or state.",
            "Tenses show the time of an action.",
            "A paragraph develops one main idea.",
            "Skimming means reading quickly for the main idea.",
            "Scanning means searching for specific information.",
            "Communication involves sharing information and ideas."
        ]
    },

    "Ideology and Constitution of Pakistan": {
        topics: [
            "Meaning and Concept of Ideology",
            "Two Nation Theory",
            "Ideological Foundations of Pakistan",
            "Sir Syed Ahmad Khan",
            "Allama Muhammad Iqbal",
            "Quaid-e-Azam Muhammad Ali Jinnah",
            "Lahore Resolution 1940",
            "Creation of Pakistan",
            "Objectives Resolution",
            "Constitutional Development",
            "Constitution of 1973",
            "Fundamental Rights",
            "Federal System",
            "Parliament and Judiciary"
        ],
        revision: [
            "Ideology means a system of ideas and beliefs.",
            "The Two Nation Theory was an important basis of the Pakistan Movement.",
            "The Lahore Resolution was passed in 1940.",
            "Pakistan came into being in 1947.",
            "The Constitution defines the structure and powers of government.",
            "Fundamental rights protect citizens' basic freedoms."
        ]
    }
};
// =======================================
// DETAILED LEARNING CONTENT
// =======================================

const detailedLessons = {

    "Programming Fundamentals": [

        {
            title: "1. Introduction to Programming",
            definition: "Programming is the process of writing instructions that tell a computer how to perform a task.",
            explanation: "A computer cannot solve a problem by itself. A programmer writes instructions in a programming language. C++ is one example of a programming language.",
            example: "A program can take two numbers from a student and calculate their sum.",
            code: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello World!";
    return 0;
}`,
            output: "Hello World!",
            important: "Programming helps us solve problems using computers."
        },

        {
            title: "2. Algorithms and Flowcharts",
            definition: "An algorithm is a finite step-by-step procedure used to solve a problem.",
            explanation: "Before writing a program, we can plan its steps. A flowchart represents these steps using symbols.",
            example: "Algorithm to add two numbers: Start, input two numbers, calculate their sum, display the sum, End.",
            code: `#include <iostream>
using namespace std;

int main() {
    int a = 5, b = 3;
    int sum = a + b;

    cout << "Sum = " << sum;
    return 0;
}`,
            output: "Sum = 8",
            important: "An algorithm describes steps; a flowchart shows them visually."
        },

        {
            title: "3. Structure of a C++ Program",
            definition: "The structure of a C++ program is the arrangement of statements and functions required to create a program.",
            explanation: "A basic C++ program includes header files, the namespace declaration, the main function, statements and a return statement.",
            example: "The main() function is the starting point of a standard C++ program.",
            code: `#include <iostream>
using namespace std;

int main() {
    cout << "Welcome to C++";
    return 0;
}`,
            output: "Welcome to C++",
            important: "#include <iostream> allows input and output operations."
        },

        {
            title: "4. Variables and Constants",
            definition: "A variable is a named memory location used to store data. A constant stores a value that cannot be changed during program execution.",
            explanation: "Variables allow a program to store information such as age, marks and names. Constants are declared using the const keyword.",
            example: "int age = 18; declares a variable. const float pi = 3.14; declares a constant.",
            code: `#include <iostream>
using namespace std;

int main() {
    int age = 18;
    const float pi = 3.14;

    cout << age << endl;
    cout << pi;

    return 0;
}`,
            output: `18
3.14`,
            important: "Variable values can change; constant values cannot be reassigned."
        },

        {
            title: "5. Data Types and Operators",
            definition: "A data type defines what kind of value a variable can store. Operators perform operations on values.",
            explanation: "Common C++ data types include int, float, double, char and bool. Arithmetic operators include +, -, *, / and %.",
            example: "int result = 10 + 5; stores the value 15.",
            code: `#include <iostream>
using namespace std;

int main() {
    int a = 10, b = 5;

    cout << a + b << endl;
    cout << a - b << endl;
    cout << a * b;

    return 0;
}`,
            output: `15
5
50`,
            important: "Choose a data type according to the kind of information you need to store."
        },

        {
            title: "6. Input and Output Statements",
            definition: "Input means receiving data from the user, while output means displaying information.",
            explanation: "In C++, cin is commonly used to receive input and cout is used to display output.",
            example: "A program can ask the student to enter their name or marks.",
            code: `#include <iostream>
using namespace std;

int main() {
    int age;

    cout << "Enter your age: ";
    cin >> age;

    cout << "Your age is " << age;

    return 0;
}`,
            output: `Enter your age: 18
Your age is 18`,
            important: "Use cin for input and cout for output."
        },

        {
            title: "7. If, If-Else and Nested If",
            definition: "Conditional statements allow a program to make decisions based on conditions.",
            explanation: "The if statement runs code when a condition is true. The if-else statement selects between two alternatives.",
            example: "A program can check whether a student has passed or failed.",
            code: `#include <iostream>
using namespace std;

int main() {
    int marks = 65;

    if (marks >= 50) {
        cout << "Pass";
    } else {
        cout << "Fail";
    }

    return 0;
}`,
            output: "Pass",
            important: "Conditions are commonly written using comparison operators such as ==, !=, > and <."
        },

        {
            title: "8. Switch Statements",
            definition: "A switch statement selects one block of code from multiple choices.",
            explanation: "It is useful when a variable can have several fixed values. Each option is written using case.",
            example: "A menu can use switch to select an operation.",
            code: `#include <iostream>
using namespace std;

int main() {
    int choice = 2;

    switch(choice) {
        case 1:
            cout << "Add";
            break;

        case 2:
            cout << "Subtract";
            break;

        default:
            cout << "Invalid choice";
    }

    return 0;
}`,
            output: "Subtract",
            important: "The break statement prevents execution from continuing into the next case."
        },

        {
            title: "9. For, While and Do-While Loops",
            definition: "A loop repeats a block of statements while a specified condition is satisfied.",
            explanation: "C++ provides for, while and do-while loops. A for loop is useful when the number of repetitions is known.",
            example: "Display numbers from 1 to 5.",
            code: `#include <iostream>
using namespace std;

int main() {
    for(int i = 1; i <= 5; i++) {
        cout << i << endl;
    }

    return 0;
}`,
            output: `1
2
3
4
5`,
            important: "Loops reduce repeated code. Make sure the loop condition eventually becomes false."
        },

        {
            title: "10. Arrays",
            definition: "An array stores multiple values of the same data type under one variable name.",
            explanation: "Array elements are accessed through indexes. In C++, the first index is 0.",
            example: "An array can store marks of five students.",
            code: `#include <iostream>
using namespace std;

int main() {
    int marks[5] = {70, 80, 65, 90, 75};

    for(int i = 0; i < 5; i++) {
        cout << marks[i] << endl;
    }

    return 0;
}`,
            output: `70
80
65
90
75`,
            important: "Array indexing starts at zero."
        },

        {
            title: "11. Functions",
            definition: "A function is a reusable block of code designed to perform a particular task.",
            explanation: "Functions help divide a large program into smaller parts. A function can receive parameters and return a value.",
            example: "A function can calculate the sum of two numbers.",
            code: `#include <iostream>
using namespace std;

int add(int a, int b) {
    return a + b;
}

int main() {
    cout << add(4, 6);
    return 0;
}`,
            output: "10",
            important: "A function can be called whenever its task is required."
        },

        {
            title: "12. Structures",
            definition: "A structure is a user-defined data type that groups different types of related variables.",
            explanation: "A structure can store information such as a student's name, roll number and marks together.",
            example: "A Student structure can contain name, roll number and marks.",
            code: `#include <iostream>
using namespace std;

struct Student {
    int rollNo;
    float marks;
};

int main() {
    Student s1;

    s1.rollNo = 15;
    s1.marks = 85;

    cout << s1.rollNo << endl;
    cout << s1.marks;

    return 0;
}`,
            output: `15
85`,
            important: "Structures can group related data of different types."
        }

    ],
"Discrete Structure": [
    {
        title: "Introduction to Discrete Mathematics",
        definition: "Discrete Mathematics deals with separate and countable mathematical objects.",
        explanation: "It is an important subject in Computer Science. It helps students understand logic, sets, relations and mathematical structures used in computing.",
        example: "Examples include numbers, sets, statements and graphs.",
        code: "",
        output: "",
        important: "Discrete Mathematics is the foundation of many Computer Science concepts."
    },
    {
        title: "Propositions and Logic",
        definition: "A proposition is a statement that is either true or false.",
        explanation: "Propositional logic is used to study statements and their truth values.",
        example: "P: 5 is greater than 3. This proposition is True.",
        code: "",
        output: "",
        important: "A proposition must have a definite truth value."
    },
    {
        title: "Logical Operators",
        definition: "Logical operators combine or modify propositions.",
        explanation: "The main operators are AND, OR and NOT.",
        example: "P AND Q is true only when both P and Q are true.",
        code: "",
        output: "",
        important: "Learn the truth tables of AND, OR and NOT."
    },
    {
        title: "Truth Tables",
        definition: "A truth table shows the truth value of a logical expression for all possible inputs.",
        explanation: "Truth tables help us understand how logical operators work.",
        example: "For P AND Q, the result is true only when both inputs are true.",
        code: "",
        output: "",
        important: "For two propositions, there are four possible combinations."
    },
    {
        title: "Logical Equivalence",
        definition: "Two logical expressions are equivalent if they have the same truth values in every possible case.",
        explanation: "Logical equivalence is used to simplify and compare logical expressions.",
        example: "NOT (P AND Q) is equivalent to (NOT P) OR (NOT Q).",
        code: "",
        output: "",
        important: "De Morgan's laws are important for logical equivalence."
    },
    {
        title: "Predicates and Quantifiers",
        definition: "A predicate is a statement involving variables, while quantifiers describe how many values satisfy it.",
        explanation: "The universal quantifier means 'for all' and the existential quantifier means 'there exists'.",
        example: "For all x, x + 0 = x.",
        code: "",
        output: "",
        important: "Understand the symbols ∀ and ∃."
    },
    {
        title: "Sets",
        definition: "A set is a well-defined collection of distinct objects.",
        explanation: "Sets are used to organize and represent collections of elements.",
        example: "A = {1, 2, 3, 4}",
        code: "",
        output: "",
        important: "Learn set notation, subsets and universal sets."
    },
    {
        title: "Set Operations",
        definition: "Set operations combine or compare two or more sets.",
        explanation: "Important operations include union, intersection, difference and complement.",
        example: "A = {1,2}, B = {2,3}. A ∪ B = {1,2,3}.",
        code: "",
        output: "",
        important: "Practice union, intersection and difference questions."
    },
    {
        title: "Functions",
        definition: "A function assigns exactly one output to each input in its domain.",
        explanation: "Functions are used to describe relationships between two sets.",
        example: "f(x) = x + 2",
        code: "",
        output: "",
        important: "Understand domain, codomain and range."
    },
    {
        title: "Relations",
        definition: "A relation describes a connection between elements of sets.",
        explanation: "Relations can have properties such as reflexive, symmetric and transitive.",
        example: "The relation 'is equal to' is reflexive, symmetric and transitive.",
        code: "",
        output: "",
        important: "Learn the properties of relations with examples."
    },
    {
        title: "Matrices",
        definition: "A matrix is a rectangular arrangement of numbers in rows and columns.",
        explanation: "Matrices are used in mathematics and many computing applications.",
        example: "[[1, 2], [3, 4]]",
        code: "",
        output: "",
        important: "Understand matrix order, addition and multiplication."
    },
    {
        title: "Sequences and Summations",
        definition: "A sequence is an ordered list of numbers, while a summation represents their addition.",
        explanation: "Sequences and summations are used in mathematical problem solving and algorithms.",
        example: "2, 4, 6, 8, 10 is a sequence.",
        code: "",
        output: "",
        important: "Practice arithmetic sequences and summation notation."
    },
    {
        title: "Mathematical Induction",
        definition: "Mathematical induction is a method used to prove statements about positive integers.",
        explanation: "It includes a base case and an inductive step.",
        example: "First prove the statement for n = 1, then prove that if it holds for n, it holds for n + 1.",
        code: "",
        output: "",
        important: "Always show both the base case and inductive step."
    },
    {
        title: "Graph Theory",
        definition: "Graph theory studies structures consisting of vertices and edges.",
        explanation: "Graphs are used in computer networks, maps and many other computing applications.",
        example: "A computer network can be represented using vertices and edges.",
        code: "",
        output: "",
        important: "Learn vertices, edges, degree and paths."
    },
    {
        title: "Trees",
        definition: "A tree is a connected graph with no cycles.",
        explanation: "Trees are important structures in Computer Science, including file systems and data organization.",
        example: "A family tree represents relationships in a hierarchical structure.",
        code: "",
        output: "",
        important: "Understand root, parent, child and leaf nodes."
    }
],
"Information and Communication Technology": [
    {
        title: "Introduction to ICT",
        definition: "ICT stands for Information and Communication Technology.",
        explanation: "ICT includes technologies used to collect, process, store and communicate information.",
        example: "Computers, smartphones and the internet are examples of ICT.",
        code: "",
        output: "",
        important: "ICT makes communication and information sharing easier."
    },
    {
        title: "Computer Fundamentals",
        definition: "A computer is an electronic device that processes data to produce information.",
        explanation: "A computer accepts input, processes data, stores information and produces output.",
        example: "Entering marks into a computer and calculating the result.",
        code: "",
        output: "",
        important: "Understand the input, processing, output and storage cycle."
    },
    {
        title: "Hardware and Software",
        definition: "Hardware refers to physical computer components, while software consists of programs and instructions.",
        explanation: "Hardware includes the keyboard, monitor and CPU. Software includes operating systems and applications.",
        example: "Keyboard is hardware; Microsoft Word is software.",
        code: "",
        output: "",
        important: "Hardware and software work together."
    },
    {
        title: "Input and Output Devices",
        definition: "Input devices send data to a computer, while output devices present processed information.",
        explanation: "Keyboard, mouse and scanner are input devices. Monitor, printer and speakers are output devices.",
        example: "A keyboard enters text and a monitor displays it.",
        code: "",
        output: "",
        important: "Learn the functions of common input and output devices."
    },
    {
        title: "Data Storage",
        definition: "Data storage is the process of saving digital information.",
        explanation: "Storage devices include hard drives, SSDs, USB flash drives and memory cards.",
        example: "Saving a document on a USB drive.",
        code: "",
        output: "",
        important: "Understand primary and secondary storage."
    },
    {
        title: "Operating Systems",
        definition: "An operating system is system software that manages computer hardware and software resources.",
        explanation: "It provides an interface between the user and the computer.",
        example: "Windows, Linux, macOS and Android.",
        code: "",
        output: "",
        important: "Learn the main functions of an operating system."
    },
    {
        title: "Computer Networks",
        definition: "A computer network connects two or more devices to share data and resources.",
        explanation: "Networks allow computers to communicate and share files, printers and internet connections.",
        example: "Computers connected in a university computer lab.",
        code: "",
        output: "",
        important: "Understand LAN, MAN and WAN."
    },
    {
        title: "Internet and World Wide Web",
        definition: "The internet is a global network of connected computers. The World Wide Web is a system of information accessed through the internet.",
        explanation: "Users access websites and online services through web browsers.",
        example: "Opening a university website using Chrome.",
        code: "",
        output: "",
        important: "Internet and World Wide Web are related but not the same."
    },
    {
        title: "Email and Online Communication",
        definition: "Email is an electronic method of sending and receiving messages.",
        explanation: "Online communication includes email, video conferencing, instant messaging and collaborative platforms.",
        example: "Sending an assignment to a teacher through email.",
        code: "",
        output: "",
        important: "Learn email etiquette and safe online communication."
    },
    {
        title: "Cyber Security",
        definition: "Cyber security protects computers, networks and digital information from unauthorized access and threats.",
        explanation: "It includes safe passwords, software updates, privacy protection and awareness of suspicious messages.",
        example: "Using a strong, unique password for an account.",
        code: "",
        output: "",
        important: "Never share passwords or sensitive information."
    },
    {
        title: "Database Fundamentals",
        definition: "A database is an organized collection of related information.",
        explanation: "Databases help store, manage, search and update information efficiently.",
        example: "A university database stores student records.",
        code: "",
        output: "",
        important: "Understand records, fields and tables."
    },
    {
        title: "ICT Applications",
        definition: "ICT applications are uses of technology in different fields.",
        explanation: "ICT is used in education, healthcare, business, banking, communication and government services.",
        example: "Online classes and digital banking.",
        code: "",
        output: "",
        important: "Learn how ICT improves everyday activities."
    }
],
"Functional English": [
    {
        title: "Introduction to Communication",
        definition: "Communication is the process of sharing information, ideas and feelings.",
        explanation: "It involves a sender, message, receiver and feedback.",
        example: "A student asking a question from a teacher.",
        code: "",
        output: "",
        important: "Communication can be verbal and non-verbal."
    },
    {
        title: "Types of Communication",
        definition: "Communication can be divided into different types.",
        explanation: "The main types include verbal, non-verbal, written and visual communication.",
        example: "Speaking, writing an email and using gestures.",
        code: "",
        output: "",
        important: "Understand the differences between communication types."
    },
    {
        title: "Parts of Speech",
        definition: "Parts of speech are categories of words according to their grammatical functions.",
        explanation: "The eight major parts are noun, pronoun, verb, adjective, adverb, preposition, conjunction and interjection.",
        example: "Sania writes a good assignment.",
        code: "",
        output: "",
        important: "Learn all eight parts of speech with examples."
    },
    {
        title: "Sentence Structure",
        definition: "A sentence is a group of words expressing a complete thought.",
        explanation: "A basic English sentence usually follows Subject + Verb + Object.",
        example: "Students study English.",
        code: "",
        output: "",
        important: "Practice identifying subjects, verbs and objects."
    },
    {
        title: "Types of Sentences",
        definition: "Sentences are classified according to their purpose and structure.",
        explanation: "The four basic purposes are declarative, interrogative, imperative and exclamatory.",
        example: "What is your name? (Interrogative)",
        code: "",
        output: "",
        important: "Learn the four types and their punctuation."
    },
    {
        title: "Tenses",
        definition: "Tenses indicate the time of an action or event.",
        explanation: "English has three main time categories: present, past and future.",
        example: "I study. I studied. I will study.",
        code: "",
        output: "",
        important: "Practice the forms of all three tenses."
    },
    {
        title: "Vocabulary Building",
        definition: "Vocabulary means the words a person knows and uses.",
        explanation: "Vocabulary can be improved through reading, learning synonyms, antonyms and word meanings.",
        example: "Happy — Joyful (Synonyms).",
        code: "",
        output: "",
        important: "Learn new words and use them in sentences."
    },
    {
        title: "Reading Comprehension",
        definition: "Reading comprehension is the ability to understand and interpret written text.",
        explanation: "It involves identifying the main idea, supporting details and author's purpose.",
        example: "Reading a passage and answering questions about it.",
        code: "",
        output: "",
        important: "Read carefully and identify the central idea."
    },
    {
        title: "Paragraph Writing",
        definition: "A paragraph is a group of related sentences about one main idea.",
        explanation: "A good paragraph includes a topic sentence, supporting details and a concluding sentence.",
        example: "A paragraph about the importance of education.",
        code: "",
        output: "",
        important: "Keep all sentences connected to one main idea."
    },
    {
        title: "Essay Writing",
        definition: "An essay is a structured piece of writing about a particular topic.",
        explanation: "An essay usually contains an introduction, body paragraphs and conclusion.",
        example: "An essay on the role of technology in education.",
        code: "",
        output: "",
        important: "Organize ideas before writing an essay."
    },
    {
        title: "Formal and Informal Writing",
        definition: "Formal writing uses professional language, while informal writing uses a more casual style.",
        explanation: "Formal writing is common in academic and professional situations.",
        example: "A formal application to the university administration.",
        code: "",
        output: "",
        important: "Choose language according to the audience and purpose."
    },
    {
        title: "Presentation Skills",
        definition: "Presentation skills are the abilities used to communicate information to an audience.",
        explanation: "A good presentation needs clear speech, organized content and confidence.",
        example: "Presenting a university project in class.",
        code: "",
        output: "",
        important: "Practice speaking clearly and maintaining eye contact."
    }
    ],"Applied Physics": [
    {
        title: "Introduction to Physics",
        definition: "Physics is the study of matter, energy, motion and their interactions.",
        explanation: "It helps us understand natural phenomena and the working principles of technology.",
        example: "The motion of a moving car.",
        code: "",
        output: "",
        important: "Physics provides the scientific foundation for many technologies."
    },
    {
        title: "Physical Quantities and Units",
        definition: "A physical quantity is a measurable property expressed with a number and unit.",
        explanation: "Examples include length, mass, time and temperature. SI units provide a standard system of measurement.",
        example: "Length = 5 metres.",
        code: "",
        output: "",
        important: "Learn SI base quantities and their units."
    },
    {
        title: "Scalars and Vectors",
        definition: "A scalar has magnitude only, while a vector has both magnitude and direction.",
        explanation: "Mass and temperature are scalars. Displacement and velocity are vectors.",
        example: "A velocity of 20 m/s east.",
        code: "",
        output: "",
        important: "Understand magnitude and direction."
    },
    {
        title: "Motion and Kinematics",
        definition: "Kinematics is the study of motion without considering its causes.",
        explanation: "It describes displacement, speed, velocity and acceleration.",
        example: "A vehicle moving along a straight road.",
        code: "",
        output: "",
        important: "Learn the basic equations of motion."
    },
    {
        title: "Newton's Laws of Motion",
        definition: "Newton's laws explain the relationship between force and motion.",
        explanation: "The three laws describe inertia, acceleration and action-reaction.",
        example: "A ball moves when a force is applied to it.",
        code: "",
        output: "",
        important: "Understand all three laws with daily-life examples."
    },
    {
        title: "Work, Energy and Power",
        definition: "Work is done when a force causes displacement. Energy is the capacity to do work.",
        explanation: "Power is the rate at which work is done.",
        example: "Lifting a book from the floor.",
        code: "",
        output: "",
        important: "Remember W = F × d and P = W/t."
    },
    {
        title: "Momentum and Collisions",
        definition: "Momentum is the product of mass and velocity.",
        explanation: "The law of conservation of momentum states that total momentum remains constant in an isolated system.",
        example: "Two objects colliding on a smooth surface.",
        code: "",
        output: "",
        important: "Momentum = mass × velocity."
    },
    {
        title: "Circular Motion",
        definition: "Circular motion occurs when an object moves along a circular path.",
        explanation: "An object in circular motion has centripetal acceleration directed toward the centre.",
        example: "A rotating fan blade.",
        code: "",
        output: "",
        important: "Understand centripetal force and acceleration."
    },
    {
        title: "Waves and Oscillations",
        definition: "An oscillation is a repeated motion around an equilibrium position. A wave transfers energy.",
        explanation: "Waves may be mechanical or electromagnetic.",
        example: "Sound waves travelling through air.",
        code: "",
        output: "",
        important: "Learn frequency, wavelength, amplitude and time period."
    },
    {
        title: "Electric Charge and Electric Field",
        definition: "Electric charge is a basic property of matter that produces electrical interactions.",
        explanation: "Electric fields describe the force experienced by a charge in a region.",
        example: "The attraction between oppositely charged objects.",
        code: "",
        output: "",
        important: "Understand positive and negative charges."
    },
    {
        title: "Electric Current and Circuits",
        definition: "Electric current is the rate of flow of electric charge.",
        explanation: "An electric circuit provides a closed path for current to flow.",
        example: "A simple battery-powered lamp circuit.",
        code: "",
        output: "",
        important: "Learn Ohm's law: V = IR."
    },
    {
        title: "Magnetism and Electromagnetism",
        definition: "Magnetism is a physical phenomenon associated with magnetic fields.",
        explanation: "Electric currents can produce magnetic fields, forming the basis of electromagnets and motors.",
        example: "An electric motor.",
        code: "",
        output: "",
        important: "Understand magnetic fields and electromagnetic induction."
    },
    {
        title: "Optics and Light",
        definition: "Optics is the branch of physics that studies light and its behaviour.",
        explanation: "It includes reflection, refraction, lenses and image formation.",
        example: "A mirror reflecting light.",
        code: "",
        output: "",
        important: "Learn the laws of reflection and refraction."
    },
    {
        title: "Modern Physics",
        definition: "Modern physics studies physical phenomena beyond classical physics.",
        explanation: "It includes quantum physics, relativity and atomic physics.",
        example: "The photoelectric effect.",
        code: "",
        output: "",
        important: "Understand the basic ideas of quantum theory and relativity."
    }
],
"Fehm-e-Quran": [
    {
        title: "جلد اوّل — یونٹ 1: قرآنی الفاظ",
        definition: "قرآن مجید کے بنیادی عربی الفاظ اور ان کے اردو معانی۔",
        explanation: "اس یونٹ میں عام قرآنی الفاظ کو پہچاننے اور ان کے معانی سمجھنے کی مشق شامل ہے۔",
        example: "اللّٰهُ = اللہ\nرَبٌّ = پروردگار\nكِتَابٌ = کتاب\nرَسُولٌ = رسول\nيَوْمٌ = دن\nالنَّاسُ = لوگ\nالسَّمَاءُ = آسمان\nالْأَرْضُ = زمین\nالْمَاءُ = پانی\nالْحَمْدُ = تمام تعریف",
        code: "",
        output: "",
        important: "عربی لفظ پڑھیں، اس کا اردو مطلب یاد کریں اور قرآن میں اس کی پہچان کی مشق کریں۔"
    },
    {
        title: "جلد اوّل — یونٹ 2: حروف اور قرآنی الفاظ",
        definition: "قرآنی الفاظ کے ساتھ آنے والے حروف اور ان کے معانی کو سمجھنا۔",
        explanation: "اس یونٹ میں حروف کے ذریعے قرآنی الفاظ اور عبارتوں کے معنی سمجھنے کی مشق شامل ہے۔",
        example: "مِنْ = سے\nفِي = میں\nإِلَى = کی طرف\nعَلَى = پر\nبِ = کے ساتھ / سے\nلِ = کے لیے\nكَ = کی طرح\nوَ = اور\nلَا = نہیں\nإِلَّا = سوائے\nثُمَّ = پھر",
        code: "",
        output: "",
        important: "ہر عربی حرف کا مطلب اور عبارت میں اس کا استعمال پہچانیں۔"
    },
    {
        title: "جلد اوّل — یونٹ 3: الفاظ کے تعلق اور خصوصیات",
        definition: "قرآنی الفاظ کے درمیان تعلق اور ان سے بننے والی تراکیب کو سمجھنا۔",
        explanation: "اس یونٹ میں الفاظ کے باہمی تعلق، صفت و موصوف، اضافت اور دوسری قرآنی تراکیب کی مشق شامل ہے۔",
        example: "بَيْتُ اللّٰهِ = اللہ کا گھر\nرَسُولُ اللّٰهِ = اللہ کا رسول\nكِتَابُ اللّٰهِ = اللہ کی کتاب\nيَوْمُ الدِّينِ = جزا کا دن\nعَذَابٌ أَلِيمٌ = دردناک عذاب\nرَحْمَةٌ وَاسِعَةٌ = وسیع رحمت",
        code: "",
        output: "",
        important: "عربی ترکیب کے الفاظ کو الگ الگ پہچانیں اور پھر مکمل اردو معنی سمجھیں۔"
    },
    {
        title: "جلد دوم — یونٹ 4: واحد ضمائر اور متصل ضمائر",
        definition: "قرآنی عبارتوں میں واحد ضمائر اور ان کے ساتھ جڑے ہوئے الفاظ کو پہچاننا۔",
        explanation: "اس یونٹ میں واحد ضمائر اور متصل ضمائر کی مدد سے عربی عبارتوں کا مفہوم سمجھنے کی مشق شامل ہے۔",
        example: "هُوَ = وہ (مذکر)\nهِيَ = وہ (مؤنث)\nأَنْتَ = تم (مذکر)\nأَنْتِ = تم (مؤنث)\nأَنَا = میں\nكِتَابُهُ = اس کی کتاب\nكِتَابُهَا = اس کی کتاب (مؤنث)\nرَبِّي = میرا رب\nرَبُّكَ = تمہارا رب",
        code: "",
        output: "",
        important: "ضمیر کو پہچانیں اور دیکھیں کہ وہ کس شخص یا اسم کی طرف اشارہ کر رہی ہے۔"
    },
    {
        title: "جلد دوم — یونٹ 5: جمع ضمائر، اسم اشارہ اور قرآنی عبارات",
        definition: "جمع ضمائر اور اشارے کے الفاظ کو سمجھ کر قرآنی عبارتوں کا مفہوم معلوم کرنا۔",
        explanation: "اس یونٹ میں جمع ضمائر، متصل ضمائر، اسم اشارہ اور قرآنی عبارات کے معانی کی مشق شامل ہے۔",
        example: "نَحْنُ = ہم\nهُمْ = وہ سب (مذکر)\nهُنَّ = وہ سب (مؤنث)\nأَنْتُمْ = تم سب\nأَنْتُنَّ = تم سب (مؤنث)\nهٰذَا = یہ (مذکر)\nهٰذِهِ = یہ (مؤنث)\nهٰؤُلَاءِ = یہ سب\nأُولٰئِكَ = وہ سب\nكِتَابُهُمْ = ان کی کتاب\nرَبُّنَا = ہمارا رب",

        important: "واحد اور جمع ضمائر میں فرق کریں اور عربی عبارتوں کا اردو ترجمہ سمجھیں۔"
    }

],
"Ideology and Constitution of Pakistan": [
    {
        title: "Introduction to Ideology",
        definition: "Ideology refers to a set of fundamental beliefs and principles on which a nation or society is based.",
        explanation: "Ideology provides a nation with its identity, objectives and direction.",
        example: "The Ideology of Pakistan is connected with Islamic principles and the separate identity of Muslims.",
        code: "",
        output: "",
        important: "Understand the meaning of ideology, national identity and collective objectives."
    },
    {
        title: "Ideology of Pakistan",
        definition: "The Ideology of Pakistan represents the separate religious, cultural and political identity of the Muslims of the subcontinent.",
        explanation: "Muslims wanted a political system in which they could protect their beliefs, culture and political rights.",
        example: "The Two-Nation Theory was one of the ideological foundations of the Pakistan Movement.",
        code: "",
        output: "",
        important: "Learn the basic reasons and importance of the Ideology of Pakistan."
    },
    {
        title: "Two-Nation Theory",
        definition: "The Two-Nation Theory explains that Muslims and Hindus of the subcontinent had distinct religious and cultural identities.",
        explanation: "This theory provided an ideological basis for the demand for separate political rights and a political future for Muslims.",
        example: "Sir Syed Ahmad Khan and other Muslim leaders emphasized the separate identity of Muslims.",
        code: "",
        output: "",
        important: "Understand the basic principles of the Two-Nation Theory."
    },
    {
        title: "Sir Syed Ahmad Khan",
        definition: "Sir Syed Ahmad Khan was an important Muslim reformer and educational leader of the subcontinent.",
        explanation: "He promoted modern education among Muslims and encouraged educational awareness through the Aligarh Movement.",
        example: "The Muhammadan Anglo-Oriental College was established at Aligarh in 1875.",
        code: "",
        output: "",
        important: "Learn about the Aligarh Movement and Sir Syed's educational services."
    },
    {
        title: "Allama Muhammad Iqbal",
        definition: "Allama Muhammad Iqbal was a great poet, philosopher and Muslim thinker.",
        explanation: "He promoted self-awareness, unity and political consciousness among Muslims.",
        example: "In his Allahabad Address of 1930, he presented his vision for Muslim-majority areas in northwestern India.",
        code: "",
        output: "",
        important: "Understand Allama Iqbal's ideas and the importance of his Allahabad Address."
    },
    {
        title: "Quaid-e-Azam Muhammad Ali Jinnah",
        definition: "Quaid-e-Azam Muhammad Ali Jinnah was the great leader of the Pakistan Movement and the founder of Pakistan.",
        explanation: "He struggled for the political rights of Muslims and led the All-India Muslim League.",
        example: "Pakistan came into existence on 14 August 1947 under his leadership.",
        code: "",
        output: "",
        important: "Learn about Quaid-e-Azam's political struggle and leadership."
    },
    {
        title: "Pakistan Movement",
        definition: "The Pakistan Movement was the political struggle of the Muslims of the subcontinent.",
        explanation: "Its purpose was to secure political rights and a separate homeland for Muslims.",
        example: "The Lahore Resolution was passed on 23 March 1940.",
        code: "",
        output: "",
        important: "Remember the important events and historical dates of the Pakistan Movement."
    },
    {
        title: "Lahore Resolution 1940",
        definition: "The Lahore Resolution was an important historical resolution passed at the annual session of the Muslim League.",
        explanation: "It was presented in Lahore on 23 March 1940 and became an important milestone in the Pakistan Movement.",
        example: "A. K. Fazlul Huq presented the resolution.",
        code: "",
        output: "",
        important: "Learn the date, place and importance of the Lahore Resolution."
    },
    {
        title: "Creation of Pakistan 1947",
        definition: "Pakistan emerged as an independent state on 14 August 1947.",
        explanation: "Pakistan came into existence as a result of the partition of British India.",
        example: "Quaid-e-Azam became the first Governor-General of Pakistan.",
        code: "",
        output: "",
        important: "Understand the major events and leaders involved in the creation of Pakistan."
    },
    {
        title: "Constitution and Its Importance",
        definition: "A constitution is a collection of fundamental laws and principles that govern a state.",
        explanation: "It defines the powers of state institutions, citizens' rights and government responsibilities.",
        example: "Pakistan's current constitution is the Constitution of 1973.",
        code: "",
        output: "",
        important: "Understand the definition, importance and basic features of a constitution."
    },
    {
        title: "Constitutional History of Pakistan",
        definition: "The constitutional history of Pakistan consists of different constitutional periods.",
        explanation: "Pakistan adopted constitutions in 1956, 1962 and 1973.",
        example: "The Constitution of 1973 came into force on 14 August 1973.",
        code: "",
        output: "",
        important: "Remember the years and major features of all three constitutions."
    },
    {
        title: "Objectives Resolution 1949",
        definition: "The Objectives Resolution is an important document in Pakistan's constitutional and ideological history.",
        explanation: "It was passed on 12 March 1949 and discussed sovereignty, democracy, freedom, equality and Islamic principles.",
        example: "Liaquat Ali Khan presented the Objectives Resolution.",
        code: "",
        output: "",
        important: "Learn its date, background and major points."
    },
    {
        title: "Fundamental Rights",
        definition: "Fundamental rights are basic rights guaranteed to citizens under the Constitution.",
        explanation: "They include human dignity, equality before law, freedom of expression and religious freedom, subject to constitutional provisions.",
        example: "Article 25 of the Constitution of Pakistan deals with equality of citizens.",
        code: "",
        output: "",
        important: "Study fundamental rights and their relevant constitutional articles."
    },
    {
        title: "Structure of Government",
        definition: "The structure of government consists of different institutions and their powers.",
        explanation: "The three main organs of the state are the Legislature, Executive and Judiciary.",
        example: "The Parliament makes laws, the Executive implements laws and the Judiciary interprets laws.",
        code: "",
        output: "",
        important: "Understand the functions of the three main organs of government."
    }
],
"Zero Mathematics": [
    {
        title: "Chapter 0: Mathematics in Emerging Technologies",
        definition: "Mathematics is the foundation of many modern and emerging technologies.",
        explanation: "Mathematics plays an important role in Artificial Intelligence, Machine Learning, Data Science, Robotics, Cybersecurity and Computer Graphics. Mathematical concepts help computers process information, recognize patterns and solve complex problems.",
        example: "Artificial Intelligence uses probability, statistics, algebra and matrices to train machine learning models.",
        code: "",
        output: "",
        important: "Topics: Role of Mathematics in Computer Science, Artificial Intelligence, Machine Learning, Data Science, Robotics and Cryptography."
    },
    {
        title: "Chapter 1: Introduction to Number Systems",
        definition: "A number system is a method of representing numbers using specific digits and symbols.",
        explanation: "Number systems are important in computing because computers process information using binary numbers. The main number systems are Decimal (Base 10), Binary (Base 2), Octal (Base 8) and Hexadecimal (Base 16). Students learn number representation and conversions between these systems.",
        example: "Decimal 10 = Binary 1010 = Octal 12 = Hexadecimal A.",
        code: "",
        output: "",
        important: "Topics: Decimal, Binary, Octal, Hexadecimal, Base and Number System Conversions."
    },
    {
        title: "Chapter 2: Foundations of Discrete Mathematics",
        definition: "Discrete Mathematics is the study of mathematical structures that are separate and countable.",
        explanation: "It provides the mathematical foundation of computer science. It includes sets, logic, propositions, truth tables, relations, functions and basic counting principles. These concepts help in programming, algorithms and problem-solving.",
        example: "If A = {1, 2, 3} and B = {3, 4, 5}, then A intersection B = {3}.",
        code: "",
        output: "",
        important: "Topics: Sets, Set Operations, Propositions, Logical Operators, Truth Tables, Relations, Functions and Counting Principles."
    },
    {
        title: "Chapter 3: Matrices and Linear Algebra",
        definition: "Linear Algebra is a branch of mathematics that studies vectors, matrices and linear equations.",
        explanation: "A matrix is a rectangular arrangement of numbers in rows and columns. Matrix operations are used in computer graphics, artificial intelligence, data science and scientific calculations.",
        example: "A = [[1, 2], [3, 4]] is a matrix with 2 rows and 2 columns.",
        code: "",
        output: "",
        important: "Topics: Introduction to Matrices, Order of Matrices, Matrix Addition, Subtraction, Multiplication, Determinants and Systems of Linear Equations."
    },
    {
        title: "Chapter 4: Algebraic Solutions of Quadratic Equations",
        definition: "A quadratic equation is an algebraic equation in which the highest power of the variable is two.",
        explanation: "Quadratic equations can be solved using factorization, completing the square and the quadratic formula. The discriminant helps determine the nature of the roots.",
        example: "x² - 5x + 6 = 0. By factorization, (x - 2)(x - 3) = 0. Therefore, x = 2 or x = 3.",
        code: "",
        output: "",
        important: "Topics: Standard Form, Factorization, Completing the Square, Quadratic Formula, Discriminant and Nature of Roots."
    },
    {
        title: "Chapter 5: Sequences and Series in Algebra and Analysis",
        definition: "A sequence is an ordered list of numbers, while a series is the sum of the terms of a sequence.",
        explanation: "Sequences and series are used to understand patterns and mathematical relationships. Arithmetic sequences have a common difference, while geometric sequences have a common ratio.",
        example: "Arithmetic sequence: 2, 4, 6, 8, 10. The common difference is 2.",
        code: "",
        output: "",
        important: "Topics: Number Patterns, Sequences, Series, Arithmetic Progression, Geometric Progression, Common Difference, Common Ratio and Summation."
    },
    {
        title: "Chapter 6: Probability and Statistics",
        definition: "Probability measures the chance of an event occurring, while Statistics deals with collecting, organizing, analyzing and interpreting data.",
        explanation: "Probability and Statistics are used in data science, research, artificial intelligence and decision-making. Students learn how to calculate probabilities and understand data using statistical methods.",
        example: "When a fair coin is tossed, the probability of getting heads is 1/2.",
        code: "",
        output: "",
        important: "Topics: Experiments, Outcomes, Events, Sample Space, Probability, Data Collection, Mean, Median, Mode and Basic Data Interpretation."
    },
    {
        title: "Chapter 7: Foundations of Induction and the Binomial Formula",
        definition: "Mathematical Induction is a method of proving mathematical statements, while the Binomial Formula is used to expand powers of a binomial expression.",
        explanation: "Mathematical induction generally involves a base case and an inductive step. The binomial formula helps expand expressions containing two terms raised to a power.",
        example: "(a + b)² = a² + 2ab + b².",
        code: "",
        output: "",
        important: "Topics: Principle of Mathematical Induction, Base Case, Inductive Hypothesis, Inductive Step, Factorials, Binomial Coefficients and Binomial Theorem."
    },
    {
        title: "Chapter 8: Building Blocks of Trigonometry",
        definition: "Trigonometry is the branch of mathematics that studies relationships between the sides and angles of triangles.",
        explanation: "Trigonometry is useful in engineering, computer graphics, physics and navigation. The three basic trigonometric ratios are sine, cosine and tangent. Students also learn angles, radians and important identities.",
        example: "In a right-angled triangle, sin θ = Opposite Side / Hypotenuse.",
        code: "",
        output: "",
        important: "Topics: Angles, Degrees, Radians, Right-Angled Triangles, Sine, Cosine, Tangent, Standard Angles and Basic Trigonometric Identities."
    }

],"Object Oriented Programming": [
    {
        title: "Introduction to Object Oriented Programming",
        definition: "Object Oriented Programming (OOP) is a programming approach based on classes and objects.",
        explanation: "OOP organizes programs into reusable structures. It represents real-world entities through objects containing data and functions.",
        example: "A Student object can contain a name, roll number and marks.",
        code: "#include <iostream>\nusing namespace std;\nclass Student {\npublic:\n    string name;\n};\nint main() {\n    Student s1;\n    s1.name = \"Ali\";\n    cout << s1.name;\n    return 0;\n}",
        output: "Ali",
        important: "Classes and objects are the foundation of OOP."
    },
    {
        title: "Classes and Objects",
        definition: "A class is a blueprint, while an object is an instance of that class.",
        explanation: "A class defines data members and member functions. Objects use these members.",
        example: "Car is a class, while a particular car is an object.",
        code: "#include <iostream>\nusing namespace std;\nclass Car {\npublic:\n    string brand;\n};\nint main() {\n    Car c1;\n    c1.brand = \"Toyota\";\n    cout << c1.brand;\n    return 0;\n}",
        output: "Toyota",
        important: "One class can create multiple objects."
    },
    {
        title: "Access Specifiers",
        definition: "Access specifiers control the visibility of class members.",
        explanation: "Public members can be accessed outside the class, while private members are accessible within the class.",
        example: "A private bank balance can be accessed through a public function.",
        code: "",
        output: "",
        important: "Understand public, private and protected."
    },
    {
        title: "Constructors",
        definition: "A constructor is a special member function that runs automatically when an object is created.",
        explanation: "It initializes the data members of an object and has the same name as the class.",
        example: "A Student constructor initializes a student's name.",
        code: "#include <iostream>\nusing namespace std;\nclass Student {\npublic:\n    Student() {\n        cout << \"Object Created\";\n    }\n};\nint main() {\n    Student s1;\n    return 0;\n}",
        output: "Object Created",
        important: "A constructor has no return type."
    },
    {
        title: "Destructors",
        definition: "A destructor is a special member function called automatically when an object is destroyed.",
        explanation: "It is commonly used to release resources held by an object. Its name begins with a tilde.",
        example: "A destructor can display a message when an object is destroyed.",
        code: "#include <iostream>\nusing namespace std;\nclass Student {\npublic:\n    ~Student() {\n        cout << \"Object Destroyed\";\n    }\n};\nint main() {\n    Student s1;\n    return 0;\n}",
        output: "Object Destroyed",
        important: "A destructor has no return type and takes no parameters."
    },
    {
        title: "Encapsulation",
        definition: "Encapsulation combines data and functions inside a class and controls access to that data.",
        explanation: "Private data members can be protected and accessed through public member functions.",
        example: "A bank account class can keep its balance private.",
        code: "",
        output: "",
        important: "Encapsulation supports data protection."
    },
    {
        title: "Inheritance",
        definition: "Inheritance allows one class to acquire properties and functions from another class.",
        explanation: "It promotes code reuse. The existing class is called the base class and the new class is called the derived class.",
        example: "A Student class can inherit common features from a Person class.",
        code: "#include <iostream>\nusing namespace std;\nclass Person {\npublic:\n    void show() {\n        cout << \"Person\";\n    }\n};\nclass Student : public Person {};\nint main() {\n    Student s;\n    s.show();\n    return 0;\n}",
        output: "Person",
        important: "Understand base and derived classes."
    },
    {
        title: "Polymorphism",
        definition: "Polymorphism means one interface can have different forms of behavior.",
        explanation: "Function overloading and function overriding are important examples of polymorphism in C++.",
        example: "The same function name can work with different parameters.",
        code: "",
        output: "",
        important: "Learn compile-time and run-time polymorphism."
    },
    {
        title: "Function and Operator Overloading",
        definition: "Overloading allows functions or operators to work with different types or numbers of operands.",
        explanation: "Function overloading uses the same function name with different parameter lists. Operator overloading defines operator behavior for user-defined types.",
        example: "A class can define how the + operator works for its objects.",
        code: "",
        output: "",
        important: "Understand function overloading before operator overloading."
    },
    {
        title: "File Handling in C++",
        definition: "File handling allows a program to store and retrieve information from files.",
        explanation: "C++ provides file stream classes such as ofstream, ifstream and fstream.",
        example: "Writing a student's name into a text file.",
        code: "#include <iostream>\n#include <fstream>\nusing namespace std;\nint main() {\n    ofstream file(\"student.txt\");\n    file << \"Ali\";\n    file.close();\n    cout << \"Data Saved\";\n    return 0;\n}",
        output: "Data Saved",
        important: "Learn opening, reading, writing and closing files."
    }
],
"Database Systems": [
    {
        title: "Introduction to Database Systems",
        definition: "A database is an organized collection of related data.",
        explanation: "Database systems help us store, manage, retrieve, and update information efficiently.",
        example: "A university database stores student names, roll numbers, courses, and marks.",
        code: "",
        output: "",
        important: "A database stores organized information."
    },
    {
        title: "Data and Information",
        definition: "Data consists of raw facts, while information is processed and meaningful data.",
        explanation: "For example, individual student marks are data. Their calculated average is information.",
        example: "Marks: 70, 80, 90. Average: 80.",
        code: "",
        output: "",
        important: "Data becomes information after processing."
    },
    {
        title: "Types of Databases",
        definition: "Databases can be classified according to how they store and organize data.",
        explanation: "Common types include relational, hierarchical, network, and NoSQL databases.",
        example: "MySQL is a relational database system.",
        code: "",
        output: "",
        important: "Different databases are designed for different needs."
    },
    {
        title: "Database Management System (DBMS)",
        definition: "A DBMS is software used to create, manage, and access databases.",
        explanation: "It allows users to insert, update, delete, and retrieve data.",
        example: "MySQL, Oracle, Microsoft SQL Server, and PostgreSQL.",
        code: "",
        output: "",
        important: "DBMS acts as an interface between users and databases."
    },
    {
        title: "Relational Database Model",
        definition: "A relational database organizes data into tables containing rows and columns.",
        explanation: "Each table represents an entity, while rows represent records and columns represent attributes.",
        example: "A Student table may contain StudentID, Name, and Department.",
        code: "",
        output: "",
        important: "Relational databases organize data in tables."
    },
    {
        title: "Primary Key and Foreign Key",
        definition: "A primary key uniquely identifies each record, while a foreign key connects related tables.",
        explanation: "Primary keys cannot contain duplicate values. Foreign keys establish relationships between tables.",
        example: "StudentID can be a primary key in Students and a foreign key in Enrollments.",
        code: "",
        output: "",
        important: "Keys help identify records and connect tables."
    },
    {
        title: "Introduction to SQL",
        definition: "SQL stands for Structured Query Language.",
        explanation: "SQL is used to communicate with relational databases and perform operations on data.",
        example: "SELECT * FROM Students;",
        code: "",
        output: "",
        important: "SQL is widely used for relational database management."
    },
    {
        title: "SQL Commands",
        definition: "SQL commands are instructions used to work with databases.",
        explanation: "DDL defines database structures, DML manipulates data, DQL retrieves data, and DCL controls permissions.",
        example: "CREATE TABLE Students (ID INT, Name VARCHAR(50));",
        code: "",
        output: "",
        important: "Common commands include CREATE, INSERT, SELECT, UPDATE, and DELETE."
    },
    {
        title: "Database Normalization",
        definition: "Normalization is the process of organizing data to reduce duplication.",
        explanation: "It divides data into related tables and helps maintain consistency. Common normal forms include 1NF, 2NF, and 3NF.",
        example: "Instead of repeating department details for every student, store department information in a separate table.",
        code: "",
        output: "",
        important: "Normalization reduces data redundancy."
    },
    {
        title: "Database Security and Backup",
        definition: "Database security protects stored information from unauthorized access.",
        explanation: "Security includes authentication, permissions, and access control. Backups help recover data if it is lost.",
        example: "A university restricts student records so only authorized staff can update marks.",
        code: "",
        output: "",
        important: "Security protects data, and backups support recovery."
    }
],
"Digital Logic Design": [
    {
        title: "Introduction to Digital Logic",
        definition: "Digital Logic Design is the study of digital circuits that process binary information.",
        explanation: "Digital systems use two basic values, 0 and 1, to perform operations and make decisions.",
        example: "Computers, calculators, and digital watches use digital logic.",
        code: "",
        output: "",
        important: "Digital systems work with binary values 0 and 1."
    },
    {
        title: "Number Systems",
        definition: "A number system is a method of representing numbers using specific symbols.",
        explanation: "Common number systems include decimal, binary, octal, and hexadecimal.",
        example: "Decimal 10 = Binary 1010.",
        code: "",
        output: "",
        important: "Binary uses base 2, decimal uses base 10, octal uses base 8, and hexadecimal uses base 16."
    },
    {
        title: "Binary Arithmetic",
        definition: "Binary arithmetic is the process of performing mathematical operations using binary numbers.",
        explanation: "Binary arithmetic includes addition, subtraction, multiplication, and division.",
        example: "Binary addition: 101 + 010 = 111.",
        code: "",
        output: "",
        important: "Binary addition follows rules similar to decimal addition."
    },
    {
        title: "Logic Gates",
        definition: "Logic gates are electronic circuits that perform logical operations on binary inputs.",
        explanation: "The basic logic gates are AND, OR, and NOT. Other gates include NAND, NOR, XOR, and XNOR.",
        example: "An AND gate produces output 1 only when both inputs are 1.",
        code: "",
        output: "",
        important: "Logic gates are the basic building blocks of digital circuits."
    },
    {
        title: "Boolean Algebra",
        definition: "Boolean algebra is a mathematical system that deals with binary variables and logical operations.",
        explanation: "It uses values 0 and 1 and operations such as AND, OR, and NOT.",
        example: "A + 0 = A is one of the Boolean algebra laws.",
        code: "",
        output: "",
        important: "Boolean algebra is used to simplify digital logic expressions."
    },
    {
        title: "Boolean Expressions",
        definition: "A Boolean expression is a logical expression formed using binary variables and operators.",
        explanation: "Boolean expressions describe the behavior of digital circuits and can be simplified using Boolean laws.",
        example: "Y = A.B + C",
        code: "",
        output: "",
        important: "Boolean expressions represent logical circuit operations."
    },
    {
        title: "Karnaugh Maps (K-Maps)",
        definition: "A Karnaugh Map is a graphical method used to simplify Boolean expressions.",
        explanation: "It arranges truth table outputs in a special grid so adjacent 1s or 0s can be grouped.",
        example: "A four-variable K-Map contains 16 cells.",
        code: "",
        output: "",
        important: "K-Maps help reduce the complexity of digital circuits."
    },
    {
        title: "Combinational Circuits",
        definition: "A combinational circuit is a digital circuit whose output depends only on its current inputs.",
        explanation: "These circuits do not store previous input values. Examples include adders, subtractors, multiplexers, and decoders.",
        example: "A half adder adds two binary bits and produces sum and carry.",
        code: "",
        output: "",
        important: "Combinational circuits have no memory."
    },
    {
        title: "Sequential Circuits",
        definition: "A sequential circuit is a digital circuit whose output depends on current inputs and previous states.",
        explanation: "These circuits use memory elements to store information. Their operation may depend on a clock signal.",
        example: "Counters and registers are examples of sequential circuits.",
        code: "",
        output: "",
        important: "Sequential circuits have memory."
    },
    {
        title: "Flip-Flops and Registers",
        definition: "A flip-flop is a digital memory element that stores one bit of information.",
        explanation: "Common flip-flops include SR, JK, D, and T types. Registers combine multiple flip-flops to store binary data.",
        example: "An 8-bit register can store 8 bits of data.",
        code: "",
        output: "",
        important: "Flip-flops store bits, while registers store groups of bits."
    }
],
"Expository Writing": [
    {
        title: "Introduction to Expository Writing",
        definition: "Expository writing is a type of writing that explains, describes, or provides information about a topic.",
        explanation: "Its main purpose is to inform readers clearly and objectively. It uses facts, examples, and logical explanations.",
        example: "An essay explaining the importance of education is expository writing.",
        code: "",
        output: "",
        important: "The main purpose of expository writing is to inform and explain."
    },
    {
        title: "Types of Writing",
        definition: "Types of writing are different methods used to communicate ideas and information.",
        explanation: "The four common types are descriptive, narrative, expository, and persuasive writing.",
        example: "A story is narrative writing, while an article explaining climate change is expository writing.",
        code: "",
        output: "",
        important: "Each type of writing has a different purpose."
    },
    {
        title: "Paragraph Structure",
        definition: "A paragraph is a group of related sentences that develop one main idea.",
        explanation: "A well-organized paragraph usually contains a topic sentence, supporting details, and a concluding sentence.",
        example: "A paragraph about education begins with its importance, explains its benefits, and ends with a concluding thought.",
        code: "",
        output: "",
        important: "A paragraph should focus on one central idea."
    },
    {
        title: "Topic Sentence and Supporting Details",
        definition: "A topic sentence introduces the main idea of a paragraph, while supporting details explain it.",
        explanation: "Supporting details may include facts, examples, reasons, and explanations.",
        example: "Topic sentence: Reading improves knowledge. Supporting detail: Books introduce readers to new ideas and information.",
        code: "",
        output: "",
        important: "Every supporting detail should relate to the topic sentence."
    },
    {
        title: "Essay Structure",
        definition: "An essay is a structured piece of writing that discusses a particular topic.",
        explanation: "A standard academic essay contains three main parts: introduction, body paragraphs, and conclusion.",
        example: "An essay on technology may introduce the topic, discuss its benefits and challenges, and conclude with a summary.",
        code: "",
        output: "",
        important: "A good essay has a clear beginning, middle, and ending."
    },
    {
        title: "Thesis Statement",
        definition: "A thesis statement is a sentence that presents the central idea or main argument of an essay.",
        explanation: "It usually appears near the end of the introduction and guides the direction of the essay.",
        example: "Technology improves education by making learning more accessible, interactive, and flexible.",
        code: "",
        output: "",
        important: "A thesis statement should be clear, focused, and specific."
    },
    {
        title: "Writing Process",
        definition: "The writing process is a series of steps followed to produce effective written work.",
        explanation: "The main stages are prewriting, drafting, revising, editing, and publishing.",
        example: "Before writing an essay, a student brainstorms ideas, prepares an outline, writes a draft, and corrects mistakes.",
        code: "",
        output: "",
        important: "Planning and revision improve writing quality."
    },
    {
        title: "Coherence and Cohesion",
        definition: "Coherence means that ideas are logically organized, while cohesion means that sentences are connected smoothly.",
        explanation: "Transition words and linking expressions help connect ideas and make writing easier to understand.",
        example: "Words such as however, therefore, furthermore, and in addition connect ideas.",
        code: "",
        output: "",
        important: "Coherence and cohesion make writing clear and organized."
    },
    {
        title: "Summarizing and Paraphrasing",
        definition: "Summarizing means presenting the main ideas briefly, while paraphrasing means expressing information in your own words.",
        explanation: "Both skills help students understand information and avoid copying original text. The original source should still be acknowledged when required.",
        example: "Original idea: Regular exercise supports good health. Paraphrase: Exercising regularly helps people maintain their health.",
        code: "",
        output: "",
        important: "Use your own words while preserving the original meaning."
    },
    {
        title: "Academic Writing Skills",
        definition: "Academic writing is a formal style of writing used in educational and research settings.",
        explanation: "It requires clear language, logical organization, correct grammar, evidence, and appropriate referencing.",
        example: "Research reports, assignments, academic essays, and research papers are forms of academic writing.",
        code: "",
        output: "",
        important: "Academic writing should be formal, clear, accurate, and evidence-based."
    }
],
"Islamic Studies": [
    {
        title: "Introduction to Islamic Studies",
        definition: "Islamic Studies is the study of Islamic beliefs, teachings, history, and practices.",
        explanation: "It helps students understand Islam as a religion and a complete way of life based on the Quran and Sunnah.",
        example: "Studying Islamic teachings about honesty, kindness, and justice.",
        code: "",
        output: "",
        important: "Islam teaches faith, worship, good character, and responsibility."
    },
    {
        title: "Basic Beliefs of Islam",
        definition: "The basic beliefs of Islam are known as the articles of faith.",
        explanation: "Muslims believe in Allah, angels, revealed books, prophets, the Day of Judgment, and divine decree.",
        example: "Belief in Allah as the One God is the foundation of Islamic faith.",
        code: "",
        output: "",
        important: "The six articles of faith form the foundation of Islamic belief."
    },
    {
        title: "The Five Pillars of Islam",
        definition: "The Five Pillars are the main acts of worship and practice in Islam.",
        explanation: "They are Shahadah, Salah, Zakat, Sawm, and Hajj.",
        example: "Muslims perform Salah five times a day.",
        code: "",
        output: "",
        important: "The Five Pillars guide the religious practices of Muslims."
    },
    {
        title: "The Holy Quran",
        definition: "The Holy Quran is the sacred book of Islam, revealed to Prophet Muhammad ﷺ.",
        explanation: "It provides guidance about faith, worship, morality, justice, and human life.",
        example: "Surah Al-Fatihah teaches praise, worship, and seeking guidance from Allah.",
        code: "",
        output: "",
        important: "The Quran is the primary source of Islamic guidance."
    },
    {
        title: "Hadith and Sunnah",
        definition: "Hadith refers to the reported sayings, actions, and approvals of Prophet Muhammad ﷺ. Sunnah refers to his way and practice.",
        explanation: "Hadith and Sunnah help Muslims understand and apply the teachings of the Quran.",
        example: "The Prophet's teachings about kindness and helping others.",
        code: "",
        output: "",
        important: "Hadith and Sunnah are important sources of Islamic guidance."
    },
    {
        title: "Life of Prophet Muhammad ﷺ",
        definition: "Seerah is the study of the life, character, and teachings of Prophet Muhammad ﷺ.",
        explanation: "His life provides examples of patience, honesty, mercy, leadership, and justice.",
        example: "The Prophet ﷺ was known as Al-Amin because of his honesty and trustworthiness.",
        code: "",
        output: "",
        important: "The Seerah provides a practical model of excellent character."
    },
    {
        title: "Islamic Moral Values",
        definition: "Islamic moral values are principles that guide good behavior and character.",
        explanation: "Important values include honesty, patience, kindness, forgiveness, modesty, and justice.",
        example: "Returning something that belongs to another person demonstrates honesty.",
        code: "",
        output: "",
        important: "Good character is an important part of Islamic teachings."
    },
    {
        title: "Rights and Responsibilities in Islam",
        definition: "Islam recognizes the rights and responsibilities of individuals and society.",
        explanation: "These include the rights of parents, children, neighbors, relatives, and other members of society.",
        example: "Respecting parents and treating neighbors kindly.",
        code: "",
        output: "",
        important: "Islam emphasizes fulfilling the rights of others."
    },
    {
        title: "Islamic Social System",
        definition: "The Islamic social system is based on principles of equality, justice, cooperation, and mutual respect.",
        explanation: "It encourages family values, social welfare, community support, and care for people in need.",
        example: "Zakat helps support eligible people in need.",
        code: "",
        output: "",
        important: "Islam promotes a just, caring, and responsible society."
    },
    {
        title: "Islam and Modern Challenges",
        definition: "Islam and modern challenges examines how Islamic principles relate to contemporary issues.",
        explanation: "Topics may include education, technology, environmental responsibility, human rights, and ethical behavior.",
        example: "Using technology responsibly and respecting other people's privacy.",
        code: "",
        output: "",
        important: "Islamic principles provide ethical guidance for modern life."
    }
],
"Pre-Mathematics II": [
    {
        title: "Introduction to Functions",
        definition: "A function is a relation that assigns exactly one output to each input.",
        explanation: "Functions describe relationships between variables and are commonly written as f(x).",
        example: "If f(x) = 2x + 3, then f(2) = 7.",
        code: "",
        output: "",
        important: "Every input in a function has exactly one output."
    },
    {
        title: "Types of Functions",
        definition: "Functions can be classified into different types according to their behavior.",
        explanation: "Common types include constant, linear, quadratic, polynomial, rational, exponential, and logarithmic functions.",
        example: "f(x) = x² is a quadratic function.",
        code: "",
        output: "",
        important: "Different functions represent different mathematical relationships."
    },
    {
        title: "Domain and Range",
        definition: "The domain is the set of all allowed input values, while the range is the set of all possible output values.",
        explanation: "To find the domain, identify which inputs are valid. The range describes the outputs produced by those inputs.",
        example: "For f(x) = x² over real numbers, the domain is all real numbers and the range is y ≥ 0.",
        code: "",
        output: "",
        important: "Domain represents inputs; range represents outputs."
    },
    {
        title: "Limits and Continuity",
        definition: "A limit describes the value a function approaches as its input approaches a particular point.",
        explanation: "Continuity means a function has no break, jump, or hole at the point being considered.",
        example: "For f(x) = x + 2, the limit as x approaches 3 is 5.",
        code: "",
        output: "",
        important: "Limits are a foundation of calculus."
    },
    {
        title: "Introduction to Differentiation",
        definition: "Differentiation is the mathematical process of finding the derivative of a function.",
        explanation: "A derivative measures the instantaneous rate of change of a function.",
        example: "If f(x) = x², then f'(x) = 2x.",
        code: "",
        output: "",
        important: "A derivative represents the rate of change."
    },
    {
        title: "Rules of Differentiation",
        definition: "Differentiation rules are formulas used to calculate derivatives efficiently.",
        explanation: "Important rules include the power rule, product rule, quotient rule, and chain rule.",
        example: "Power rule: If f(x) = x³, then f'(x) = 3x².",
        code: "",
        output: "",
        important: "Learn the power, product, quotient, and chain rules."
    },
    {
        title: "Applications of Derivatives",
        definition: "Applications of derivatives use rates of change to solve practical mathematical problems.",
        explanation: "Derivatives are used to study slopes, velocity, acceleration, maximum values, and minimum values.",
        example: "The derivative of a position function can represent velocity.",
        code: "",
        output: "",
        important: "Derivatives help solve optimization and motion problems."
    },
    {
        title: "Introduction to Integration",
        definition: "Integration is a mathematical process used to find antiderivatives and accumulated quantities.",
        explanation: "It is closely related to differentiation and is used to calculate areas under curves.",
        example: "The integral of 2x is x² + C.",
        code: "",
        output: "",
        important: "Integration is the reverse process of differentiation, up to a constant."
    },
    {
        title: "Definite and Indefinite Integrals",
        definition: "An indefinite integral gives a family of antiderivatives, while a definite integral gives a numerical value over an interval.",
        explanation: "An indefinite integral includes a constant of integration. A definite integral has upper and lower limits.",
        example: "∫ 2x dx = x² + C; ∫ from 0 to 2 of 2x dx = 4.",
        code: "",
        output: "",
        important: "Definite integrals are commonly used to calculate area and accumulation."
    },
    {
        title: "Applications of Integration",
        definition: "Applications of integration use integrals to calculate areas, volumes, and accumulated quantities.",
        explanation: "Integration is useful in physics, engineering, economics, and computer science.",
        example: "The area under a velocity-time graph represents displacement when velocity is integrated over time.",
        code: "",
        output: "",
        important: "Integration connects mathematical calculations with real-world applications."
    }
],
"Principles of Management": [
    {
        title: "Introduction to Management",
        definition: "Management is the process of planning, organizing, leading, and controlling resources to achieve organizational goals.",
        explanation: "Managers coordinate people, time, money, and other resources to complete tasks effectively and efficiently.",
        example: "A university administrator manages teachers, classrooms, schedules, and student activities.",
        code: "",
        output: "",
        important: "Management helps organizations achieve their goals."
    },
    {
        title: "Functions of Management",
        definition: "The functions of management are the main activities performed by managers.",
        explanation: "The four basic functions are planning, organizing, leading, and controlling.",
        example: "A manager plans a project, assigns tasks, guides employees, and checks the results.",
        code: "",
        output: "",
        important: "Planning, organizing, leading, and controlling are the four basic functions."
    },
    {
        title: "Planning and Decision Making",
        definition: "Planning means deciding in advance what needs to be done and how to do it.",
        explanation: "Decision making involves selecting the best option from available alternatives to achieve a goal.",
        example: "A company plans its yearly budget and chooses the most suitable marketing strategy.",
        code: "",
        output: "",
        important: "Planning provides direction and decision making selects suitable actions."
    },
    {
        title: "Organizational Structure",
        definition: "Organizational structure defines how jobs, responsibilities, and authority are arranged.",
        explanation: "It explains reporting relationships and how different departments work together.",
        example: "A company may have departments for finance, marketing, human resources, and IT.",
        code: "",
        output: "",
        important: "A clear structure defines roles and responsibilities."
    },
    {
        title: "Leadership and Management",
        definition: "Leadership is the ability to guide and influence people toward a common goal.",
        explanation: "Effective leaders communicate clearly, motivate employees, solve problems, and encourage teamwork.",
        example: "A team leader guides members to complete a university project.",
        code: "",
        output: "",
        important: "Leadership motivates people and provides direction."
    },
    {
        title: "Motivation in Organizations",
        definition: "Motivation is the process of encouraging people to work toward specific goals.",
        explanation: "Employees may be motivated by recognition, rewards, personal growth, responsibility, and a positive work environment.",
        example: "An organization rewards employees for completing projects successfully.",
        code: "",
        output: "",
        important: "Motivation can improve employee performance and satisfaction."
    },
    {
        title: "Communication in Management",
        definition: "Communication is the process of sharing information, ideas, and instructions.",
        explanation: "Effective communication helps managers coordinate activities, reduce misunderstandings, and build teamwork.",
        example: "A manager explains project responsibilities during a team meeting.",
        code: "",
        output: "",
        important: "Clear communication supports successful management."
    },
    {
        title: "Human Resource Management",
        definition: "Human Resource Management (HRM) is the process of managing people within an organization.",
        explanation: "HRM includes recruitment, selection, training, performance evaluation, and employee development.",
        example: "A company recruits a software developer and provides professional training.",
        code: "",
        output: "",
        important: "HRM helps organizations recruit and develop employees."
    },
    {
        title: "Teamwork and Conflict Management",
        definition: "Teamwork means people working together to achieve a shared objective.",
        explanation: "Conflict management involves identifying disagreements and resolving them through communication and cooperation.",
        example: "Four students divide project tasks and discuss differences to complete their assignment.",
        code: "",
        output: "",
        important: "Teamwork and conflict resolution improve collaboration."
    },
    {
        title: "Controlling and Organizational Performance",
        definition: "Controlling is the management function of measuring performance and correcting problems.",
        explanation: "Managers compare actual results with planned goals and take corrective action when needed.",
        example: "A manager reviews monthly sales and changes the strategy if targets are not achieved.",
        code: "",
        output: "",
        important: "Controlling ensures that organizational activities remain aligned with goals."
    }
],
"Data Structures": [
    {
        title: "Introduction to Data Structures",
        definition: "A data structure is a way of organizing and storing data so it can be accessed and modified efficiently.",
        explanation: "Data structures help programmers manage large amounts of data. They are commonly divided into linear and non-linear structures.",
        example: "Arrays, linked lists, stacks, queues, trees, and graphs.",
        code: "",
        output: "",
        important: "Choosing the right data structure improves program efficiency."
    },
    {
        title: "Types of Data Structures",
        definition: "Data structures are different methods of organizing data.",
        explanation: "Linear structures arrange elements sequentially, while non-linear structures organize elements hierarchically or through connections.",
        example: "Array is linear, while a tree is non-linear.",
        code: "",
        output: "",
        important: "The two major categories are linear and non-linear data structures."
    },
    {
        title: "Arrays",
        definition: "An array is a collection of elements of the same data type stored in consecutive memory locations.",
        explanation: "Each element is accessed using an index. In C++, array indexing normally starts from zero.",
        example: "int marks[3] = {70, 80, 90};",
        code: `#include <iostream>
using namespace std;

int main() {
    int marks[3] = {70, 80, 90};

    for (int i = 0; i < 3; i++) {
        cout << marks[i] << endl;
    }

    return 0;
}`,
        output: "70\n80\n90",
        important: "Arrays store multiple values of the same data type."
    },
    {
        title: "Linked Lists",
        definition: "A linked list is a linear data structure made up of nodes connected through links.",
        explanation: "Each node contains data and a pointer to another node. Unlike arrays, linked list elements do not need consecutive memory locations.",
        example: "A singly linked list contains nodes where each node points to the next node.",
        code: "",
        output: "",
        important: "Linked lists allow dynamic memory-based data organization."
    },
    {
        title: "Types of Linked Lists",
        definition: "Linked lists can be organized in different ways according to their links.",
        explanation: "Common types include singly linked lists, doubly linked lists, and circular linked lists.",
        example: "In a doubly linked list, each node connects to both the previous and next node.",
        code: "",
        output: "",
        important: "Different linked list types support different navigation methods."
    },
    {
        title: "Stacks",
        definition: "A stack is a linear data structure that follows the Last In, First Out (LIFO) principle.",
        explanation: "Insertion is called push and removal is called pop. Both operations usually take place at the top.",
        example: "A stack of books: the last book placed on top is removed first.",
        code: "",
        output: "",
        important: "Stack follows LIFO."
    },
    {
        title: "Queues",
        definition: "A queue is a linear data structure that follows the First In, First Out (FIFO) principle.",
        explanation: "Insertion is called enqueue and removal is called dequeue. Elements are added at the rear and removed from the front.",
        example: "People waiting in a line are served in the order they arrive.",
        code: "",
        output: "",
        important: "Queue follows FIFO."
    },
    {
        title: "Circular Queues and Deques",
        definition: "A circular queue connects its last position back to its first position, while a deque allows insertion and removal at both ends.",
        explanation: "Circular queues reuse available spaces efficiently. Deques support operations at the front and rear.",
        example: "A circular queue can be used in a round-robin scheduling system.",
        code: "",
        output: "",
        important: "Circular queues reuse space, while deques support both ends."
    },
    {
        title: "Trees and Binary Trees",
        definition: "A tree is a non-linear data structure that organizes data in a hierarchy of nodes.",
        explanation: "A binary tree is a tree in which each node can have at most two children, called the left and right child.",
        example: "A family hierarchy can be represented using a tree.",
        code: "",
        output: "",
        important: "Trees are useful for representing hierarchical data."
    },
    {
        title: "Binary Search Trees",
        definition: "A Binary Search Tree (BST) is a binary tree that follows an ordering rule.",
        explanation: "Values smaller than a node are placed in its left subtree, while larger values are placed in its right subtree.",
        example: "If the root is 50, the value 30 can be placed on the left and 70 on the right.",
        code: "",
        output: "",
        important: "BST ordering supports efficient searching when the tree is balanced."
    },
    {
        title: "Graphs",
        definition: "A graph is a non-linear data structure consisting of vertices and edges.",
        explanation: "Vertices represent objects, while edges represent connections between them. Graphs may be directed or undirected.",
        example: "A map of cities connected by roads can be represented as a graph.",
        code: "",
        output: "",
        important: "Graphs represent networks and relationships."
    },
    {
        title: "Searching and Sorting Algorithms",
        definition: "Searching finds a required element, while sorting arranges elements in a particular order.",
        explanation: "Common searching algorithms include linear search and binary search. Common sorting algorithms include bubble sort, selection sort, and insertion sort.",
        example: "Sorting marks from lowest to highest is an example of sorting.",
        code: "",
        output: "",
        important: "Searching and sorting are fundamental operations in data processing."
    }
],
"Artificial Intelligence": [
    {
        title: "Introduction to Artificial Intelligence",
        definition: "Artificial Intelligence (AI) is a branch of computer science that develops systems capable of performing tasks that normally require human intelligence.",
        explanation: "AI systems can learn from data, recognize patterns, solve problems, and make decisions.",
        example: "Virtual assistants, recommendation systems, and image recognition tools.",
        code: "",
        output: "",
        important: "AI enables computers to perform intelligent tasks."
    },
    {
        title: "History and Development of AI",
        definition: "The history of AI describes the development of machines and programs designed to simulate intelligent behavior.",
        explanation: "AI developed from early rule-based systems to modern machine learning and generative AI.",
        example: "Early expert systems followed predefined rules, while modern AI can learn patterns from data.",
        code: "",
        output: "",
        important: "AI has evolved through several generations of research and technology."
    },
    {
        title: "Types of Artificial Intelligence",
        definition: "AI can be classified according to its capabilities and functionality.",
        explanation: "Common capability-based categories are Narrow AI, General AI, and Super AI. Current practical AI systems are primarily Narrow AI.",
        example: "A spam filter is an example of Narrow AI designed for a specific task.",
        code: "",
        output: "",
        important: "Most AI applications today are designed for specific tasks."
    },
    {
        title: "Intelligent Agents",
        definition: "An intelligent agent is a system that perceives its environment and takes actions to achieve goals.",
        explanation: "Agents receive information through sensors or inputs and perform actions through actuators or outputs.",
        example: "A robot vacuum detects obstacles and changes its direction.",
        code: "",
        output: "",
        important: "An intelligent agent perceives and acts within an environment."
    },
    {
        title: "Problem Solving in AI",
        definition: "Problem solving in AI involves finding a sequence of actions that leads from an initial state to a goal state.",
        explanation: "AI represents problems using states, actions, initial conditions, and goal conditions.",
        example: "Finding a route from one city to another using a map.",
        code: "",
        output: "",
        important: "AI problem solving focuses on reaching goals through suitable actions."
    },
    {
        title: "Search Algorithms",
        definition: "Search algorithms explore possible states to find a solution to a problem.",
        explanation: "Common methods include Breadth-First Search (BFS), Depth-First Search (DFS), and Uniform Cost Search.",
        example: "BFS explores neighboring nodes level by level.",
        code: "",
        output: "",
        important: "Search algorithms help AI explore possible solutions."
    },
    {
        title: "Heuristic Search",
        definition: "Heuristic search uses additional information to guide the search toward a promising solution.",
        explanation: "A heuristic estimates how close a current state is to the goal. A* is a well-known heuristic search algorithm.",
        example: "A navigation system estimates the remaining distance to a destination.",
        code: "",
        output: "",
        important: "Heuristics can make search more efficient."
    },
    {
        title: "Knowledge Representation",
        definition: "Knowledge representation is the method of storing information so an AI system can use it for reasoning.",
        explanation: "Knowledge may be represented using logical statements, rules, semantic networks, and knowledge graphs.",
        example: "A rule-based system may represent the rule: If it rains, the ground may become wet.",
        code: "",
        output: "",
        important: "Knowledge representation helps AI systems reason about information."
    },
    {
        title: "Machine Learning",
        definition: "Machine Learning is a branch of AI that enables systems to learn patterns from data.",
        explanation: "Instead of programming every rule manually, machine learning models learn from examples and experience.",
        example: "An email spam filter learns to identify unwanted messages.",
        code: "",
        output: "",
        important: "Machine learning learns patterns from data."
    },
    {
        title: "Types of Machine Learning",
        definition: "Machine learning methods are commonly grouped according to how models learn from data.",
        explanation: "The main types are supervised learning, unsupervised learning, and reinforcement learning.",
        example: "Supervised learning uses labeled examples, while unsupervised learning discovers patterns in unlabeled data.",
        code: "",
        output: "",
        important: "Different learning methods are suitable for different problems."
    },
    {
        title: "Neural Networks and Deep Learning",
        definition: "A neural network is a computational model inspired by the connected structure of biological neurons.",
        explanation: "Deep learning uses neural networks with multiple layers to learn complex patterns from data.",
        example: "Image recognition systems can use deep neural networks to identify objects.",
        code: "",
        output: "",
        important: "Deep learning is an important area of modern AI."
    },
    {
        title: "Applications and Ethics of AI",
        definition: "AI applications use intelligent systems to solve problems in different fields, while AI ethics examines their responsible use.",
        explanation: "AI is used in healthcare, education, agriculture, transportation, and business. Important concerns include privacy, fairness, transparency, and bias.",
        example: "An educational AI tool can help explain difficult topics, but its answers should be checked for accuracy.",
        code: "",
        output: "",
        important: "AI should be developed and used responsibly."
    }
],
"Information Security": [
    {
        title: "Introduction to Information Security",
        definition: "Information Security is the practice of protecting information and information systems from unauthorized access, use, modification, or destruction.",
        explanation: "It protects digital and physical information in organizations, universities, and businesses.",
        example: "Protecting university student records from unauthorized access.",
        code: "",
        output: "",
        important: "Information security protects the confidentiality, integrity, and availability of information."
    },
    {
        title: "CIA Triad",
        definition: "The CIA Triad is a basic model of information security consisting of Confidentiality, Integrity, and Availability.",
        explanation: "Confidentiality protects information from unauthorized access. Integrity maintains accuracy. Availability ensures information is accessible when needed.",
        example: "A student portal uses login protection, accurate marks, and reliable server access.",
        code: "",
        output: "",
        important: "CIA stands for Confidentiality, Integrity, and Availability."
    },
    {
        title: "Threats and Vulnerabilities",
        definition: "A threat is a potential cause of harm, while a vulnerability is a weakness that could be exploited.",
        explanation: "Security risks may arise from weak passwords, outdated software, human mistakes, or malicious activity.",
        example: "An outdated application may contain a security weakness.",
        code: "",
        output: "",
        important: "Identifying threats and vulnerabilities helps reduce security risks."
    },
    {
        title: "Malware and Its Types",
        definition: "Malware is malicious software designed to harm, disrupt, or gain unauthorized access to computer systems.",
        explanation: "Common types include viruses, worms, trojans, ransomware, and spyware.",
        example: "Ransomware is malware that blocks access to data until demands are met.",
        code: "",
        output: "",
        important: "Use trusted software and updated security tools to reduce malware risks."
    },
    {
        title: "Authentication and Authorization",
        definition: "Authentication verifies a user's identity, while authorization determines what that user is allowed to access.",
        explanation: "Authentication may use passwords or multi-factor verification. Authorization assigns permissions based on roles.",
        example: "A student logs into a portal but only a teacher can update student marks.",
        code: "",
        output: "",
        important: "Authentication checks identity; authorization controls permissions."
    },
    {
        title: "Password Security",
        definition: "Password security involves protecting accounts through strong and unique passwords.",
        explanation: "Good password practices include using long unique passwords, avoiding reuse, and enabling multi-factor authentication.",
        example: "Using a password manager to create and store unique passwords.",
        code: "",
        output: "",
        important: "Never share passwords or reuse the same password across important accounts."
    },
    {
        title: "Cryptography",
        definition: "Cryptography is the science of protecting information through mathematical techniques.",
        explanation: "It includes encryption, decryption, hashing, and digital signatures.",
        example: "Encryption helps protect messages exchanged over secure websites.",
        code: "",
        output: "",
        important: "Cryptography supports secure communication and data protection."
    },
    {
        title: "Network Security",
        definition: "Network security protects computer networks and connected devices from unauthorized access and misuse.",
        explanation: "It uses security controls such as firewalls, secure configurations, monitoring, and network segmentation.",
        example: "A university firewall helps control traffic entering its network.",
        code: "",
        output: "",
        important: "Network security helps protect connected systems and information."
    },
    {
        title: "Social Engineering and Phishing",
        definition: "Social engineering is the use of deception to manipulate people into revealing information or taking unsafe actions.",
        explanation: "Phishing is a common form of social engineering that uses misleading messages or websites.",
        example: "A fake email pretending to be from a bank asks the recipient to verify account details.",
        code: "",
        output: "",
        important: "Verify suspicious messages and never share sensitive information through unknown links."
    },
    {
        title: "Firewalls and Security Systems",
        definition: "A firewall is a security system that monitors and controls network traffic according to defined rules.",
        explanation: "Firewalls can be hardware-based or software-based. Other security systems may detect suspicious activity.",
        example: "A computer firewall blocks unexpected network connections.",
        code: "",
        output: "",
        important: "Firewalls help control unauthorized network access."
    },
    {
        title: "Backup and Disaster Recovery",
        definition: "Backup is the process of creating copies of data, while disaster recovery focuses on restoring systems after disruption.",
        explanation: "Organizations use regular backups and recovery plans to reduce data loss and downtime.",
        example: "A university keeps secure backups of student records.",
        code: "",
        output: "",
        important: "Regular backups help recover important information."
    },
    {
        title: "Cyber Ethics and Security Policies",
        definition: "Cyber ethics refers to responsible behavior when using digital technology, while security policies define rules for protecting information.",
        explanation: "Responsible users respect privacy, intellectual property, and digital rights. Organizations establish policies for safe technology use.",
        example: "A student should not access another student's private account without permission.",
        code: "",
        output: "",
        important: "Ethical technology use and clear policies strengthen information security."
    }
],
"Computer Networks": [
    {
        title: "Introduction to Computer Networks",
        definition: "A computer network is a group of interconnected devices that communicate and share resources.",
        explanation: "Networks allow computers and other devices to exchange information and access shared services.",
        example: "Computers connected in a university computer laboratory.",
        code: "",
        output: "",
        important: "Networks enable communication and resource sharing."
    },
    {
        title: "Types of Computer Networks",
        definition: "Computer networks are classified according to their geographical coverage and purpose.",
        explanation: "Common types include PAN, LAN, MAN, and WAN.",
        example: "A LAN connects computers within a university building.",
        code: "",
        output: "",
        important: "PAN, LAN, MAN, and WAN represent different network coverage areas."
    },
    {
        title: "Network Topologies",
        definition: "Network topology describes the physical or logical arrangement of devices in a network.",
        explanation: "Common topologies include bus, star, ring, mesh, and tree.",
        example: "In a star topology, all devices connect to a central switch.",
        code: "",
        output: "",
        important: "Topology determines how network devices are connected."
    },
    {
        title: "Network Devices",
        definition: "Network devices are hardware components used to connect and manage networks.",
        explanation: "Common devices include routers, switches, hubs, modems, repeaters, and access points.",
        example: "A router connects a home network to the internet.",
        code: "",
        output: "",
        important: "Different devices perform different networking functions."
    },
    {
        title: "OSI Reference Model",
        definition: "The OSI model is a seven-layer framework that explains how network communication works.",
        explanation: "Its layers are Physical, Data Link, Network, Transport, Session, Presentation, and Application.",
        example: "The Transport layer is responsible for end-to-end delivery functions.",
        code: "",
        output: "",
        important: "Remember all seven OSI layers in their correct order."
    },
    {
        title: "TCP/IP Model",
        definition: "The TCP/IP model is a framework used to describe communication over the internet.",
        explanation: "Its commonly taught four layers are Network Access, Internet, Transport, and Application.",
        example: "IP operates at the Internet layer, while TCP operates at the Transport layer.",
        code: "",
        output: "",
        important: "TCP/IP is the foundation of internet communication."
    },
    {
        title: "IP Addressing",
        definition: "An IP address is a logical address assigned to a device on an IP network.",
        explanation: "IPv4 uses 32-bit addresses, while IPv6 uses 128-bit addresses.",
        example: "192.168.1.10 is an example of an IPv4 address.",
        code: "",
        output: "",
        important: "IP addresses help identify devices on networks."
    },
    {
        title: "MAC Address and Network Protocols",
        definition: "A MAC address identifies a network interface at the data link layer, while protocols define communication rules.",
        explanation: "Common protocols include Ethernet, Wi-Fi, IP, TCP, UDP, HTTP, and DNS.",
        example: "Ethernet is commonly used for wired local area networks.",
        code: "",
        output: "",
        important: "Protocols establish rules for exchanging data."
    },
    {
        title: "Transmission Media",
        definition: "Transmission media are the paths through which data travels between network devices.",
        explanation: "Guided media include twisted-pair cables, coaxial cables, and fiber-optic cables. Unguided media include radio waves and microwaves.",
        example: "Fiber-optic cables transmit data using light.",
        code: "",
        output: "",
        important: "Transmission media can be wired or wireless."
    },
    {
        title: "Data Transmission Modes",
        definition: "Transmission modes describe the direction in which data can travel between devices.",
        explanation: "The three common modes are simplex, half-duplex, and full-duplex.",
        example: "A traditional radio broadcast is simplex, while a telephone conversation is full-duplex.",
        code: "",
        output: "",
        important: "Transmission modes describe one-way or two-way communication."
    },
    {
        title: "Wireless Networks and Wi-Fi",
        definition: "A wireless network connects devices without requiring physical network cables for communication.",
        explanation: "Wireless networks commonly use radio waves and technologies such as Wi-Fi and Bluetooth.",
        example: "A laptop connecting to a university Wi-Fi network.",
        code: "",
        output: "",
        important: "Wireless networking provides flexible connectivity."
    },
    {
        title: "Network Security and Troubleshooting",
        definition: "Network security protects network resources, while troubleshooting identifies and resolves network problems.",
        explanation: "Security methods include firewalls, encryption, and access control. Troubleshooting involves checking connections, configurations, and network services.",
        example: "Checking whether a router is connected properly when internet access stops.",
        code: "",
        output: "",
        important: "Secure configuration and systematic troubleshooting improve network reliability."
    }
],
"Probability & Statistics": [
    {
        title: "Introduction to Probability and Statistics",
        definition: "Probability measures the chance of an event occurring, while statistics deals with collecting, organizing, analyzing, and interpreting data.",
        explanation: "Both subjects help us understand uncertainty and make decisions using data.",
        example: "Calculating the probability of getting heads when tossing a coin.",
        code: "",
        output: "",
        important: "Probability studies uncertainty, while statistics studies data."
    },
    {
        title: "Types of Data",
        definition: "Data is a collection of facts, observations, or measurements.",
        explanation: "Data can be qualitative or quantitative. Quantitative data may be discrete or continuous.",
        example: "Student names are qualitative data, while student ages are quantitative data.",
        code: "",
        output: "",
        important: "Data is commonly classified as qualitative and quantitative."
    },
    {
        title: "Data Collection and Presentation",
        definition: "Data collection is the process of gathering information for analysis.",
        explanation: "Data can be collected through surveys, experiments, interviews, and observations. It can be presented using tables, charts, and graphs.",
        example: "A bar chart showing the number of students in different departments.",
        code: "",
        output: "",
        important: "Good data collection supports reliable analysis."
    },
    {
        title: "Measures of Central Tendency",
        definition: "Measures of central tendency describe the center or typical value of a dataset.",
        explanation: "The three main measures are mean, median, and mode.",
        example: "For 2, 4, and 6, the mean is (2 + 4 + 6) / 3 = 4.",
        code: "",
        output: "",
        important: "Mean, median, and mode summarize the center of data."
    },
    {
        title: "Measures of Dispersion",
        definition: "Measures of dispersion describe how spread out the values in a dataset are.",
        explanation: "Common measures include range, variance, and standard deviation.",
        example: "The range of 3, 5, and 9 is 9 - 3 = 6.",
        code: "",
        output: "",
        important: "Dispersion describes the variability of data."
    },
    {
        title: "Introduction to Probability",
        definition: "Probability is a numerical measure of how likely an event is to occur.",
        explanation: "Probability values range from 0 to 1, where 0 means impossible and 1 means certain.",
        example: "The probability of getting heads on a fair coin is 1/2.",
        code: "",
        output: "",
        important: "Probability lies between 0 and 1."
    },
    {
        title: "Sample Space and Events",
        definition: "A sample space is the set of all possible outcomes of an experiment, while an event is a subset of that sample space.",
        explanation: "Identifying outcomes helps calculate the probability of events.",
        example: "For a die, the sample space is {1, 2, 3, 4, 5, 6}. Getting an even number is the event {2, 4, 6}.",
        code: "",
        output: "",
        important: "The sample space contains every possible outcome."
    },
    {
        title: "Rules of Probability",
        definition: "Probability rules are mathematical principles used to calculate the likelihood of events.",
        explanation: "Important rules include the complement rule, addition rule, and multiplication rule.",
        example: "The complement of an event A has probability P(A') = 1 - P(A).",
        code: "",
        output: "",
        important: "Learn addition, multiplication, and complement rules."
    },
    {
        title: "Conditional Probability",
        definition: "Conditional probability is the probability of an event occurring given that another event has already occurred.",
        explanation: "It is calculated using P(A|B) = P(A ∩ B) / P(B), provided P(B) is greater than zero.",
        example: "Finding the probability that a selected student studies computer science given that the student is in the science group.",
        code: "",
        output: "",
        important: "Conditional probability depends on given information."
    },
    {
        title: "Random Variables and Probability Distributions",
        definition: "A random variable assigns a numerical value to each outcome of a random experiment.",
        explanation: "Probability distributions describe the probabilities associated with possible values of a random variable.",
        example: "The number of heads obtained when tossing three coins.",
        code: "",
        output: "",
        important: "Random variables and distributions model uncertain outcomes."
    },
    {
        title: "Normal Distribution",
        definition: "The normal distribution is a continuous probability distribution with a symmetric, bell-shaped curve.",
        explanation: "Its shape is determined by the mean and standard deviation. Many natural measurements are approximately normally distributed.",
        example: "Some examination score distributions may be approximately normal.",
        code: "",
        output: "",
        important: "The normal distribution is symmetric around its mean."
    },
    {
        title: "Correlation and Regression",
        definition: "Correlation measures the strength and direction of association between variables, while regression models their relationship.",
        explanation: "Correlation does not by itself prove causation. Regression can be used to estimate or predict values.",
        example: "Studying the relationship between study hours and examination scores.",
        code: "",
        output: "",
        important: "Correlation describes association; regression models relationships."
    }
],
"Quantitative Reasoning / Calculus": [
    {
        title: "Introduction to Quantitative Reasoning",
        definition: "Quantitative reasoning is the ability to understand and solve problems using numerical information and mathematical concepts.",
        explanation: "It involves interpreting data, recognizing patterns, performing calculations, and making logical decisions.",
        example: "Calculating the total cost of items after applying a discount.",
        code: "",
        output: "",
        important: "Quantitative reasoning develops numerical and analytical thinking."
    },
    {
        title: "Numbers and Number Operations",
        definition: "Number operations are mathematical processes performed on numerical values.",
        explanation: "The basic operations are addition, subtraction, multiplication, and division.",
        example: "25 + 15 = 40.",
        code: "",
        output: "",
        important: "Understand the basic operations and their order."
    },
    {
        title: "Ratios, Proportions and Percentages",
        definition: "A ratio compares quantities, a proportion shows equality between ratios, and a percentage represents a value out of 100.",
        explanation: "These concepts are useful in comparisons, finance, statistics, and everyday calculations.",
        example: "25% of 200 = 50.",
        code: "",
        output: "",
        important: "Ratios, proportions, and percentages are important quantitative tools."
    },
    {
        title: "Algebraic Expressions and Equations",
        definition: "An algebraic expression combines variables, constants, and mathematical operations, while an equation states that two expressions are equal.",
        explanation: "Algebra helps represent unknown values and solve mathematical problems.",
        example: "If x + 5 = 12, then x = 7.",
        code: "",
        output: "",
        important: "Variables represent unknown or changing quantities."
    },
    {
        title: "Linear and Quadratic Equations",
        definition: "A linear equation has a variable with power one, while a quadratic equation has a variable with power two.",
        explanation: "Linear equations usually produce straight lines. Quadratic equations can produce parabolas.",
        example: "Linear: 2x + 3 = 7. Quadratic: x² - 5x + 6 = 0.",
        code: "",
        output: "",
        important: "Learn methods for solving both linear and quadratic equations."
    },
    {
        title: "Functions and Their Graphs",
        definition: "A function assigns exactly one output to each valid input.",
        explanation: "Functions can be represented using equations, tables, and graphs.",
        example: "For f(x) = 2x + 1, f(3) = 7.",
        code: "",
        output: "",
        important: "Functions describe relationships between variables."
    },
    {
        title: "Introduction to Limits",
        definition: "A limit describes the value a function approaches as its input approaches a particular point.",
        explanation: "Limits help study the behavior of functions near specific values and form a foundation for calculus.",
        example: "The limit of x + 2 as x approaches 3 is 5.",
        code: "",
        output: "",
        important: "Limits are fundamental to differentiation and integration."
    },
    {
        title: "Continuity of Functions",
        definition: "A function is continuous at a point if its limit exists there and equals its function value.",
        explanation: "A continuous graph has no break, jump, or hole at the point being considered.",
        example: "Polynomial functions are continuous for all real numbers.",
        code: "",
        output: "",
        important: "Continuity describes smooth behavior without breaks."
    },
    {
        title: "Differentiation",
        definition: "Differentiation is the process of finding the derivative of a function.",
        explanation: "A derivative measures the instantaneous rate of change of a function and the slope of its tangent line.",
        example: "If f(x) = x², then f'(x) = 2x.",
        code: "",
        output: "",
        important: "Differentiation measures rates of change."
    },
    {
        title: "Rules and Applications of Derivatives",
        definition: "Differentiation rules are formulas used to calculate derivatives and solve related problems.",
        explanation: "Important rules include the power rule, product rule, quotient rule, and chain rule. Derivatives are also used in optimization.",
        example: "The derivative of 3x² is 6x.",
        code: "",
        output: "",
        important: "Derivatives are used to study slopes, rates, and maximum or minimum values."
    },
    {
        title: "Introduction to Integration",
        definition: "Integration is a mathematical process used to find antiderivatives and accumulated quantities.",
        explanation: "It is closely related to differentiation and is used to calculate areas under curves.",
        example: "The integral of 2x is x² + C.",
        code: "",
        output: "",
        important: "Integration is a major part of calculus."
    },
    {
        title: "Definite Integrals and Applications",
        definition: "A definite integral calculates the accumulated value of a function over a specified interval.",
        explanation: "It can be used to find areas under curves, displacement, and other accumulated quantities.",
        example: "The definite integral of 2x from 0 to 2 is 4.",
        code: "",
        output: "",
        important: "Definite integration connects functions with area and accumulation."
    }
],
"Software Engineering": [
    {
        title: "Introduction to Software Engineering",
        definition: "Software Engineering is the systematic approach to developing, operating, testing, and maintaining software.",
        explanation: "It provides methods and techniques to develop reliable, efficient, and high-quality software.",
        example: "Developing a university student management system using proper planning and testing.",
        code: "",
        output: "",
        important: "Software Engineering helps create reliable software within time and budget."
    },
    {
        title: "Software Development Life Cycle (SDLC)",
        definition: "SDLC is a step-by-step process used to develop software.",
        explanation: "Its main phases include planning, requirement analysis, design, development, testing, deployment, and maintenance.",
        example: "A team first collects student requirements, designs a system, develops it, and then tests it.",
        code: "",
        output: "",
        important: "SDLC provides an organized process for software development."
    },
    {
        title: "Software Process Models",
        definition: "A software process model describes how software development activities are organized.",
        explanation: "Common models include Waterfall, Iterative, Incremental, Spiral, and Agile.",
        example: "The Waterfall model completes one development phase before moving to the next.",
        code: "",
        output: "",
        important: "Different projects may require different process models."
    },
    {
        title: "Requirements Engineering",
        definition: "Requirements Engineering is the process of identifying and documenting users' needs.",
        explanation: "It includes requirement gathering, analysis, documentation, validation, and management.",
        example: "A university website may require student login, course details, and examination results.",
        code: "",
        output: "",
        important: "Clear requirements help avoid misunderstandings during development."
    },
    {
        title: "Functional and Non-functional Requirements",
        definition: "Software requirements describe what a system should do and how well it should perform.",
        explanation: "Functional requirements describe system features, while non-functional requirements describe quality attributes such as security, speed, and reliability.",
        example: "Functional: Students can view marks. Non-functional: Results should load quickly.",
        code: "",
        output: "",
        important: "Both types of requirements are important for a successful system."
    },
    {
        title: "Software Design Principles",
        definition: "Software design principles are guidelines for creating understandable and maintainable software.",
        explanation: "Important principles include modularity, abstraction, simplicity, reusability, and separation of concerns.",
        example: "Dividing a large student system into separate login, attendance, and result modules.",
        code: "",
        output: "",
        important: "Good design makes software easier to develop and maintain."
    },
    {
        title: "UML Diagrams and Modeling",
        definition: "UML stands for Unified Modeling Language. It is used to visualize and document software systems.",
        explanation: "Common UML diagrams include Use Case, Class, Activity, and Sequence diagrams.",
        example: "A Use Case Diagram can show how students and teachers interact with a university system.",
        code: "",
        output: "",
        important: "UML diagrams help developers understand system structure and behavior."
    },
    {
        title: "Software Architecture",
        definition: "Software Architecture describes the overall structure and major components of a software system.",
        explanation: "It explains how different components are organized and communicate with each other.",
        example: "A web application may have presentation, business logic, and database layers.",
        code: "",
        output: "",
        important: "A good architecture supports scalability, security, and maintainability."
    },
    {
        title: "Software Project Management",
        definition: "Software Project Management involves planning, organizing, and controlling software projects.",
        explanation: "It includes time management, cost estimation, team coordination, risk management, and progress tracking.",
        example: "A four-member student team divides website development tasks among its members.",
        code: "",
        output: "",
        important: "Project management helps complete software projects successfully."
    },
    {
        title: "Software Testing",
        definition: "Software Testing is the process of checking software to find errors and verify that it works correctly.",
        explanation: "Common testing types include Unit Testing, Integration Testing, System Testing, and Acceptance Testing.",
        example: "Testing whether a login form accepts valid information and rejects incorrect information.",
        code: "",
        output: "",
        important: "Testing improves software quality and helps identify defects."
    },
    {
        title: "Software Maintenance",
        definition: "Software Maintenance means modifying software after its release.",
        explanation: "Maintenance may include fixing errors, improving performance, adapting to new requirements, and preventing future problems.",
        example: "Updating a university website when a new semester begins.",
        code: "",
        output: "",
        important: "Maintenance keeps software useful and reliable over time."
    },
    {
        title: "Software Quality Assurance",
        definition: "Software Quality Assurance (SQA) is a planned process used to ensure software meets quality standards.",
        explanation: "It includes quality planning, standards, reviews, testing processes, and continuous improvement.",
        example: "Reviewing website functionality, security, and usability before releasing it to students.",
        code: "",
        output: "",
        important: "SQA focuses on preventing defects and improving software quality."
    }
],
"Computer Organization & Assembly Language": [
    {
        title: "Introduction to Computer Organization",
        definition: "Computer Organization explains how different hardware components of a computer work together.",
        explanation: "It studies the internal structure of a computer, including the CPU, memory, registers, and input/output devices.",
        example: "The CPU processes instructions while memory stores data and programs.",
        code: "",
        output: "",
        important: "Computer organization explains the internal working of a computer."
    },
    {
        title: "Basic Structure of a Computer",
        definition: "A computer consists of different units that work together to process information.",
        explanation: "The main units include Input Unit, Output Unit, Memory Unit, and Central Processing Unit.",
        example: "A keyboard provides input, the CPU processes it, and the monitor displays output.",
        code: "",
        output: "",
        important: "Every computer uses input, processing, storage, and output operations."
    },
    {
        title: "Central Processing Unit (CPU)",
        definition: "CPU is the main processing unit of a computer.",
        explanation: "It executes instructions and controls computer operations. Its major components include ALU, Control Unit, and registers.",
        example: "The CPU performs calculations and manages program instructions.",
        code: "",
        output: "",
        important: "CPU is commonly called the brain of the computer."
    },
    {
        title: "Arithmetic Logic Unit (ALU)",
        definition: "ALU is a part of the CPU that performs arithmetic and logical operations.",
        explanation: "Arithmetic operations include addition and subtraction, while logical operations include AND, OR, and comparisons.",
        example: "The ALU can calculate 5 + 3 or compare whether 8 is greater than 4.",
        code: "",
        output: "",
        important: "ALU performs arithmetic and logical operations."
    },
    {
        title: "Control Unit",
        definition: "The Control Unit manages and coordinates computer operations.",
        explanation: "It fetches instructions, decodes them, and controls their execution.",
        example: "The Control Unit directs the CPU to perform the required operation.",
        code: "",
        output: "",
        important: "The Control Unit coordinates the activities of the CPU."
    },
    {
        title: "Computer Memory Organization",
        definition: "Memory organization describes how data and instructions are stored in a computer.",
        explanation: "Computer memory includes registers, cache, primary memory, and secondary storage.",
        example: "RAM temporarily stores programs while they are running.",
        code: "",
        output: "",
        important: "Memory stores the data and instructions needed by the CPU."
    },
    {
        title: "Memory Hierarchy",
        definition: "Memory hierarchy arranges storage according to speed, cost, and capacity.",
        explanation: "Registers are very fast, followed by cache, RAM, and secondary storage.",
        example: "CPU registers provide faster access than a hard disk.",
        code: "",
        output: "",
        important: "Higher levels of memory are generally faster and have smaller capacity."
    },
    {
        title: "Instruction Cycle",
        definition: "The instruction cycle is the process through which a CPU executes an instruction.",
        explanation: "Its main stages are Fetch, Decode, and Execute.",
        example: "The CPU fetches an instruction from memory, decodes it, and performs the operation.",
        code: "",
        output: "",
        important: "The instruction cycle is repeated while a program executes."
    },
    {
        title: "Introduction to Assembly Language",
        definition: "Assembly Language is a low-level programming language that uses symbolic instructions.",
        explanation: "It uses mnemonics such as MOV, ADD, SUB, and JMP to represent machine operations.",
        example: "MOV AX, BX represents transferring data from register BX to AX in x86 assembly.",
        code: "",
        output: "",
        important: "Assembly language provides a human-readable representation of machine instructions."
    },
    {
        title: "Registers and Addressing Modes",
        definition: "Registers are small, fast storage locations inside the CPU. Addressing modes specify how instructions access data.",
        explanation: "Common addressing modes include immediate, register, direct, and indirect addressing.",
        example: "An immediate instruction uses a constant value directly.",
        code: "",
        output: "",
        important: "Registers and addressing modes help the CPU access data efficiently."
    },
    {
        title: "Input and Output Organization",
        definition: "Input and Output organization explains how a computer communicates with external devices.",
        explanation: "I/O devices exchange data with the CPU and memory through different methods and controllers.",
        example: "A keyboard sends input to a computer, while a printer produces output.",
        code: "",
        output: "",
        important: "I/O organization enables communication between the computer and external devices."
    },
    {
        title: "Computer Performance",
        definition: "Computer performance measures how efficiently a computer executes tasks.",
        explanation: "Performance depends on factors such as CPU speed, clock rate, memory, instruction execution, and system design.",
        example: "A processor that completes tasks in less time may provide better performance for those tasks.",
        code: "",
        output: "",
        important: "Computer performance depends on multiple hardware and software factors."
    }
],
"Operating Systems": [
    {
        title: "Introduction to Operating Systems",
        definition: "An Operating System (OS) is system software that manages computer hardware and software resources.",
        explanation: "It acts as an interface between the user and computer hardware.",
        example: "Windows, Linux, macOS, and Android are operating systems.",
        code: "",
        output: "",
        important: "An OS manages computer resources and provides services to programs."
    },
    {
        title: "Functions of Operating Systems",
        definition: "OS functions are the tasks performed by an operating system to manage a computer.",
        explanation: "Major functions include process management, memory management, file management, device management, and security.",
        example: "An OS allows users to open applications and save files.",
        code: "",
        output: "",
        important: "Operating systems manage the overall working of a computer."
    },
    {
        title: "Types of Operating Systems",
        definition: "Operating systems are classified according to how they manage tasks and users.",
        explanation: "Common types include Batch OS, Time-Sharing OS, Multiprocessing OS, Distributed OS, and Real-Time OS.",
        example: "A real-time operating system is used where responses must meet specific time requirements.",
        code: "",
        output: "",
        important: "Different operating systems are designed for different computing needs."
    },
    {
        title: "Process Management",
        definition: "Process management is the activity of managing running programs.",
        explanation: "The OS creates, schedules, executes, and terminates processes.",
        example: "When a user opens a browser, the OS manages its running process.",
        code: "",
        output: "",
        important: "A process is a program that is currently executing."
    },
    {
        title: "Process States",
        definition: "Process states describe the different stages of a process during execution.",
        explanation: "Common states include New, Ready, Running, Waiting, and Terminated.",
        example: "A process moves from Ready to Running when the CPU schedules it.",
        code: "",
        output: "",
        important: "Process states help the OS manage program execution."
    },
    {
        title: "CPU Scheduling",
        definition: "CPU Scheduling is the method used by an OS to select which process gets the CPU.",
        explanation: "Common algorithms include First Come First Served (FCFS), Shortest Job First (SJF), Priority Scheduling, and Round Robin.",
        example: "Round Robin gives each process a fixed time slice.",
        code: "",
        output: "",
        important: "CPU scheduling improves CPU utilization and process management."
    },
    {
        title: "Threads and Multithreading",
        definition: "A thread is the smallest unit of execution within a process.",
        explanation: "Multithreading allows multiple threads to execute within the same process.",
        example: "A browser may use separate threads for displaying a page and handling other tasks.",
        code: "",
        output: "",
        important: "Threads help applications perform multiple tasks efficiently."
    },
    {
        title: "Memory Management",
        definition: "Memory management is the process of controlling and organizing computer memory.",
        explanation: "The OS allocates and deallocates memory for running programs.",
        example: "When an application opens, the OS assigns memory to it.",
        code: "",
        output: "",
        important: "Memory management helps programs use available memory efficiently."
    },
    {
        title: "Virtual Memory",
        definition: "Virtual Memory is a memory management technique that uses secondary storage to extend the available memory space.",
        explanation: "It allows programs to operate even when physical RAM is limited by moving data between RAM and storage.",
        example: "A computer may use part of its storage as a paging file when RAM is insufficient.",
        code: "",
        output: "",
        important: "Virtual memory provides programs with a larger logical memory space."
    },
    {
        title: "File System Management",
        definition: "File system management is the process of organizing and controlling files and directories.",
        explanation: "The OS supports creating, deleting, reading, writing, and organizing files.",
        example: "Windows uses NTFS as a commonly used file system.",
        code: "",
        output: "",
        important: "File systems organize data and make it accessible."
    },
    {
        title: "Device Management",
        definition: "Device management controls communication between the operating system and hardware devices.",
        explanation: "The OS uses device drivers to communicate with printers, keyboards, storage devices, and other hardware.",
        example: "A printer driver helps the operating system communicate with a printer.",
        code: "",
        output: "",
        important: "Device drivers help the OS control hardware devices."
    },
    {
        title: "Deadlocks and Operating System Security",
        definition: "A deadlock occurs when processes wait indefinitely for resources held by one another.",
        explanation: "Deadlock handling includes prevention, avoidance, detection, and recovery. OS security protects system resources through authentication and access control.",
        example: "Two processes may each wait for a resource held by the other.",
        code: "",
        output: "",
        important: "Deadlock management and security are important for reliable operating systems."
    }
],
"Advanced Database Management Systems": [
    {
        title: "Introduction to Advanced Database Management",
        definition: "Advanced Database Management Systems focuses on advanced techniques for storing, managing, and processing data.",
        explanation: "It covers advanced database concepts such as transactions, distributed databases, optimization, security, and recovery.",
        example: "A banking system manages customer accounts and transactions using an advanced database.",
        code: "",
        output: "",
        important: "Advanced DBMS improves database performance, reliability, and security."
    },
    {
        title: "Database Architecture",
        definition: "Database architecture describes how a database system is organized.",
        explanation: "Common architectures include one-tier, two-tier, and three-tier architecture.",
        example: "In three-tier architecture, the presentation layer communicates with the application layer, which accesses the database.",
        code: "",
        output: "",
        important: "Database architecture organizes communication between users, applications, and databases."
    },
    {
        title: "Database Transactions",
        definition: "A transaction is a logical unit of work performed on a database.",
        explanation: "A transaction may include one or more operations that should be completed reliably.",
        example: "Transferring money from one bank account to another involves multiple database operations.",
        code: "",
        output: "",
        important: "Transactions help maintain database correctness."
    },
    {
        title: "ACID Properties",
        definition: "ACID represents four important properties of reliable database transactions.",
        explanation: "Atomicity, Consistency, Isolation, and Durability ensure that transactions are processed correctly.",
        example: "If a bank transfer fails, Atomicity ensures that incomplete changes are not treated as a successful transfer.",
        code: "",
        output: "",
        important: "ACID properties help maintain reliable database transactions."
    },
    {
        title: "Concurrency Control",
        definition: "Concurrency control manages simultaneous database operations.",
        explanation: "It prevents conflicting operations from producing incorrect results.",
        example: "Two users trying to update the same account balance require proper concurrency control.",
        code: "",
        output: "",
        important: "Concurrency control maintains consistency when multiple users access a database."
    },
    {
        title: "Database Locking",
        definition: "Locking is a technique used to control access to database resources.",
        explanation: "Shared locks allow reading, while exclusive locks are generally used for writing.",
        example: "A database may temporarily lock a record while a transaction updates it.",
        code: "",
        output: "",
        important: "Locking helps prevent conflicting database operations."
    },
    {
        title: "Database Recovery",
        definition: "Database recovery is the process of restoring a database to a correct state after a failure.",
        explanation: "Recovery techniques include transaction logs, checkpoints, backups, and rollback.",
        example: "A database can use its transaction log to recover after an unexpected system shutdown.",
        code: "",
        output: "",
        important: "Recovery protects data from being permanently lost after failures."
    },
    {
        title: "Distributed Databases",
        definition: "A distributed database stores related data across multiple connected locations.",
        explanation: "These locations communicate through a network but work together as one database system.",
        example: "A company may maintain databases in offices located in different cities.",
        code: "",
        output: "",
        important: "Distributed databases support data sharing across different locations."
    },
    {
        title: "Database Replication",
        definition: "Replication is the process of maintaining copies of database data at multiple locations.",
        explanation: "It can improve availability, reliability, and access speed.",
        example: "A company may keep copies of its database on multiple servers.",
        code: "",
        output: "",
        important: "Replication helps improve database availability and reliability."
    },
    {
        title: "Database Query Optimization",
        definition: "Query optimization is the process of selecting an efficient way to execute a database query.",
        explanation: "The database system evaluates possible execution plans to reduce processing time and resource usage.",
        example: "Using an appropriate index can make searching for a student record faster.",
        code: "",
        output: "",
        important: "Query optimization improves database query performance."
    },
    {
        title: "Database Indexing",
        definition: "An index is a data structure that helps a database find records more quickly.",
        explanation: "Indexes can improve search performance but may require additional storage and maintenance.",
        example: "An index on a student registration number can speed up student record searches.",
        code: "",
        output: "",
        important: "Indexes improve data retrieval efficiency."
    },
    {
        title: "Database Security and Administration",
        definition: "Database security protects stored information, while database administration manages database operations.",
        explanation: "Important tasks include user permissions, authentication, auditing, backups, monitoring, and maintenance.",
        example: "A database administrator gives teachers permission to view student results while restricting unauthorized changes.",
        code: "",
        output: "",
        important: "Database security and administration help protect and maintain database systems."
    }
],
"Linear Algebra": [
    {
        title: "Introduction to Linear Algebra",
        definition: "Linear Algebra is a branch of mathematics that studies vectors, matrices, and linear equations.",
        explanation: "It is widely used in computer science, artificial intelligence, computer graphics, and data science.",
        example: "Matrices are used to represent and process image data.",
        code: "",
        output: "",
        important: "Linear Algebra is an important mathematical foundation for computing."
    },
    {
        title: "Scalars and Vectors",
        definition: "A scalar is a single numerical value, while a vector is an ordered collection of values.",
        explanation: "Scalars have magnitude only, whereas vectors contain magnitude and direction.",
        example: "5 is a scalar, while (3, 4) is a two-dimensional vector.",
        code: "",
        output: "",
        important: "Vectors represent quantities with magnitude and direction."
    },
    {
        title: "Introduction to Matrices",
        definition: "A matrix is a rectangular arrangement of numbers in rows and columns.",
        explanation: "Matrices are used to organize data and represent mathematical transformations.",
        example: "A matrix with 2 rows and 2 columns is called a 2 × 2 matrix.",
        code: "",
        output: "",
        important: "The size of a matrix is determined by its rows and columns."
    },
    {
        title: "Types of Matrices",
        definition: "Matrices are classified according to their structure and properties.",
        explanation: "Common types include row matrix, column matrix, square matrix, rectangular matrix, zero matrix, identity matrix, and diagonal matrix.",
        example: "A square matrix has the same number of rows and columns.",
        code: "",
        output: "",
        important: "Different matrix types have different mathematical properties."
    },
    {
        title: "Matrix Addition and Subtraction",
        definition: "Matrix addition and subtraction are operations performed on corresponding elements of matrices.",
        explanation: "Matrices must have the same dimensions for addition or subtraction.",
        example: "If A = [[1, 2], [3, 4]] and B = [[2, 1], [1, 2]], then A + B = [[3, 3], [4, 6]].",
        code: "",
        output: "",
        important: "Corresponding elements are added or subtracted."
    },
    {
        title: "Matrix Multiplication",
        definition: "Matrix multiplication combines two matrices using rows and columns.",
        explanation: "The number of columns in the first matrix must equal the number of rows in the second matrix.",
        example: "A matrix of size 2 × 3 can be multiplied by a matrix of size 3 × 2.",
        code: "",
        output: "",
        important: "Matrix multiplication is generally not commutative: AB may not equal BA."
    },
    {
        title: "Determinants",
        definition: "A determinant is a scalar value calculated from a square matrix.",
        explanation: "Determinants help determine whether a matrix is invertible and are used in solving linear equations.",
        example: "For [[a, b], [c, d]], the determinant is ad - bc.",
        code: "",
        output: "",
        important: "A square matrix with a non-zero determinant is invertible."
    },
    {
        title: "Inverse of a Matrix",
        definition: "The inverse of a square matrix is a matrix that produces the identity matrix when multiplied by the original matrix.",
        explanation: "A matrix has an inverse only when its determinant is non-zero.",
        example: "If A × A⁻¹ = I, then A⁻¹ is the inverse of A.",
        code: "",
        output: "",
        important: "The inverse of a matrix is useful in solving systems of linear equations."
    },
    {
        title: "Systems of Linear Equations",
        definition: "A system of linear equations is a collection of linear equations involving common variables.",
        explanation: "Such systems can be solved using substitution, elimination, or matrix methods.",
        example: "x + y = 5 and x - y = 1 have the solution x = 3 and y = 2.",
        code: "",
        output: "",
        important: "Linear systems are used in mathematical modeling and engineering."
    },
    {
        title: "Gaussian Elimination",
        definition: "Gaussian Elimination is a method for solving systems of linear equations.",
        explanation: "It uses elementary row operations to convert a matrix into row echelon form.",
        example: "A system of three linear equations can be solved by converting its augmented matrix into row echelon form.",
        code: "",
        output: "",
        important: "Gaussian Elimination is an important matrix-based solving technique."
    },
    {
        title: "Vector Spaces and Linear Independence",
        definition: "A vector space is a set of vectors that follows specific rules for addition and scalar multiplication.",
        explanation: "Linear independence means that no vector in a set can be represented as a combination of the others.",
        example: "The vectors (1, 0) and (0, 1) are linearly independent.",
        code: "",
        output: "",
        important: "Vector spaces and linear independence are fundamental concepts in Linear Algebra."
    },
    {
        title: "Eigenvalues and Eigenvectors",
        definition: "An eigenvector is a non-zero vector whose direction remains unchanged under a linear transformation, while its eigenvalue describes the scaling factor.",
        explanation: "They are used in data analysis, machine learning, and computer graphics.",
        example: "For a matrix A, an eigenvector v satisfies Av = λv.",
        code: "",
        output: "",
        important: "Eigenvalues and eigenvectors help analyze linear transformations."
    }
],
"Multivariable Calculus": [
    {
        title: "Introduction to Multivariable Calculus",
        definition: "Multivariable Calculus is the branch of mathematics that studies functions involving two or more variables.",
        explanation: "It extends ordinary calculus and is used in physics, engineering, computer science, and data science.",
        example: "The function f(x, y) = x² + y² depends on two variables.",
        code: "",
        output: "",
        important: "Multivariable Calculus studies how functions change with multiple variables."
    },
    {
        title: "Functions of Several Variables",
        definition: "A multivariable function is a function that takes two or more independent variables.",
        explanation: "Such functions can describe relationships between several quantities.",
        example: "f(x, y) = x + 2y is a function of two variables.",
        code: "",
        output: "",
        important: "Multivariable functions are used to model real-world relationships."
    },
    {
        title: "Domain and Range",
        definition: "The domain is the set of allowed input values, while the range is the set of possible output values.",
        explanation: "For functions of several variables, the domain may contain ordered pairs or triples.",
        example: "For f(x, y) = x + y, the domain is all real pairs (x, y).",
        code: "",
        output: "",
        important: "Domain and range describe the inputs and outputs of a function."
    },
    {
        title: "Limits of Multivariable Functions",
        definition: "A limit describes the value a function approaches as its variables approach specified values.",
        explanation: "In two variables, the limit must be the same along every possible path approaching the point.",
        example: "A limit of f(x, y) is studied as (x, y) approaches (0, 0).",
        code: "",
        output: "",
        important: "Multivariable limits may depend on the path of approach."
    },
    {
        title: "Continuity of Multivariable Functions",
        definition: "A function is continuous at a point when its limit exists and equals its function value there.",
        explanation: "Continuity means there is no break or jump in the function at the specified point.",
        example: "Polynomial functions such as f(x, y) = x² + y² are continuous everywhere.",
        code: "",
        output: "",
        important: "Continuity connects the limit of a function with its actual value."
    },
    {
        title: "Partial Derivatives",
        definition: "A partial derivative measures how a function changes with respect to one variable while other variables are held constant.",
        explanation: "It is calculated by differentiating with respect to one variable at a time.",
        example: "For f(x, y) = x² + 3y, the partial derivative with respect to x is 2x.",
        code: "",
        output: "",
        important: "Partial derivatives measure changes in individual variables."
    },
    {
        title: "Higher-Order Partial Derivatives",
        definition: "Higher-order partial derivatives are obtained by differentiating a function more than once.",
        explanation: "They include second and higher derivatives with respect to the same or different variables.",
        example: "If f(x, y) = x² + y², then the second partial derivative with respect to x is 2.",
        code: "",
        output: "",
        important: "Higher-order derivatives help study the behavior of functions."
    },
    {
        title: "Chain Rule",
        definition: "The multivariable chain rule is used to differentiate composite functions involving dependent variables.",
        explanation: "It calculates how changes in one variable affect another through intermediate variables.",
        example: "If z = x² + y² and x and y depend on t, the chain rule helps calculate dz/dt.",
        code: "",
        output: "",
        important: "The chain rule is useful for differentiating composite multivariable functions."
    },
    {
        title: "Gradient and Directional Derivatives",
        definition: "The gradient is a vector containing the partial derivatives of a function.",
        explanation: "A directional derivative measures the rate of change of a function in a specified direction.",
        example: "For f(x, y) = x² + y², the gradient is (2x, 2y).",
        code: "",
        output: "",
        important: "The gradient points in the direction of the greatest increase of a differentiable function."
    },
    {
        title: "Maxima and Minima of Multivariable Functions",
        definition: "Maxima and minima are the highest and lowest values of a function in a specified region.",
        explanation: "Critical points are studied using partial derivatives and second-derivative tests.",
        example: "The function f(x, y) = x² + y² has a minimum at (0, 0).",
        code: "",
        output: "",
        important: "Optimization helps find maximum and minimum values."
    },
    {
        title: "Double Integrals",
        definition: "A double integral is an integral calculated over a two-dimensional region.",
        explanation: "It is used to calculate quantities such as area, volume under a surface, and total accumulated values.",
        example: "A double integral can calculate the volume under a surface over a rectangular region.",
        code: "",
        output: "",
        important: "Double integrals extend integration to two variables."
    },
    {
        title: "Triple Integrals and Applications",
        definition: "A triple integral is an integral involving three variables over a three-dimensional region.",
        explanation: "It is used to calculate volume, mass, and other quantities in three-dimensional space.",
        example: "A triple integral can calculate the volume of a solid region.",
        code: "",
        output: "",
        important: "Triple integrals are useful for solving three-dimensional mathematical problems."
    }
],
"Theory of Automata": [
    {
        title: "Introduction to Theory of Automata",
        definition: "Theory of Automata is a branch of computer science that studies abstract machines and computational models.",
        explanation: "It explains how machines process input symbols and recognize patterns or languages.",
        example: "A machine that checks whether a binary string ends with 01.",
        code: "",
        output: "",
        important: "Automata theory provides the mathematical foundation of computation."
    },
    {
        title: "Basic Concepts of Automata",
        definition: "Automata are abstract mathematical models used to represent computing machines.",
        explanation: "Important concepts include alphabets, strings, languages, states, and transitions.",
        example: "The alphabet {0, 1} contains two symbols.",
        code: "",
        output: "",
        important: "Alphabet, string, language, and state are basic concepts of automata."
    },
    {
        title: "Alphabets, Strings, and Languages",
        definition: "An alphabet is a finite set of symbols, a string is a finite sequence of symbols, and a language is a set of strings.",
        explanation: "Strings are formed using symbols from an alphabet. A language contains strings that follow specified rules.",
        example: "If Σ = {a, b}, then ab and ba are strings over Σ.",
        code: "",
        output: "",
        important: "Languages are sets of strings over an alphabet."
    },
    {
        title: "Finite Automata",
        definition: "Finite Automata are mathematical machines with a finite number of states.",
        explanation: "They read input symbols one by one and change states according to transition rules.",
        example: "A finite automaton can recognize binary strings containing an even number of zeros.",
        code: "",
        output: "",
        important: "Finite automata are used to recognize regular languages."
    },
    {
        title: "Deterministic Finite Automata (DFA)",
        definition: "DFA is a finite automaton in which each state has exactly one transition for every input symbol.",
        explanation: "Its behavior is deterministic because the next state is uniquely determined by the current state and input.",
        example: "A DFA can recognize binary strings ending in 1.",
        code: "",
        output: "",
        important: "A DFA has exactly one defined transition for each state and input symbol."
    },
    {
        title: "Non-Deterministic Finite Automata (NFA)",
        definition: "NFA is a finite automaton that may have multiple possible transitions for an input symbol.",
        explanation: "An NFA can have zero, one, or several transitions for a state and input symbol.",
        example: "An NFA may follow different possible paths while reading a string.",
        code: "",
        output: "",
        important: "NFA allows multiple possible transitions."
    },
    {
        title: "DFA and NFA Conversion",
        definition: "DFA and NFA conversion is the process of representing an NFA as an equivalent DFA.",
        explanation: "The subset construction method creates DFA states from sets of NFA states.",
        example: "An NFA with several possible transitions can be converted into a DFA using subsets of states.",
        code: "",
        output: "",
        important: "Every NFA has an equivalent DFA that recognizes the same language."
    },
    {
        title: "Regular Expressions",
        definition: "A regular expression is a formal notation used to describe regular languages.",
        explanation: "It uses operations such as union, concatenation, and Kleene star.",
        example: "The expression (0+1)* represents all binary strings, including the empty string.",
        code: "",
        output: "",
        important: "Regular expressions describe patterns in regular languages."
    },
    {
        title: "Regular Languages",
        definition: "A regular language is a language that can be recognized by a finite automaton.",
        explanation: "Regular languages can also be described using regular expressions and regular grammars.",
        example: "The set of all binary strings ending in 0 is a regular language.",
        code: "",
        output: "",
        important: "Finite automata and regular expressions describe the same class of languages."
    },
    {
        title: "Pumping Lemma for Regular Languages",
        definition: "The Pumping Lemma is a property used to show that certain languages are not regular.",
        explanation: "It states that sufficiently long strings in a regular language can be divided into parts that satisfy specific repetition conditions.",
        example: "The language {0ⁿ1ⁿ | n ≥ 0} is commonly shown to be non-regular using the Pumping Lemma.",
        code: "",
        output: "",
        important: "The Pumping Lemma is mainly used to prove that a language is not regular."
    },
    {
        title: "Context-Free Grammars",
        definition: "A Context-Free Grammar (CFG) is a formal grammar used to generate context-free languages.",
        explanation: "A CFG consists of variables, terminals, production rules, and a start symbol.",
        example: "S → aSb | ε is a grammar that generates strings with equal numbers of a's followed by b's.",
        code: "",
        output: "",
        important: "CFGs are important in programming language syntax."
    },
    {
        title: "Pushdown Automata",
        definition: "A Pushdown Automaton (PDA) is an automaton that uses a stack as additional memory.",
        explanation: "It is more powerful than a finite automaton and can recognize context-free languages.",
        example: "A PDA can recognize balanced parentheses by using a stack.",
        code: "",
        output: "",
        important: "A stack gives a PDA additional memory for processing input."
    }
],
"Computer Architecture": [
    {
        title: "Introduction to Computer Architecture",
        definition: "Computer Architecture describes the design and organization of a computer system from the programmer's perspective.",
        explanation: "It explains how the CPU, memory, instructions, and input/output systems work together.",
        example: "The architecture of a computer determines how it processes instructions and manages data.",
        code: "",
        output: "",
        important: "Computer Architecture defines the structure and behavior of a computer system."
    },
    {
        title: "Von Neumann Architecture",
        definition: "Von Neumann Architecture is a computer design in which instructions and data are stored in the same memory.",
        explanation: "Its main components include the CPU, memory, input devices, and output devices.",
        example: "A general-purpose computer commonly follows the stored-program concept.",
        code: "",
        output: "",
        important: "Von Neumann Architecture uses shared memory for instructions and data."
    },
    {
        title: "Harvard Architecture",
        definition: "Harvard Architecture uses separate memory spaces for instructions and data.",
        explanation: "It can allow instruction and data access to occur independently.",
        example: "Some microcontrollers use Harvard-style architecture.",
        code: "",
        output: "",
        important: "Harvard Architecture separates instruction memory from data memory."
    },
    {
        title: "Instruction Set Architecture (ISA)",
        definition: "ISA is the interface between software and the processor hardware.",
        explanation: "It defines machine instructions, registers, data types, and addressing modes.",
        example: "The x86 and ARM instruction sets are examples of ISA families.",
        code: "",
        output: "",
        important: "ISA defines the instructions a processor can execute."
    },
    {
        title: "Instruction Formats and Types",
        definition: "An instruction format describes how machine instructions are represented in binary.",
        explanation: "Instructions may contain operation codes, register fields, and address or immediate fields.",
        example: "An ADD instruction tells the processor to perform an addition operation.",
        code: "",
        output: "",
        important: "Instruction formats define how the CPU interprets machine instructions."
    },
    {
        title: "CPU Registers",
        definition: "Registers are small and very fast storage locations inside the processor.",
        explanation: "They temporarily hold data, addresses, and instructions during processing.",
        example: "The Program Counter stores the address of the next instruction.",
        code: "",
        output: "",
        important: "Registers provide fast storage for CPU operations."
    },
    {
        title: "Pipelining",
        definition: "Pipelining is a technique that overlaps different stages of instruction execution.",
        explanation: "It divides instruction processing into stages so multiple instructions can be in progress at the same time.",
        example: "While one instruction is being decoded, another may be fetched.",
        code: "",
        output: "",
        important: "Pipelining can improve processor instruction throughput."
    },
    {
        title: "Memory Hierarchy and Cache",
        definition: "Memory hierarchy organizes storage according to speed, capacity, and cost.",
        explanation: "Registers, cache, RAM, and secondary storage form common levels of the hierarchy.",
        example: "Cache stores frequently used data to reduce access time.",
        code: "",
        output: "",
        important: "Cache memory helps reduce average memory access time."
    },
    {
        title: "Main Memory and Secondary Storage",
        definition: "Main memory stores data and instructions currently needed by the computer, while secondary storage provides long-term storage.",
        explanation: "RAM is volatile, whereas SSDs and hard drives retain data without power.",
        example: "A running application uses RAM, while its saved files remain on an SSD.",
        code: "",
        output: "",
        important: "Main memory and secondary storage serve different purposes."
    },
    {
        title: "Input and Output Organization",
        definition: "Input and Output organization describes how the processor communicates with external devices.",
        explanation: "Common methods include programmed I/O, interrupt-driven I/O, and Direct Memory Access (DMA).",
        example: "A keyboard sends input to a computer through an I/O interface.",
        code: "",
        output: "",
        important: "I/O organization enables communication between the CPU and peripherals."
    },
    {
        title: "Parallel Processing and Multiprocessors",
        definition: "Parallel processing performs multiple computations at the same time.",
        explanation: "Multiprocessor systems contain two or more processing units that can work together.",
        example: "A multicore processor can execute tasks across multiple cores.",
        code: "",
        output: "",
        important: "Parallel processing can improve performance for suitable workloads."
    },
    {
        title: "Computer Performance and Evaluation",
        definition: "Computer performance evaluation measures how effectively a computer completes tasks.",
        explanation: "Important measures include execution time, clock rate, throughput, and processor utilization.",
        example: "Benchmark programs compare how quickly different processors complete similar tasks.",
        code: "",
        output: "",
        important: "Performance depends on processor design, memory, software, and workload."
    }
],
"Web Technologies": [
    {
        title: "Introduction to Web Technologies",
        definition: "Web Technologies are tools, languages, and techniques used to create and operate websites and web applications.",
        explanation: "They include HTML, CSS, JavaScript, web servers, browsers, and databases.",
        example: "A university website uses HTML for structure, CSS for design, and JavaScript for interaction.",
        code: "",
        output: "",
        important: "Web technologies make websites and web applications possible."
    },
    {
        title: "How the World Wide Web Works",
        definition: "The World Wide Web is a system of interconnected web pages accessed through the internet.",
        explanation: "A browser sends a request to a web server, which returns the requested resources.",
        example: "Opening a university website sends a request to its web server.",
        code: "",
        output: "",
        important: "The Web uses browsers, servers, and internet communication protocols."
    },
    {
        title: "HTML Fundamentals",
        definition: "HTML stands for HyperText Markup Language and defines the structure of web pages.",
        explanation: "HTML uses elements and tags to organize headings, paragraphs, images, links, and forms.",
        example: "The h1 element creates a main heading on a web page.",
        code: "",
        output: "",
        important: "HTML provides the structure and content of a webpage."
    },
    {
        title: "HTML Forms and Semantic Elements",
        definition: "HTML forms collect user information, while semantic elements describe the meaning of webpage content.",
        explanation: "Forms use elements such as input, label, and button. Semantic elements include header, nav, main, section, and footer.",
        example: "A student registration page can use a form to collect a student's information.",
        code: "",
        output: "",
        important: "Forms collect data and semantic HTML improves page structure."
    },
    {
        title: "CSS Fundamentals",
        definition: "CSS stands for Cascading Style Sheets and controls the appearance of web pages.",
        explanation: "CSS manages colors, fonts, spacing, borders, backgrounds, and layouts.",
        example: "CSS can change a webpage heading's color and font size.",
        code: "",
        output: "",
        important: "CSS makes web pages attractive and well organized."
    },
    {
        title: "CSS Layout and Responsive Design",
        definition: "Responsive design allows websites to adjust to different screen sizes and devices.",
        explanation: "CSS Flexbox, Grid, media queries, and relative units help create responsive layouts.",
        example: "A navigation menu may change its layout when viewed on a mobile phone.",
        code: "",
        output: "",
        important: "Responsive design improves usability on mobile, tablet, and desktop screens."
    },
    {
        title: "JavaScript Fundamentals",
        definition: "JavaScript is a programming language used to add behavior and interactivity to web pages.",
        explanation: "It supports variables, data types, operators, conditions, loops, functions, and objects.",
        example: "JavaScript can calculate the total price of items in a shopping cart.",
        code: "",
        output: "",
        important: "JavaScript makes websites interactive and dynamic."
    },
    {
        title: "Document Object Model (DOM)",
        definition: "DOM is a programming interface that represents an HTML document as a tree of objects.",
        explanation: "JavaScript can use the DOM to access and change webpage elements, content, and styles.",
        example: "A button click can change the text of a heading using JavaScript.",
        code: "",
        output: "",
        important: "DOM allows JavaScript to interact with webpage elements."
    },
    {
        title: "Client-Side and Server-Side Scripting",
        definition: "Client-side scripting runs in the user's browser, while server-side scripting runs on a web server.",
        explanation: "Client-side code handles interface interactions, while server-side code commonly handles databases and business logic.",
        example: "JavaScript can validate a form in the browser, while a server processes the submitted information.",
        code: "",
        output: "",
        important: "Modern web applications often combine client-side and server-side technologies."
    },
    {
        title: "Web Servers and Hosting",
        definition: "A web server stores, processes, and delivers website resources to clients.",
        explanation: "Web hosting makes website files available over the internet. Servers can handle requests for pages and other resources.",
        example: "A university website is hosted on a server so students can access it online.",
        code: "",
        output: "",
        important: "Web servers deliver website content to users."
    },
    {
        title: "HTTP, HTTPS, and Web Communication",
        definition: "HTTP is a protocol used for communication between web clients and servers. HTTPS adds encryption through TLS.",
        explanation: "HTTP methods include GET and POST. HTTPS helps protect information exchanged between a browser and a server.",
        example: "A browser uses HTTPS when securely opening an online student portal.",
        code: "",
        output: "",
        important: "HTTPS protects web communication through encryption."
    },
    {
        title: "Web Security and Website Deployment",
        definition: "Web security protects websites and their users from common online threats. Deployment makes a website available to its intended users.",
        explanation: "Important practices include input validation, access control, secure authentication, updates, and secure hosting.",
        example: "Testing a student portal before publishing it on a web server.",
        code: "",
        output: "",
        important: "Secure development and proper deployment are essential for reliable websites."
    }
],
"Technical & Business Writing": [
    {
        title: "Introduction to Technical and Business Writing",
        definition: "Technical and Business Writing is a form of professional communication used to share information clearly and effectively.",
        explanation: "It is used in workplaces, educational institutions, organizations, and businesses.",
        example: "Writing a project report or a business proposal.",
        code: "",
        output: "",
        important: "Professional writing should be clear, accurate, and organized."
    },
    {
        title: "Principles of Effective Writing",
        definition: "Effective writing communicates ideas in a clear and understandable way.",
        explanation: "Important principles include clarity, conciseness, correctness, completeness, and coherence.",
        example: "Using simple and direct sentences in a professional email.",
        code: "",
        output: "",
        important: "Good writing avoids unnecessary words and unclear statements."
    },
    {
        title: "Audience and Purpose Analysis",
        definition: "Audience analysis identifies who will read a document, while purpose analysis identifies why it is being written.",
        explanation: "Writers select appropriate language, tone, and detail according to their readers and goals.",
        example: "A technical report for engineers may use technical terms, while a general notice uses simple language.",
        code: "",
        output: "",
        important: "Always consider the audience and purpose before writing."
    },
    {
        title: "Business Letters",
        definition: "A business letter is a formal written message used for professional communication.",
        explanation: "It commonly includes the sender's details, date, recipient's details, subject, greeting, body, closing, and signature.",
        example: "Writing a formal letter to request information from an organization.",
        code: "",
        output: "",
        important: "Business letters should follow a professional format and tone."
    },
    {
        title: "Professional Emails",
        definition: "A professional email is an electronic message used for formal workplace or academic communication.",
        explanation: "It includes a meaningful subject, appropriate greeting, clear message, polite closing, and correct recipient.",
        example: "Sending an email to a teacher about an assignment submission.",
        code: "",
        output: "",
        important: "Professional emails should be brief, polite, and clear."
    },
    {
        title: "Reports and Report Writing",
        definition: "A report is an organized document that presents information, findings, and sometimes recommendations.",
        explanation: "Common sections include title, introduction, objectives, methodology, findings, conclusion, and recommendations.",
        example: "Writing a report about a university computer laboratory.",
        code: "",
        output: "",
        important: "Reports present information in a structured and factual manner."
    },
    {
        title: "Memos and Notices",
        definition: "A memo is a short internal message, while a notice communicates important information to a group of people.",
        explanation: "Memos are commonly used within organizations, whereas notices announce events, instructions, or changes.",
        example: "A university notice announcing an examination schedule.",
        code: "",
        output: "",
        important: "Memos and notices should communicate information directly."
    },
    {
        title: "Proposals and Business Plans",
        definition: "A proposal is a document that presents a suggested project, solution, or course of action.",
        explanation: "It may include the problem, objectives, proposed solution, resources, timeline, and expected outcomes.",
        example: "Preparing a proposal for developing a student learning website.",
        code: "",
        output: "",
        important: "A good proposal explains what is planned and why it is useful."
    },
    {
        title: "Technical Documentation",
        definition: "Technical documentation explains how a product, system, or process works.",
        explanation: "It includes user manuals, installation guides, system descriptions, and technical instructions.",
        example: "Writing instructions explaining how to use a university website.",
        code: "",
        output: "",
        important: "Technical documentation helps users understand and operate systems."
    },
    {
        title: "Meeting Minutes and Agendas",
        definition: "An agenda lists the topics to be discussed in a meeting, while minutes record what happened during the meeting.",
        explanation: "Minutes commonly include the date, participants, discussion points, decisions, and assigned tasks.",
        example: "Recording decisions made during a software project team meeting.",
        code: "",
        output: "",
        important: "Agendas organize meetings and minutes preserve important decisions."
    },
    {
        title: "CV, Resume, and Cover Letters",
        definition: "A CV or resume presents a person's education, skills, experience, and achievements. A cover letter introduces the applicant.",
        explanation: "These documents are used when applying for jobs, internships, and academic opportunities.",
        example: "Preparing a CV for a computer science internship.",
        code: "",
        output: "",
        important: "Career documents should be accurate, relevant, and professionally formatted."
    },
    {
        title: "Editing, Proofreading, and Business Presentation",
        definition: "Editing improves the content and structure of writing, while proofreading checks final errors.",
        explanation: "Writers review grammar, spelling, punctuation, formatting, and clarity before sharing a document. Business presentations communicate information to an audience using organized slides and speech.",
        example: "Checking a project report for spelling mistakes before submission.",
        code: "",
        output: "",
        important: "Reviewing written work improves accuracy and professionalism."
    }
],
"Professional Practices": [
    {
        title: "Introduction to Professional Practices",
        definition: "Professional Practices are the standards, behaviors, and responsibilities expected from individuals in a professional environment.",
        explanation: "They include professional conduct, ethical behavior, communication, teamwork, and responsibility.",
        example: "A software developer completes assigned work honestly and on time.",
        code: "",
        output: "",
        important: "Professional practices help individuals work responsibly and effectively."
    },
    {
        title: "Professional Ethics",
        definition: "Professional Ethics are moral principles that guide behavior in a workplace.",
        explanation: "They include honesty, fairness, respect, confidentiality, and accountability.",
        example: "A developer does not misuse private information belonging to users.",
        code: "",
        output: "",
        important: "Ethical behavior builds trust and professional credibility."
    },
    {
        title: "Code of Conduct",
        definition: "A Code of Conduct is a set of rules and guidelines that describes acceptable professional behavior.",
        explanation: "It may cover workplace behavior, communication, respect, responsibility, and proper use of organizational resources.",
        example: "Following university laboratory rules while working on a group project.",
        code: "",
        output: "",
        important: "A code of conduct promotes respectful and responsible behavior."
    },
    {
        title: "Professional Communication",
        definition: "Professional Communication is the exchange of information in a clear and respectful manner.",
        explanation: "It includes verbal, written, non-verbal, and digital communication.",
        example: "Explaining a software project's progress during a team meeting.",
        code: "",
        output: "",
        important: "Clear communication reduces misunderstandings."
    },
    {
        title: "Teamwork and Collaboration",
        definition: "Teamwork is the process of working together to achieve a common goal.",
        explanation: "Successful teamwork requires cooperation, trust, shared responsibility, and respect for different ideas.",
        example: "Four students divide website development tasks and combine their work.",
        code: "",
        output: "",
        important: "Collaboration helps teams achieve shared objectives."
    },
    {
        title: "Leadership and Decision Making",
        definition: "Leadership is the ability to guide and motivate people, while decision making involves selecting an appropriate course of action.",
        explanation: "Good leaders communicate goals, consider different opinions, solve problems, and take responsibility.",
        example: "A project leader assigns tasks according to team members' abilities.",
        code: "",
        output: "",
        important: "Responsible leadership supports effective teamwork."
    },
    {
        title: "Time Management",
        definition: "Time Management is the process of planning and organizing time to complete tasks efficiently.",
        explanation: "Techniques include setting priorities, creating schedules, dividing large tasks, and avoiding unnecessary delays.",
        example: "Preparing a weekly study timetable for university subjects.",
        code: "",
        output: "",
        important: "Effective time management improves productivity."
    },
    {
        title: "Workplace Diversity and Respect",
        definition: "Workplace diversity refers to differences among people, while inclusion means treating everyone fairly and respectfully.",
        explanation: "Professional environments should support equal opportunities, cooperation, and respect for different perspectives.",
        example: "Listening respectfully to every team member during a project discussion.",
        code: "",
        output: "",
        important: "Respect and inclusion create a positive working environment."
    },
    {
        title: "Intellectual Property and Copyright",
        definition: "Intellectual Property refers to creations of the mind that may receive legal protection.",
        explanation: "It includes copyrights, patents, trademarks, and trade secrets. Professionals should respect ownership and licensing rules.",
        example: "Giving proper credit when using an image or code under an applicable license.",
        code: "",
        output: "",
        important: "Respecting intellectual property prevents plagiarism and misuse."
    },
    {
        title: "Privacy and Data Protection",
        definition: "Privacy and Data Protection involve safeguarding personal and confidential information.",
        explanation: "Professionals should collect only necessary data, restrict access, and use information responsibly.",
        example: "A student database should only be accessible to authorized users.",
        code: "",
        output: "",
        important: "Protecting personal data is an important professional responsibility."
    },
    {
        title: "Social Responsibility and Sustainability",
        definition: "Social Responsibility means considering the effects of professional decisions on society and the environment.",
        explanation: "Professionals should support responsible technology use, accessibility, sustainability, and public well-being.",
        example: "Designing an accessible website that works efficiently on different devices.",
        code: "",
        output: "",
        important: "Technology professionals should consider the wider impact of their work."
    },
    {
        title: "Career Development and Professional Growth",
        definition: "Professional Growth is the continuous improvement of knowledge, skills, and career abilities.",
        explanation: "It includes lifelong learning, certifications, internships, networking, feedback, and portfolio development.",
        example: "A computer science student learns new programming tools and builds practical projects.",
        code: "",
        output: "",
        important: "Continuous learning helps professionals adapt to changing technology."
    }
],
"Compiler Construction": [
    {
        title: "Introduction to Compiler Construction",
        definition: "Compiler Construction is the study of designing and developing compilers that translate source code into machine code.",
        explanation: "A compiler converts a program written in a high-level language, such as C++, into a form that a computer can understand and execute.",
        example: "A C++ compiler translates C++ source code into machine instructions.",
        code: "",
        output: "",
        important: "A compiler translates source code into target code."
    },
    {
        title: "Phases of a Compiler",
        definition: "Compiler phases are the different stages used to translate source code.",
        explanation: "The main phases include lexical analysis, syntax analysis, semantic analysis, intermediate code generation, code optimization, and code generation.",
        example: "A compiler first identifies tokens and then checks the program structure.",
        code: "",
        output: "",
        important: "Each compiler phase performs a specific task."
    },
    {
        title: "Lexical Analysis",
        definition: "Lexical analysis is the first phase of a compiler.",
        explanation: "It reads source code and converts it into tokens such as keywords, identifiers, operators, and constants.",
        example: "In int age = 20;, int is a keyword, age is an identifier, and 20 is a constant.",
        code: "",
        output: "",
        important: "The lexical analyzer is also called a scanner."
    },
    {
        title: "Tokens and Lexemes",
        definition: "A token is a category of a programming element, while a lexeme is the actual text that matches that category.",
        explanation: "Tokens help the compiler identify different parts of a program.",
        example: "In total = 50;, total is an identifier token and 50 is a number token.",
        code: "",
        output: "",
        important: "Tokens are produced during lexical analysis."
    },
    {
        title: "Syntax Analysis",
        definition: "Syntax analysis checks whether source code follows the grammar rules of a programming language.",
        explanation: "The parser receives tokens and builds a structure called a parse tree or syntax tree.",
        example: "The statement int x = 10; follows a valid declaration structure.",
        code: "",
        output: "",
        important: "Syntax analysis is also called parsing."
    },
    {
        title: "Context-Free Grammar",
        definition: "Context-Free Grammar (CFG) is a set of production rules used to describe the syntax of a language.",
        explanation: "CFG helps define how valid expressions and statements can be formed.",
        example: "A simple rule can be E → E + T or E → T.",
        code: "",
        output: "",
        important: "CFG is widely used in compiler design."
    },
    {
        title: "Semantic Analysis",
        definition: "Semantic analysis checks the meaning and logical correctness of a program.",
        explanation: "It checks issues such as undeclared variables, incompatible data types, and incorrect use of identifiers.",
        example: "Assigning a text value to an integer variable may cause a type error.",
        code: "",
        output: "",
        important: "Semantic analysis checks program meaning, not just grammar."
    },
    {
        title: "Symbol Table",
        definition: "A symbol table is a data structure used by a compiler to store information about identifiers.",
        explanation: "It stores details such as variable names, data types, scope, and memory-related information.",
        example: "For int marks = 90;, the symbol table stores marks as an integer variable.",
        code: "",
        output: "",
        important: "Symbol tables help different compiler phases."
    },
    {
        title: "Intermediate Code Generation",
        definition: "Intermediate code generation converts source code into an intermediate representation.",
        explanation: "This representation makes it easier for the compiler to optimize and translate the program into target machine code.",
        example: "An expression such as a + b * c can be represented using three-address instructions.",
        code: "",
        output: "",
        important: "Intermediate code is independent of the final machine architecture."
    },
    {
        title: "Code Optimization",
        definition: "Code optimization improves intermediate code to make the program more efficient.",
        explanation: "It may reduce unnecessary calculations, remove unused code, and improve execution efficiency without changing the program's intended result.",
        example: "The expression 5 * 2 can be simplified to 10.",
        code: "",
        output: "",
        important: "Optimization aims to improve efficiency while preserving program behavior."
    },
    {
        title: "Code Generation",
        definition: "Code generation is the compiler phase that produces target code.",
        explanation: "The compiler converts the intermediate representation into machine code or another target form.",
        example: "Intermediate instructions are translated into instructions for a target processor.",
        code: "",
        output: "",
        important: "Code generation produces the final target code."
    },
    {
        title: "Compiler vs Interpreter",
        definition: "A compiler and an interpreter are two different ways of translating and executing programs.",
        explanation: "A compiler generally translates a program into target code before execution, while an interpreter executes instructions through an interpreter during runtime.",
        example: "C++ commonly uses compilation, while Python commonly uses an interpreter-based execution process.",
        code: "",
        output: "",
        important: "Both help computers execute programs written in programming languages."
    }
],
"Parallel & Distributed Computing": [
    {
        title: "Introduction to Parallel Computing",
        definition: "Parallel computing is a method in which multiple processing tasks are performed at the same time.",
        explanation: "It divides a large problem into smaller tasks that can run simultaneously on multiple processors or cores.",
        example: "A computer with multiple CPU cores can process different tasks simultaneously.",
        code: "",
        output: "",
        important: "Parallel computing improves processing speed for suitable tasks."
    },
    {
        title: "Introduction to Distributed Computing",
        definition: "Distributed computing is a system in which multiple independent computers work together to complete tasks.",
        explanation: "These computers communicate through a network and share resources to solve problems.",
        example: "Cloud computing platforms use distributed systems to provide services.",
        code: "",
        output: "",
        important: "Distributed systems consist of multiple connected computers."
    },
    {
        title: "Parallel vs Distributed Computing",
        definition: "Parallel and distributed computing are approaches used to perform multiple computing tasks.",
        explanation: "Parallel computing commonly uses multiple processors within a closely connected system, while distributed computing uses independent networked computers.",
        example: "Multiple CPU cores represent parallel computing, while connected computers in a network represent distributed computing.",
        code: "",
        output: "",
        important: "Their main difference is how processing resources are organized."
    },
    {
        title: "Types of Parallelism",
        definition: "Parallelism refers to performing multiple operations at the same time.",
        explanation: "Common types include data parallelism, task parallelism, and instruction-level parallelism.",
        example: "Data parallelism applies the same operation to different parts of a dataset.",
        code: "",
        output: "",
        important: "Different types of parallelism support different computing tasks."
    },
    {
        title: "Multi-Core and Multiprocessor Systems",
        definition: "A multi-core system contains multiple processing cores, while a multiprocessor system contains multiple processors.",
        explanation: "These systems allow different tasks to execute concurrently and improve computing performance.",
        example: "A quad-core CPU contains four processing cores.",
        code: "",
        output: "",
        important: "Multiple cores can execute multiple tasks efficiently."
    },
    {
        title: "Shared and Distributed Memory",
        definition: "Memory architecture describes how processors access and share data.",
        explanation: "In shared-memory systems, processors access a common memory space. In distributed-memory systems, each processor or computer has its own memory.",
        example: "A multi-core computer may use shared memory, while a cluster may use distributed memory.",
        code: "",
        output: "",
        important: "Memory architecture affects communication and performance."
    },
    {
        title: "Process and Thread Management",
        definition: "Process and thread management controls the execution of tasks in a computing system.",
        explanation: "A process is a running program, while a thread is a smaller execution unit within a process.",
        example: "A web browser can use separate threads for different activities.",
        code: "",
        output: "",
        important: "Threads help applications perform multiple activities."
    },
    {
        title: "Synchronization",
        definition: "Synchronization coordinates multiple processes or threads that access shared resources.",
        explanation: "It prevents conflicts when multiple tasks try to use the same data or resource.",
        example: "A lock can ensure that only one thread updates shared data at a time.",
        code: "",
        output: "",
        important: "Synchronization helps maintain data consistency."
    },
    {
        title: "Inter-Process Communication",
        definition: "Inter-Process Communication (IPC) allows processes to exchange information.",
        explanation: "Processes can communicate using mechanisms such as message passing, shared memory, and pipes.",
        example: "Two applications may exchange information through messages.",
        code: "",
        output: "",
        important: "IPC supports cooperation between processes."
    },
    {
        title: "Distributed System Architecture",
        definition: "Distributed system architecture describes how components of a distributed system are organized.",
        explanation: "Common architectures include client-server, peer-to-peer, and multi-tier systems.",
        example: "A web application often uses a client-server architecture.",
        code: "",
        output: "",
        important: "Architecture defines how distributed components communicate."
    },
    {
        title: "Load Balancing and Fault Tolerance",
        definition: "Load balancing distributes workloads, while fault tolerance helps a system continue working when a component fails.",
        explanation: "These techniques improve reliability and resource utilization in distributed systems.",
        example: "A web service can distribute user requests across multiple servers.",
        code: "",
        output: "",
        important: "Both techniques help improve system availability and performance."
    },
    {
        title: "Applications of Parallel and Distributed Computing",
        definition: "Parallel and distributed computing are used to solve complex problems and provide large-scale services.",
        explanation: "They are widely used in scientific research, artificial intelligence, cloud platforms, big data, and weather forecasting.",
        example: "Large scientific simulations use many processors to perform calculations.",
        code: "",
        output: "",
        important: "These computing approaches support modern large-scale applications."
    }
],
"Web Engineering": [
    {
        title: "Introduction to Web Engineering",
        definition: "Web Engineering is the systematic approach to developing, designing, testing, and maintaining web applications.",
        explanation: "It combines software engineering principles with web technologies to create reliable, secure, and user-friendly websites.",
        example: "An online shopping website is developed using web engineering principles.",
        code: "",
        output: "",
        important: "Web Engineering focuses on the complete web development process."
    },
    {
        title: "Web Application Architecture",
        definition: "Web application architecture describes the structure and working of a web application.",
        explanation: "It commonly includes the presentation layer, application or business logic layer, and data layer.",
        example: "A shopping website has a user interface, order processing system, and database.",
        code: "",
        output: "",
        important: "Architecture organizes the components of a web application."
    },
    {
        title: "Client-Server Model",
        definition: "The client-server model is a system in which clients request services and servers provide them.",
        explanation: "A browser acts as a client by sending requests to a web server, which processes requests and returns responses.",
        example: "When a user opens a website, the browser requests its content from a server.",
        code: "",
        output: "",
        important: "Clients request services while servers respond."
    },
    {
        title: "Web Development Process",
        definition: "The web development process consists of organized steps used to build a web application.",
        explanation: "The main steps include planning, requirement analysis, design, development, testing, deployment, and maintenance.",
        example: "A university website is planned, designed, developed, tested, and then published.",
        code: "",
        output: "",
        important: "Proper planning improves the quality of web applications."
    },
    {
        title: "Requirement Analysis",
        definition: "Requirement analysis identifies the needs and expectations of users before development begins.",
        explanation: "It defines functional requirements, such as login and registration, and non-functional requirements, such as security and performance.",
        example: "A student portal may require login, course information, and result checking.",
        code: "",
        output: "",
        important: "Clear requirements help prevent development problems."
    },
    {
        title: "Web Interface Design",
        definition: "Web interface design focuses on the appearance and interaction of a website.",
        explanation: "It includes page layout, navigation menus, colors, typography, buttons, and forms.",
        example: "A student portal uses a navigation bar to access different sections.",
        code: "",
        output: "",
        important: "A good interface should be clear and easy to use."
    },
    {
        title: "Responsive Web Design",
        definition: "Responsive web design makes websites adjust to different screen sizes and devices.",
        explanation: "It uses flexible layouts, relative units, responsive images, and CSS media queries.",
        example: "A website adjusts its layout when opened on a mobile phone instead of a laptop.",
        code: "",
        output: "",
        important: "Responsive design improves the experience across devices."
    },
    {
        title: "Database Integration",
        definition: "Database integration connects a web application with a database to store and retrieve information.",
        explanation: "It allows applications to manage user accounts, records, products, and other data.",
        example: "A university portal stores student information in a database.",
        code: "",
        output: "",
        important: "Database integration supports dynamic web applications."
    },
    {
        title: "Web Application Testing",
        definition: "Web application testing checks whether a website works correctly and meets its requirements.",
        explanation: "Common testing types include functional testing, usability testing, compatibility testing, performance testing, and security testing.",
        example: "Testing a registration form to ensure it accepts valid information.",
        code: "",
        output: "",
        important: "Testing helps identify errors before deployment."
    },
    {
        title: "Web Security",
        definition: "Web security protects websites and web applications from unauthorized access and online threats.",
        explanation: "Important practices include secure authentication, input validation, access control, HTTPS, and safe data handling.",
        example: "HTTPS helps protect information exchanged between a browser and a website.",
        code: "",
        output: "",
        important: "Security should be considered throughout development."
    },
    {
        title: "Web Deployment and Hosting",
        definition: "Web deployment is the process of making a web application available to users, while hosting provides the server resources needed to run it.",
        explanation: "Deployment includes preparing files, configuring the server, connecting a domain, and publishing the application.",
        example: "Publishing a university website on a web hosting platform.",
        code: "",
        output: "",
        important: "Hosting makes a website accessible through the internet."
    },
    {
        title: "Web Maintenance and Performance",
        definition: "Web maintenance involves updating and improving a website after deployment.",
        explanation: "It includes fixing bugs, updating content, improving loading speed, monitoring security, and checking compatibility.",
        example: "Updating course information on a university website.",
        code: "",
        output: "",
        important: "Regular maintenance keeps websites reliable and up to date."
    }
],
"Cyber Security": [
    {
        title: "Introduction to Cyber Security",
        definition: "Cyber Security is the practice of protecting computers, networks, applications, and data from digital threats.",
        explanation: "It uses security technologies, policies, and practices to protect digital systems from unauthorized access and damage.",
        example: "Using strong passwords and antivirus software helps protect computer systems.",
        code: "",
        output: "",
        important: "Cyber Security protects digital information and systems."
    },
    {
        title: "Cyber Threats and Attacks",
        definition: "Cyber threats are potential dangers that can affect computer systems and digital information.",
        explanation: "Common threats include malware, phishing, ransomware, identity theft, and unauthorized access.",
        example: "A fake email asking users to reveal their account details is a phishing attempt.",
        code: "",
        output: "",
        important: "Understanding cyber threats helps organizations improve security."
    },
    {
        title: "Malware and Its Types",
        definition: "Malware is malicious software designed to harm systems or access information without permission.",
        explanation: "Common types include viruses, worms, trojans, spyware, and ransomware.",
        example: "Ransomware can make files inaccessible and demand payment.",
        code: "",
        output: "",
        important: "Updated security software can help detect malware."
    },
    {
        title: "Authentication and Authorization",
        definition: "Authentication verifies a user's identity, while authorization determines what that user is allowed to access.",
        explanation: "Authentication commonly uses passwords or verification codes. Authorization assigns permissions based on user roles.",
        example: "A student logs into a university portal and can view only permitted academic records.",
        code: "",
        output: "",
        important: "Authentication checks identity; authorization checks permissions."
    },
    {
        title: "Password Security and Multi-Factor Authentication",
        definition: "Password security protects accounts through strong and safely managed passwords.",
        explanation: "Multi-factor authentication adds another verification step, such as an authenticator code, to improve account protection.",
        example: "A user enters a password and then confirms a login using a verification code.",
        code: "",
        output: "",
        important: "Use unique passwords and enable multi-factor authentication."
    },
    {
        title: "Cryptography",
        definition: "Cryptography is the technique of protecting information using mathematical methods.",
        explanation: "It includes encryption, decryption, hashing, and digital signatures to protect confidentiality and verify information.",
        example: "Encryption converts readable information into an encoded form that requires the correct key to read.",
        code: "",
        output: "",
        important: "Cryptography supports confidentiality and data integrity."
    },
    {
        title: "Network Security",
        definition: "Network security protects computer networks from unauthorized access and misuse.",
        explanation: "It uses firewalls, secure configurations, access controls, and monitoring to protect network communication.",
        example: "A university network uses access controls to protect its internal resources.",
        code: "",
        output: "",
        important: "Network security helps protect connected devices and data."
    },
    {
        title: "Firewalls and Security Systems",
        definition: "A firewall monitors and controls incoming and outgoing network traffic according to security rules.",
        explanation: "Firewalls can be implemented through hardware or software and help prevent unauthorized network connections.",
        example: "A firewall can block network traffic that violates configured security rules.",
        code: "",
        output: "",
        important: "Firewalls are an important layer of network defense."
    },
    {
        title: "Phishing and Social Engineering",
        definition: "Social engineering uses deception to manipulate people into revealing information or performing unsafe actions.",
        explanation: "Phishing is a common form of social engineering that uses misleading emails, messages, or websites.",
        example: "A suspicious message pretending to come from a bank may ask for account information.",
        code: "",
        output: "",
        important: "Verify unexpected requests and never share verification codes."
    },
    {
        title: "Data Protection and Privacy",
        definition: "Data protection involves keeping personal and organizational information secure and using it responsibly.",
        explanation: "Important practices include access control, encryption, secure storage, and collecting only necessary information.",
        example: "A university restricts access to students' personal records to authorized staff.",
        code: "",
        output: "",
        important: "Personal information should be handled carefully and lawfully."
    },
    {
        title: "Backup and Disaster Recovery",
        definition: "Backup is the process of creating copies of important data, while disaster recovery restores systems after major disruptions.",
        explanation: "Organizations maintain backups and recovery plans to reduce data loss and service interruptions.",
        example: "A university restores academic records from a secure backup after a system failure.",
        code: "",
        output: "",
        important: "Regular backups help protect important information."
    },
    {
        title: "Cyber Ethics, Laws and Best Practices",
        definition: "Cyber ethics describes responsible behavior when using computers, networks, and digital information.",
        explanation: "It includes respecting privacy, following cyber laws, avoiding unauthorized access, respecting intellectual property, and reporting security concerns responsibly.",
        example: "A student should never access another person's account without permission.",
        code: "",
        output: "",
        important: "Responsible digital behavior is essential for a safer online environment."
    }
],
"Advanced Programming": [
    {
        title: "Introduction to Advanced Programming",
        definition: "Advanced Programming focuses on advanced programming concepts, techniques, and software development practices.",
        explanation: "It builds on basic programming knowledge and introduces more complex problem-solving methods, reusable code, and efficient software design.",
        example: "Developing a student management application using advanced programming concepts.",
        code: "",
        output: "",
        important: "Advanced programming improves problem-solving and software development skills."
    },
    {
        title: "Advanced Object-Oriented Programming",
        definition: "Advanced OOP applies object-oriented principles to design complex and reusable software systems.",
        explanation: "It uses concepts such as inheritance, polymorphism, abstraction, and encapsulation to organize programs.",
        example: "A university system may have Student, Teacher, and Staff classes.",
        code: "",
        output: "",
        important: "OOP supports modularity, reusability, and maintainability."
    },
    {
        title: "Templates and Generic Programming",
        definition: "Templates allow programmers to write reusable functions and classes that work with different data types.",
        explanation: "Generic programming reduces code duplication by allowing the same logic to operate on multiple types.",
        example: "A function template can find the maximum of two integers or two decimal values.",
        code: "",
        output: "",
        important: "Templates support type-independent reusable code in C++."
    },
    {
        title: "Exception Handling",
        definition: "Exception handling is a programming technique used to manage runtime errors.",
        explanation: "C++ provides try, throw, and catch keywords to detect and handle exceptional situations.",
        example: "A program can handle an invalid operation without terminating unexpectedly.",
        code: "",
        output: "",
        important: "Exception handling improves program reliability."
    },
    {
        title: "File Handling and Streams",
        definition: "File handling allows programs to store information in files and retrieve it later.",
        explanation: "C++ provides file stream classes such as ifstream, ofstream, and fstream.",
        example: "A student application can save student records in a text file.",
        code: "",
        output: "",
        important: "File handling supports persistent data storage."
    },
    {
        title: "Dynamic Memory Management",
        definition: "Dynamic memory management controls memory allocated while a program is running.",
        explanation: "C++ provides new and delete operators for dynamic memory allocation and deallocation. Smart pointers can help manage memory safely.",
        example: "A program may allocate memory for data whose size is known only at runtime.",
        code: "",
        output: "",
        important: "Proper memory management helps prevent memory leaks."
    },
    {
        title: "Pointers and References",
        definition: "Pointers store memory addresses, while references provide another name for an existing variable.",
        explanation: "They allow programs to work with memory directly and pass data efficiently between functions.",
        example: "A pointer can store the address of an integer variable.",
        code: "",
        output: "",
        important: "Pointers and references are important C++ programming concepts."
    },
    {
        title: "Data Structures and Algorithms",
        definition: "Data structures organize data, while algorithms define steps for solving computational problems.",
        explanation: "Common data structures include linked lists, stacks, queues, trees, and graphs. Algorithms include searching and sorting methods.",
        example: "A stack can be used to manage function calls.",
        code: "",
        output: "",
        important: "Choosing suitable data structures and algorithms improves efficiency."
    },
    {
        title: "Multithreading and Concurrency",
        definition: "Multithreading allows a program to execute multiple threads, while concurrency manages multiple tasks that make progress during overlapping periods.",
        explanation: "C++ supports multithreading through its standard thread library. Synchronization tools help coordinate shared resources.",
        example: "A desktop application may use one thread for user interaction and another for background processing.",
        code: "",
        output: "",
        important: "Concurrency requires careful coordination of shared data."
    },
    {
        title: "Software Design Patterns",
        definition: "Design patterns are reusable solutions to commonly occurring software design problems.",
        explanation: "They provide proven approaches for organizing classes and objects in maintainable software.",
        example: "The Singleton pattern restricts a class to one shared instance.",
        code: "",
        output: "",
        important: "Design patterns improve software structure and reuse."
    },
    {
        title: "Debugging and Code Optimization",
        definition: "Debugging identifies and fixes program errors, while code optimization improves program efficiency.",
        explanation: "Programmers use debugging tools, testing, and performance analysis to find problems and improve code.",
        example: "A programmer uses a debugger to locate an incorrect variable value.",
        code: "",
        output: "",
        important: "Testing and debugging help produce reliable software."
    },
    {
        title: "Advanced Programming Project",
        definition: "An advanced programming project applies programming concepts to develop a complete software solution.",
        explanation: "A project typically involves requirement analysis, design, implementation, testing, documentation, and maintenance.",
        example: "Developing a library management application using OOP, file handling, and data structures.",
        code: "",
        output: "",
        important: "Practical projects help combine multiple programming concepts."
    }
],
"Principles of Marketing": [
    {
        title: "Introduction to Marketing",
        definition: "Marketing is the process of identifying customer needs and creating value through products and services.",
        explanation: "It includes understanding customers, promoting products, building relationships, and satisfying market needs.",
        example: "A company studies customer preferences before launching a new smartphone.",
        code: "",
        output: "",
        important: "Marketing focuses on creating and delivering customer value."
    },
    {
        title: "Marketing Concepts and Orientations",
        definition: "Marketing concepts are approaches organizations use to understand markets and serve customers.",
        explanation: "Major orientations include production, product, selling, marketing, and societal marketing concepts.",
        example: "A customer-oriented company improves its products according to customer feedback.",
        code: "",
        output: "",
        important: "Modern marketing emphasizes customer satisfaction."
    },
    {
        title: "Market Research",
        definition: "Market research is the systematic collection and analysis of information about customers and markets.",
        explanation: "Businesses use surveys, interviews, observation, and secondary data to understand customer needs and market trends.",
        example: "A company conducts a survey to find out which product features customers prefer.",
        code: "",
        output: "",
        important: "Market research supports informed business decisions."
    },
    {
        title: "Consumer Buying Behavior",
        definition: "Consumer buying behavior studies how individuals select, purchase, use, and evaluate products and services.",
        explanation: "Buying decisions may be influenced by personal, cultural, social, and psychological factors.",
        example: "A student compares the price and features of different laptops before purchasing one.",
        code: "",
        output: "",
        important: "Understanding customers helps businesses serve them better."
    },
    {
        title: "Market Segmentation",
        definition: "Market segmentation is the process of dividing a large market into smaller groups of customers with similar characteristics.",
        explanation: "Common segmentation bases include geographic, demographic, psychographic, and behavioral factors.",
        example: "A clothing company creates different collections for different age groups.",
        code: "",
        output: "",
        important: "Segmentation helps businesses identify target customers."
    },
    {
        title: "Targeting and Positioning",
        definition: "Targeting selects the customer groups a business wants to serve, while positioning creates a distinct image of a product in customers' minds.",
        explanation: "Businesses evaluate market segments and develop strategies to reach suitable customers.",
        example: "A laptop brand positions one model as suitable for university students.",
        code: "",
        output: "",
        important: "STP stands for Segmentation, Targeting, and Positioning."
    },
    {
        title: "Marketing Mix – 4Ps",
        definition: "The marketing mix is a combination of strategies used to market a product or service.",
        explanation: "The traditional 4Ps are Product, Price, Place, and Promotion.",
        example: "A company decides what product to sell, its price, where to sell it, and how to promote it.",
        code: "",
        output: "",
        important: "The 4Ps are Product, Price, Place, and Promotion."
    },
    {
        title: "Product and Branding",
        definition: "A product is an offering that satisfies customer needs, while branding gives it a recognizable identity.",
        explanation: "Product decisions include quality, design, features, packaging, and brand name.",
        example: "A recognizable logo helps customers identify a company's products.",
        code: "",
        output: "",
        important: "Strong branding helps build customer recognition and trust."
    },
    {
        title: "Pricing Strategies",
        definition: "Pricing is the process of deciding how much customers should pay for a product or service.",
        explanation: "Common strategies include cost-based pricing, competition-based pricing, and value-based pricing.",
        example: "A new business may introduce a product at a competitive price to attract customers.",
        code: "",
        output: "",
        important: "Price affects customer decisions and business profitability."
    },
    {
        title: "Promotion and Advertising",
        definition: "Promotion communicates product information and encourages customers to purchase.",
        explanation: "Promotional methods include advertising, public relations, personal selling, sales promotion, and digital marketing.",
        example: "A business promotes its new product through social media advertisements.",
        code: "",
        output: "",
        important: "Promotion helps communicate product value to customers."
    },
    {
        title: "Digital Marketing",
        definition: "Digital marketing uses online platforms and digital technologies to promote products and services.",
        explanation: "It includes social media marketing, search engine optimization, email marketing, content marketing, and online advertising.",
        example: "A university uses social media to share admission announcements.",
        code: "",
        output: "",
        important: "Digital marketing helps businesses reach online audiences."
    },
    {
        title: "Customer Relationship Management",
        definition: "Customer Relationship Management (CRM) is the process of managing interactions with existing and potential customers.",
        explanation: "CRM helps businesses understand customer preferences, provide support, maintain relationships, and improve satisfaction.",
        example: "A company uses a CRM system to maintain customer records and handle complaints.",
        code: "",
        output: "",
        important: "Good customer relationships support long-term business success."
    }
],
"Analysis of Algorithms": [
    {
        title: "Introduction to Algorithms",
        definition: "An algorithm is a finite sequence of well-defined steps used to solve a problem.",
        explanation: "Analysis of Algorithms studies the correctness and efficiency of algorithms in terms of time and memory.",
        example: "A step-by-step method for finding the largest number in an array.",
        code: "",
        output: "",
        important: "An algorithm should be clear, finite, and effective."
    },
    {
        title: "Characteristics of Algorithms",
        definition: "Characteristics of algorithms are the essential properties that make an algorithm well-defined.",
        explanation: "An algorithm should have input, output, definiteness, finiteness, and effectiveness.",
        example: "An addition algorithm takes two numbers as input and produces their sum as output.",
        code: "",
        output: "",
        important: "Every algorithm must produce a result and terminate."
    },
    {
        title: "Time Complexity",
        definition: "Time complexity describes how an algorithm's running time grows as the input size increases.",
        explanation: "It helps compare algorithms without depending only on a particular computer's speed.",
        example: "A simple loop that visits every element of an array has O(n) time complexity.",
        code: "",
        output: "",
        important: "Time complexity measures growth in running time."
    },
    {
        title: "Space Complexity",
        definition: "Space complexity measures the amount of memory an algorithm requires.",
        explanation: "It includes memory used for variables, data structures, and additional storage during execution.",
        example: "Creating a second array of n elements requires O(n) additional space.",
        code: "",
        output: "",
        important: "Space complexity helps evaluate memory efficiency."
    },
    {
        title: "Asymptotic Notations",
        definition: "Asymptotic notations describe the growth rate of an algorithm as input size becomes large.",
        explanation: "The main notations are Big O, Big Omega, and Big Theta.",
        example: "O(n) represents an upper growth bound, while Theta(n) represents a tight growth bound.",
        code: "",
        output: "",
        important: "Asymptotic analysis helps compare algorithm efficiency."
    },
    {
        title: "Best, Average and Worst Case Analysis",
        definition: "These cases describe algorithm performance under different input conditions.",
        explanation: "Best case is the most favorable situation, average case represents expected performance, and worst case is the least favorable situation.",
        example: "In linear search, the target may be first, somewhere in the middle, or last in the array.",
        code: "",
        output: "",
        important: "Worst-case analysis provides an upper performance estimate."
    },
    {
        title: "Searching Algorithms",
        definition: "Searching algorithms are methods used to find a particular element in a collection of data.",
        explanation: "Common searching methods include linear search and binary search.",
        example: "Linear search checks elements one by one until the target is found.",
        code: "",
        output: "",
        important: "Binary search requires sorted data."
    },
    {
        title: "Sorting Algorithms",
        definition: "Sorting algorithms arrange data in a particular order, such as ascending or descending.",
        explanation: "Common algorithms include bubble sort, selection sort, insertion sort, merge sort, and quick sort.",
        example: "Sorting student marks from lowest to highest.",
        code: "",
        output: "",
        important: "Different sorting algorithms have different time complexities."
    },
    {
        title: "Divide and Conquer",
        definition: "Divide and Conquer is an algorithm design technique that breaks a problem into smaller subproblems.",
        explanation: "It solves the smaller problems, then combines their results to solve the original problem.",
        example: "Merge sort divides an array into smaller parts and merges them in sorted order.",
        code: "",
        output: "",
        important: "Divide, solve, and combine are its main steps."
    },
    {
        title: "Greedy Algorithms",
        definition: "A greedy algorithm makes the best available local choice at each step.",
        explanation: "It attempts to build a solution through a sequence of locally optimal decisions. It does not guarantee an optimal solution for every problem.",
        example: "A greedy method can be used for certain activity-selection problems.",
        code: "",
        output: "",
        important: "Greedy algorithms are useful when the problem has suitable greedy properties."
    },
    {
        title: "Dynamic Programming",
        definition: "Dynamic Programming solves complex problems by storing results of overlapping subproblems.",
        explanation: "It avoids repeating calculations by using techniques such as memoization and tabulation.",
        example: "The Fibonacci sequence can be calculated efficiently using dynamic programming.",
        code: "",
        output: "",
        important: "Dynamic programming reduces repeated work."
    },
    {
        title: "Graph Algorithms",
        definition: "Graph algorithms solve problems involving vertices and edges.",
        explanation: "Common graph algorithms include Breadth-First Search (BFS), Depth-First Search (DFS), and shortest-path algorithms.",
        example: "BFS can find the shortest path in an unweighted graph.",
        code: "",
        output: "",
        important: "Graph algorithms are used in networks and route planning."
    }
],
"Cloud Computing": [
    {
        title: "Introduction to Cloud Computing",
        definition: "Cloud Computing is the delivery of computing services over the internet.",
        explanation: "It provides services such as servers, storage, databases, networking, and software without requiring users to own all the physical infrastructure.",
        example: "Google Drive allows users to store and access files online.",
        code: "",
        output: "",
        important: "Cloud computing provides computing resources through the internet."
    },
    {
        title: "Characteristics of Cloud Computing",
        definition: "Characteristics of cloud computing are the features that make cloud services flexible and useful.",
        explanation: "Major characteristics include on-demand self-service, broad network access, resource pooling, rapid elasticity, and measured service.",
        example: "A user can increase cloud storage when more space is needed.",
        code: "",
        output: "",
        important: "Scalability and on-demand access are key cloud features."
    },
    {
        title: "Cloud Computing Architecture",
        definition: "Cloud architecture describes the components and structure of a cloud computing system.",
        explanation: "It includes front-end components used by clients and back-end components such as servers, storage, databases, and management systems.",
        example: "A browser connects to cloud servers to access an online application.",
        code: "",
        output: "",
        important: "Cloud architecture connects users with cloud resources."
    },
    {
        title: "Cloud Service Models",
        definition: "Cloud service models describe the types of computing services provided by cloud platforms.",
        explanation: "The three main models are Infrastructure as a Service (IaaS), Platform as a Service (PaaS), and Software as a Service (SaaS).",
        example: "An online email application is an example of SaaS.",
        code: "",
        output: "",
        important: "IaaS, PaaS, and SaaS are the main service models."
    },
    {
        title: "Cloud Deployment Models",
        definition: "Cloud deployment models describe how cloud infrastructure is made available to users.",
        explanation: "The main models are public cloud, private cloud, hybrid cloud, and community cloud.",
        example: "A company may use a private cloud for sensitive information and a public cloud for other services.",
        code: "",
        output: "",
        important: "Deployment models differ in ownership, access, and management."
    },
    {
        title: "Virtualization",
        definition: "Virtualization is a technology that creates virtual versions of computing resources.",
        explanation: "It allows one physical computer to run multiple virtual machines, each with its own operating system and applications.",
        example: "A server can host multiple virtual machines for different tasks.",
        code: "",
        output: "",
        important: "Virtualization improves resource utilization."
    },
    {
        title: "Cloud Storage and Databases",
        definition: "Cloud storage and databases allow users to store and manage information on remote cloud infrastructure.",
        explanation: "Cloud platforms provide file storage, object storage, relational databases, and other data services.",
        example: "A business stores customer records in a cloud database.",
        code: "",
        output: "",
        important: "Cloud storage supports access to data from different locations."
    },
    {
        title: "Cloud Networking",
        definition: "Cloud networking connects cloud resources, applications, and users through network technologies.",
        explanation: "It includes virtual networks, routing, load balancing, gateways, and secure connections.",
        example: "A virtual private cloud provides an isolated network environment for cloud resources.",
        code: "",
        output: "",
        important: "Cloud networking enables communication between cloud components."
    },
    {
        title: "Cloud Security",
        definition: "Cloud security protects cloud-based data, applications, and infrastructure.",
        explanation: "It includes identity management, encryption, access control, monitoring, backups, and secure configuration.",
        example: "Multi-factor authentication helps protect access to cloud accounts.",
        code: "",
        output: "",
        important: "Cloud security is a shared responsibility between providers and customers."
    },
    {
        title: "Scalability and Elasticity",
        definition: "Scalability is the ability to handle increased workload, while elasticity adjusts resources according to changing demand.",
        explanation: "Cloud platforms can add or release computing resources as application requirements change.",
        example: "An online store increases server resources during a busy shopping period.",
        code: "",
        output: "",
        important: "Scalability and elasticity help manage changing workloads."
    },
    {
        title: "Cloud Computing Providers and Applications",
        definition: "Cloud providers offer computing infrastructure and services over the internet.",
        explanation: "Popular providers include Amazon Web Services, Microsoft Azure, and Google Cloud. Their services support websites, databases, analytics, and software development.",
        example: "A developer hosts a web application using a cloud platform.",
        code: "",
        output: "",
        important: "Cloud services are widely used in modern IT systems."
    },
    {
        title: "Challenges and Future of Cloud Computing",
        definition: "Cloud computing challenges are issues that organizations may face when adopting cloud services.",
        explanation: "Challenges include data privacy, security, service availability, cost management, and vendor lock-in. Future developments include edge computing and serverless technologies.",
        example: "A company compares cloud costs and security requirements before choosing a provider.",
        code: "",
        output: "",
        important: "Careful planning helps organizations use cloud services effectively."
    }
],
"Software Testing & Quality Assurance": [
    {
        title: "Introduction to Software Testing",
        definition: "Software testing is the process of evaluating software to identify defects and verify that it meets requirements.",
        explanation: "Testing checks whether an application works correctly, produces expected results, and satisfies user needs.",
        example: "Testing a login form with valid and invalid passwords.",
        code: "",
        output: "",
        important: "Software testing helps identify defects before software release."
    },
    {
        title: "Introduction to Software Quality Assurance",
        definition: "Software Quality Assurance (SQA) is a set of planned activities that ensures software development processes meet quality standards.",
        explanation: "SQA focuses on improving development processes, following standards, reviewing work, and preventing defects.",
        example: "A development team follows coding standards and conducts regular reviews.",
        code: "",
        output: "",
        important: "Testing detects defects, while SQA focuses on preventing them."
    },
    {
        title: "Software Testing Principles",
        definition: "Software testing principles are fundamental guidelines that help make testing effective.",
        explanation: "Important principles include testing shows the presence of defects, exhaustive testing is impossible, early testing saves time, and testing depends on context.",
        example: "Testing a banking application requires different checks from testing a simple calculator.",
        code: "",
        output: "",
        important: "Testing should begin early and focus on important risks."
    },
    {
        title: "Software Testing Life Cycle",
        definition: "Software Testing Life Cycle (STLC) is a sequence of activities performed during software testing.",
        explanation: "Its main stages include requirement analysis, test planning, test case development, environment setup, test execution, and test closure.",
        example: "A team first studies requirements, prepares test cases, performs tests, and reports results.",
        code: "",
        output: "",
        important: "STLC provides an organized testing process."
    },
    {
        title: "Levels of Software Testing",
        definition: "Testing levels describe the different stages at which software is tested.",
        explanation: "The main levels are unit testing, integration testing, system testing, and acceptance testing.",
        example: "A developer tests a function separately before testing its integration with the complete application.",
        code: "",
        output: "",
        important: "Each testing level checks software at a different scope."
    },
    {
        title: "Unit Testing",
        definition: "Unit testing checks individual components or small units of software independently.",
        explanation: "It helps developers verify that functions, methods, and modules work correctly.",
        example: "Testing a function that calculates the total price of products.",
        code: "",
        output: "",
        important: "Unit testing focuses on individual software components."
    },
    {
        title: "Integration Testing",
        definition: "Integration testing checks whether different software modules work correctly when connected.",
        explanation: "It identifies problems in communication, data exchange, and interactions between integrated components.",
        example: "Testing whether a registration form correctly saves information in a database.",
        code: "",
        output: "",
        important: "Integration testing focuses on interactions between modules."
    },
    {
        title: "System and Acceptance Testing",
        definition: "System testing evaluates the complete application, while acceptance testing checks whether it meets user and business requirements.",
        explanation: "System testing examines the integrated system. Acceptance testing helps determine whether the software is ready for users.",
        example: "A university checks its complete student portal before making it available to students.",
        code: "",
        output: "",
        important: "Acceptance testing confirms whether the software meets expectations."
    },
    {
        title: "Black Box and White Box Testing",
        definition: "Black box testing examines software behavior without examining internal code, while white box testing examines internal program structure.",
        explanation: "Black box testing focuses on inputs and outputs. White box testing examines statements, branches, conditions, and paths.",
        example: "Checking a calculator's output is black box testing; checking its calculation logic is white box testing.",
        code: "",
        output: "",
        important: "Both approaches are useful for evaluating software."
    },
    {
        title: "Test Case Design and Test Data",
        definition: "A test case is a set of conditions and steps used to verify a particular software feature.",
        explanation: "A test case usually contains an ID, objective, input data, execution steps, expected result, and actual result.",
        example: "A login test case checks whether a registered user can access an account using correct credentials.",
        code: "",
        output: "",
        important: "Well-designed test cases improve testing coverage."
    },
    {
        title: "Regression, Performance and Security Testing",
        definition: "These testing types evaluate software changes, performance, and protection against security risks.",
        explanation: "Regression testing checks existing features after changes. Performance testing evaluates speed and stability. Security testing examines protection of data and systems.",
        example: "After updating a website, the team retests its login and registration features.",
        code: "",
        output: "",
        important: "Different testing types evaluate different quality attributes."
    },
    {
        title: "Bug Reporting and Defect Management",
        definition: "Defect management is the process of recording, tracking, prioritizing, and resolving software defects.",
        explanation: "A bug report includes a description, steps to reproduce, expected result, actual result, severity, and status.",
        example: "A tester reports that the registration button does not respond when clicked.",
        code: "",
        output: "",
        important: "Clear bug reports help developers resolve problems efficiently."
    }
],
"Mobile Application Development": [
    {
        title: "Introduction to Mobile Application Development",
        definition: "Mobile Application Development is the process of creating software applications for mobile devices such as smartphones and tablets.",
        explanation: "It involves designing, developing, testing, and maintaining applications for mobile operating systems.",
        example: "A university develops a mobile application where students can view their class schedules.",
        code: "",
        output: "",
        important: "Mobile applications provide services through portable devices."
    },
    {
        title: "Types of Mobile Applications",
        definition: "Mobile applications are categorized according to their development technology and platform.",
        explanation: "The main types include native applications, web applications, and hybrid applications.",
        example: "A native application is developed specifically for Android or iOS.",
        code: "",
        output: "",
        important: "Native, web, and hybrid are the main application types."
    },
    {
        title: "Mobile Operating Systems",
        definition: "A mobile operating system manages the hardware and software resources of a mobile device.",
        explanation: "Android and iOS are widely used mobile operating systems. They provide services for applications, memory, security, and device hardware.",
        example: "Android applications commonly run on Android smartphones.",
        code: "",
        output: "",
        important: "Mobile operating systems provide the environment for mobile apps."
    },
    {
        title: "Mobile Application Development Platforms",
        definition: "Development platforms provide tools and environments for building mobile applications.",
        explanation: "Common tools include Android Studio, Xcode, Flutter, and React Native.",
        example: "Android Studio provides tools for creating and testing Android applications.",
        code: "",
        output: "",
        important: "The choice of platform depends on project requirements."
    },
    {
        title: "Mobile Application Architecture",
        definition: "Mobile application architecture describes how an application's components are organized.",
        explanation: "It may include the user interface, business logic, data layer, APIs, and backend services.",
        example: "A shopping app uses a user interface, product services, and a database.",
        code: "",
        output: "",
        important: "Good architecture improves maintainability and organization."
    },
    {
        title: "User Interface and User Experience",
        definition: "User Interface (UI) describes the visual elements of an application, while User Experience (UX) describes the overall experience of using it.",
        explanation: "Mobile UI and UX design focus on clear navigation, readable content, accessibility, and easy interaction.",
        example: "A simple navigation menu helps students find their results quickly.",
        code: "",
        output: "",
        important: "Good UI and UX make applications easier to use."
    },
    {
        title: "Layouts and Mobile Navigation",
        definition: "Layouts organize visual elements, while navigation allows users to move between application screens.",
        explanation: "Mobile applications use layouts, buttons, tabs, menus, and navigation components to organize content.",
        example: "A student app may have Home, Courses, Results, and Profile screens.",
        code: "",
        output: "",
        important: "Consistent layouts and navigation improve usability."
    },
    {
        title: "Mobile Application Data Storage",
        definition: "Mobile data storage allows applications to save and retrieve information on a device or remote server.",
        explanation: "Common storage options include local files, databases, shared preferences, and cloud storage.",
        example: "A notes application saves notes so users can access them later.",
        code: "",
        output: "",
        important: "Storage methods depend on the type and amount of data."
    },
    {
        title: "APIs and Web Services",
        definition: "An Application Programming Interface (API) allows different software systems to communicate.",
        explanation: "Mobile applications use APIs to request information from servers and exchange data, often through HTTP and JSON.",
        example: "A weather application retrieves forecast information from a weather API.",
        code: "",
        output: "",
        important: "APIs connect mobile applications with external services."
    },
    {
        title: "Mobile Application Security",
        definition: "Mobile application security protects applications, devices, and user information from digital threats.",
        explanation: "Important practices include secure authentication, encrypted communication, safe data storage, and permission management.",
        example: "A banking app uses authentication to protect account access.",
        code: "",
        output: "",
        important: "Security and privacy should be considered during development."
    },
    {
        title: "Mobile Application Testing and Deployment",
        definition: "Testing checks application quality, while deployment makes the application available to users.",
        explanation: "Testing includes functional, usability, compatibility, and performance testing. Deployment may involve publishing through an application store.",
        example: "A developer tests an app on different screen sizes before publishing it.",
        code: "",
        output: "",
        important: "Testing helps ensure that an application works reliably."
    },
    {
        title: "Mobile Application Maintenance and Future Trends",
        definition: "Mobile application maintenance involves updating and improving an application after release.",
        explanation: "It includes fixing bugs, improving performance, updating security, and supporting new operating system versions. Emerging trends include AI integration, wearable applications, and augmented reality.",
        example: "A university app receives an update to support a new Android version.",
        code: "",
        output: "",
        important: "Regular maintenance keeps mobile applications useful and secure."
    }
],
"Computer Graphics": [
    {
        title: "Introduction to Computer Graphics",
        definition: "Computer Graphics is the field of computer science that deals with creating, displaying, and manipulating visual images using computers.",
        explanation: "It combines mathematics, programming, and visual design to produce two-dimensional and three-dimensional graphics.",
        example: "Computer-generated images used in games, movies, and websites.",
        code: "",
        output: "",
        important: "Computer graphics converts digital information into visual representations."
    },
    {
        title: "Applications of Computer Graphics",
        definition: "Computer graphics is used in different fields to create and display visual information.",
        explanation: "Its applications include gaming, animation, education, medical imaging, engineering, architecture, and scientific visualization.",
        example: "Architects use computer graphics to create building designs.",
        code: "",
        output: "",
        important: "Graphics has applications in science, education, entertainment, and design."
    },
    {
        title: "Graphics Display Devices",
        definition: "Graphics display devices are hardware components used to show visual information.",
        explanation: "Common display devices include monitors, projectors, LCD screens, LED screens, and OLED displays.",
        example: "A computer monitor displays images generated by a graphics system.",
        code: "",
        output: "",
        important: "Display devices present graphical output to users."
    },
    {
        title: "Pixels and Resolution",
        definition: "A pixel is the smallest addressable element of a digital image, while resolution describes the number of pixels in an image or display.",
        explanation: "Higher resolution generally provides more image detail when other factors are comparable.",
        example: "A 1920 × 1080 display contains 1920 pixels horizontally and 1080 vertically.",
        code: "",
        output: "",
        important: "Pixel count is an important factor in digital image detail."
    },
    {
        title: "Raster and Vector Graphics",
        definition: "Raster graphics are made of pixels, while vector graphics are created using mathematical shapes and paths.",
        explanation: "Raster images are commonly used for photographs, while vector graphics are useful for logos and illustrations that need resizing.",
        example: "JPEG is a raster image format, while SVG is a vector format.",
        code: "",
        output: "",
        important: "Raster graphics depend on pixels; vector graphics use mathematical descriptions."
    },
    {
        title: "Coordinate Systems",
        definition: "A coordinate system identifies positions of points in a graphical space.",
        explanation: "Computer graphics commonly uses two-dimensional and three-dimensional coordinate systems to represent objects and their locations.",
        example: "The point (4, 3) represents a position four units horizontally and three units vertically from the origin.",
        code: "",
        output: "",
        important: "Coordinates are used to position graphical objects."
    },
    {
        title: "Line and Circle Drawing Algorithms",
        definition: "Line and circle drawing algorithms determine which pixels should be displayed to represent geometric shapes.",
        explanation: "Common methods include the DDA line algorithm, Bresenham's line algorithm, and midpoint circle algorithm.",
        example: "Bresenham's algorithm efficiently selects pixels to draw a straight line.",
        code: "",
        output: "",
        important: "These algorithms are used to draw basic graphical shapes."
    },
    {
        title: "2D Transformations",
        definition: "Two-dimensional transformations change the position, size, or orientation of graphical objects in a 2D space.",
        explanation: "The main transformations are translation, rotation, scaling, reflection, and shearing.",
        example: "Moving a square to another location is an example of translation.",
        code: "",
        output: "",
        important: "2D transformations modify graphical objects."
    },
    {
        title: "Clipping and Windowing",
        definition: "Clipping removes the parts of graphical objects that lie outside a specified viewing area.",
        explanation: "Windowing defines the region of a scene to be displayed, while clipping determines which portions are visible.",
        example: "A graphics application displays only the portion of a drawing inside a selected window.",
        code: "",
        output: "",
        important: "Clipping controls which parts of objects appear on the screen."
    },
    {
        title: "Three-Dimensional Graphics",
        definition: "Three-dimensional graphics represents objects using width, height, and depth.",
        explanation: "3D graphics uses vertices, edges, faces, surfaces, lighting, and cameras to create realistic scenes.",
        example: "A 3D model of a car represents its shape and depth.",
        code: "",
        output: "",
        important: "3D graphics represents objects in three-dimensional space."
    },
    {
        title: "Projection and Viewing",
        definition: "Projection converts three-dimensional objects into two-dimensional representations for display.",
        explanation: "Common projection methods include parallel projection and perspective projection.",
        example: "Perspective projection makes distant objects appear smaller than nearby objects.",
        code: "",
        output: "",
        important: "Projection helps display 3D scenes on 2D screens."
    },
    {
        title: "Rendering, Lighting and Shading",
        definition: "Rendering is the process of generating an image from a graphical scene.",
        explanation: "Lighting and shading techniques determine how surfaces appear by simulating light, brightness, shadows, and material properties.",
        example: "A 3D scene uses lighting and shadows to make objects appear more realistic.",
        code: "",
        output: "",
        important: "Rendering produces the final visual appearance of a scene."
    }
],
"Entrepreneurship": [
    {
        title: "Introduction to Entrepreneurship",
        definition: "Entrepreneurship is the process of identifying business opportunities and creating a new business or venture.",
        explanation: "It involves innovation, planning, decision-making, risk management, and organizing resources to provide value to customers.",
        example: "A student starts an online business selling handmade products.",
        code: "",
        output: "",
        important: "Entrepreneurship converts business ideas into practical ventures."
    },
    {
        title: "Characteristics of an Entrepreneur",
        definition: "An entrepreneur is a person who identifies opportunities and organizes resources to establish a business.",
        explanation: "Important characteristics include creativity, confidence, leadership, determination, adaptability, and willingness to take calculated risks.",
        example: "A business owner identifies a customer problem and develops a useful solution.",
        code: "",
        output: "",
        important: "Entrepreneurs combine creativity with responsible decision-making."
    },
    {
        title: "Business Ideas and Opportunities",
        definition: "A business opportunity is a situation in which a product or service can satisfy a market need.",
        explanation: "Entrepreneurs identify opportunities through customer problems, market research, changing trends, and technological developments.",
        example: "Noticing that students need affordable online study resources may inspire an educational platform.",
        code: "",
        output: "",
        important: "A good business idea should address a real customer need."
    },
    {
        title: "Innovation and Creativity",
        definition: "Creativity is the ability to generate new ideas, while innovation is the process of applying useful ideas.",
        explanation: "Businesses use innovation to improve products, services, processes, and customer experiences.",
        example: "Introducing an online appointment system to reduce waiting time.",
        code: "",
        output: "",
        important: "Innovation helps businesses create value and improve solutions."
    },
    {
        title: "Market Research and Feasibility Study",
        definition: "Market research studies customers and competitors, while a feasibility study evaluates whether a business idea is practical.",
        explanation: "A feasibility study examines market demand, technical requirements, operational needs, and financial resources.",
        example: "Before opening a café, an entrepreneur studies customer demand, location, and expected expenses.",
        code: "",
        output: "",
        important: "Research reduces uncertainty before starting a business."
    },
    {
        title: "Business Model and Business Plan",
        definition: "A business model explains how a business creates and delivers value, while a business plan describes its goals and strategies.",
        explanation: "A business plan commonly includes an executive summary, product details, market analysis, operations, marketing, and financial planning.",
        example: "An online store prepares a business plan describing its products, customers, delivery system, and costs.",
        code: "",
        output: "",
        important: "A business plan provides direction for a new venture."
    },
    {
        title: "Types of Entrepreneurship",
        definition: "Types of entrepreneurship describe different forms of business creation and development.",
        explanation: "Common types include small business entrepreneurship, scalable startup entrepreneurship, social entrepreneurship, and corporate entrepreneurship.",
        example: "A social entrepreneur develops an affordable service to address a community problem.",
        code: "",
        output: "",
        important: "Different entrepreneurship types have different goals and structures."
    },
    {
        title: "Sources of Business Finance",
        definition: "Business finance refers to the money required to establish and operate a business.",
        explanation: "Common sources include personal savings, family support, bank financing, investors, crowdfunding, and grants.",
        example: "A startup uses personal savings and investor funding to develop its first product.",
        code: "",
        output: "",
        important: "Choosing suitable financing helps support business operations."
    },
    {
        title: "Marketing for Startups",
        definition: "Startup marketing involves promoting a new business and attracting its target customers.",
        explanation: "It includes branding, customer research, digital marketing, social media, pricing, and promotional strategies.",
        example: "A new clothing business uses social media to introduce its products.",
        code: "",
        output: "",
        important: "Effective marketing helps startups reach potential customers."
    },
    {
        title: "Business Operations and Management",
        definition: "Business operations include the daily activities required to produce and deliver products or services.",
        explanation: "Operations management involves planning resources, organizing employees, managing suppliers, controlling quality, and improving processes.",
        example: "An online store manages inventory, orders, packaging, and delivery.",
        code: "",
        output: "",
        important: "Efficient operations support business performance."
    },
    {
        title: "Business Risks and Challenges",
        definition: "Business risks are uncertain events that may negatively affect business goals and performance.",
        explanation: "Common challenges include competition, financial problems, changing customer needs, legal requirements, and operational difficulties.",
        example: "A startup may face reduced sales when a competitor introduces a similar product.",
        code: "",
        output: "",
        important: "Risk identification and planning help businesses handle uncertainty."
    },
    {
        title: "Social Entrepreneurship and Business Ethics",
        definition: "Social entrepreneurship uses business approaches to address social or environmental problems.",
        explanation: "It focuses on creating sustainable value while following ethical practices, respecting stakeholders, and considering community needs.",
        example: "A business provides affordable educational resources to underserved communities.",
        code: "",
        output: "",
        important: "Successful entrepreneurship should consider social responsibility and ethics."
    }
],
"Final Year Project - II": [
    {
        title: "Introduction to Final Year Project II",
        definition: "Final Year Project II is the continuation and completion phase of a student's final year project.",
        explanation: "Students implement their approved project idea, complete its features, test the system, prepare documentation, and demonstrate the final product.",
        example: "Developing and completing a student management or educational platform.",
        code: "",
        output: "",
        important: "FYP-II focuses on implementation, completion, testing, and presentation."
    },
    {
        title: "Project Planning and Management",
        definition: "Project planning is the process of organizing tasks, resources, and timelines to achieve project goals.",
        explanation: "Students divide the remaining work into smaller tasks, assign responsibilities, set deadlines, and monitor progress.",
        example: "A team creates a weekly schedule for completing website modules.",
        code: "",
        output: "",
        important: "Proper planning helps complete a project on time."
    },
    {
        title: "System Implementation",
        definition: "System implementation is the process of converting a project design into a working system.",
        explanation: "It involves developing modules, writing code, connecting components, and implementing the required functionality.",
        example: "Creating login, registration, and dashboard modules for an application.",
        code: "",
        output: "",
        important: "Implementation turns the approved design into a functional product."
    },
    {
        title: "Module Integration",
        definition: "Module integration is the process of combining separate software components into one complete system.",
        explanation: "Developers connect individual modules and ensure that data and functions work correctly together.",
        example: "Connecting a login module with a user dashboard and database.",
        code: "",
        output: "",
        important: "Integrated modules should work as one system."
    },
    {
        title: "Database Integration",
        definition: "Database integration connects a software application with a database to store and retrieve information.",
        explanation: "Students implement database connections, queries, data validation, and appropriate data handling.",
        example: "Saving student registration information in a database.",
        code: "",
        output: "",
        important: "Database integration supports reliable data management."
    },
    {
        title: "User Interface Development",
        definition: "User interface development is the process of creating the screens and controls through which users interact with a system.",
        explanation: "Students improve layouts, navigation, forms, buttons, readability, and accessibility.",
        example: "Designing a clear dashboard with navigation menus and information cards.",
        code: "",
        output: "",
        important: "A good interface should be clear, consistent, and easy to use."
    },
    {
        title: "Software Testing and Debugging",
        definition: "Software testing checks whether a system works according to its requirements, while debugging identifies and fixes errors.",
        explanation: "Students test individual features, integrated modules, input validation, and complete system behavior.",
        example: "Testing whether a registration form correctly rejects invalid information.",
        code: "",
        output: "",
        important: "Testing and debugging improve software reliability."
    },
    {
        title: "System Security and Performance",
        definition: "System security protects an application and its data, while performance measures how efficiently it operates.",
        explanation: "Students review access control, data protection, input validation, response time, and resource usage.",
        example: "Adding secure authentication and improving slow database queries.",
        code: "",
        output: "",
        important: "A completed project should be secure and perform efficiently."
    },
    {
        title: "Project Documentation",
        definition: "Project documentation is the written record of a software project's requirements, design, implementation, and results.",
        explanation: "It commonly includes the introduction, problem statement, objectives, methodology, diagrams, implementation, testing, and conclusion.",
        example: "Preparing a final project report with system diagrams and screenshots.",
        code: "",
        output: "",
        important: "Documentation explains how the project was developed and evaluated."
    },
    {
        title: "Project Evaluation and Results",
        definition: "Project evaluation assesses whether the completed system meets its objectives and requirements.",
        explanation: "Students demonstrate implemented features, review test results, identify limitations, and explain the project's achievements.",
        example: "Showing how an educational application helps students access learning materials.",
        code: "",
        output: "",
        important: "Project results should be supported by working features and testing evidence."
    },
    {
        title: "Final Presentation and Demonstration",
        definition: "A final presentation communicates the project's purpose, development process, features, and results.",
        explanation: "Students prepare slides, explain the system architecture, demonstrate important features, and answer evaluation questions.",
        example: "Presenting a working application to the project supervisor and evaluation panel.",
        code: "",
        output: "",
        important: "A clear demonstration helps evaluators understand the completed project."
    },
    {
        title: "Project Maintenance and Future Enhancements",
        definition: "Project maintenance involves updating and improving software after its initial completion.",
        explanation: "Students identify limitations, fix remaining issues, improve features, and suggest future developments.",
        example: "Planning to add a mobile application and advanced reporting to an existing web platform.",
        code: "",
        output: "",
        important: "Future enhancements help a project evolve beyond its initial version."
    }
],
"Object Oriented Analysis & Design": [
    {
        title: "Introduction to Object Oriented Analysis and Design",
        definition: "OOAD is a software development approach that uses objects and classes to analyze and design a system.",
        explanation: "Object Oriented Analysis identifies what a system needs to do, while Object Oriented Design explains how the system will be structured.",
        example: "Analyzing and designing a university management system using students, teachers, and courses as objects.",
        code: "",
        output: "",
        important: "OOAD combines system analysis with object-oriented design."
    },
    {
        title: "Object Oriented Concepts",
        definition: "Object oriented concepts are the fundamental principles used to organize software around objects and classes.",
        explanation: "Important concepts include classes, objects, encapsulation, inheritance, abstraction, and polymorphism.",
        example: "A Student class can contain student information and related functions.",
        code: "",
        output: "",
        important: "These concepts support reusable and organized software."
    },
    {
        title: "Software Requirements Analysis",
        definition: "Requirements analysis is the process of identifying and documenting what users need from a software system.",
        explanation: "It includes gathering information from stakeholders, understanding problems, and defining system requirements.",
        example: "A university system may require student registration, course selection, and result management.",
        code: "",
        output: "",
        important: "Clear requirements provide the foundation for software development."
    },
    {
        title: "Functional and Non-Functional Requirements",
        definition: "Functional requirements describe system features, while non-functional requirements describe quality attributes.",
        explanation: "Functional requirements explain what a system should do. Non-functional requirements describe performance, security, reliability, and usability.",
        example: "Login is a functional requirement, while secure login and fast response are non-functional requirements.",
        code: "",
        output: "",
        important: "Both requirement types are necessary for a complete system specification."
    },
    {
        title: "Use Case Modeling",
        definition: "Use case modeling describes how users interact with a system to achieve specific goals.",
        explanation: "It identifies actors, use cases, and relationships between them. A use case diagram provides a visual overview of system functionality.",
        example: "A student actor uses the university system to view attendance and examination results.",
        code: "",
        output: "",
        important: "Use case diagrams represent system functionality from the user's perspective."
    },
    {
        title: "Class Diagram",
        definition: "A class diagram is a UML structural diagram that represents classes, attributes, methods, and relationships.",
        explanation: "It shows the static structure of a system and helps developers understand how different classes are connected.",
        example: "A University system may contain Student, Teacher, and Course classes.",
        code: "",
        output: "",
        important: "Class diagrams are important for object-oriented system design."
    },
    {
        title: "Relationships Between Classes",
        definition: "Class relationships describe how different classes are connected in an object-oriented system.",
        explanation: "Common relationships include association, aggregation, composition, inheritance, and dependency.",
        example: "A Student can be associated with several Course objects.",
        code: "",
        output: "",
        important: "Relationships explain how objects interact and depend on each other."
    },
    {
        title: "Sequence Diagram",
        definition: "A sequence diagram is a UML behavioral diagram that shows interactions between objects in time order.",
        explanation: "It represents messages exchanged between objects and explains the sequence of operations performed during a process.",
        example: "A login sequence shows how a user, login interface, and authentication system communicate.",
        code: "",
        output: "",
        important: "Sequence diagrams describe the order of interactions in a system."
    },
    {
        title: "Activity Diagram",
        definition: "An activity diagram is a UML diagram that represents the workflow of a process.",
        explanation: "It uses activities, decisions, start points, and end points to explain the flow of operations.",
        example: "A student admission activity diagram shows application submission, verification, and admission approval.",
        code: "",
        output: "",
        important: "Activity diagrams help visualize workflows and decision processes."
    },
    {
        title: "State Machine Diagram",
        definition: "A state machine diagram represents the different states of an object and the transitions between them.",
        explanation: "It explains how an object changes its state in response to events or conditions.",
        example: "An order may move through Pending, Confirmed, Shipped, and Delivered states.",
        code: "",
        output: "",
        important: "State diagrams are useful for systems with changing object states."
    },
    {
        title: "Software Architecture and Design Patterns",
        definition: "Software architecture describes the overall structure of a system, while design patterns provide reusable solutions to common design problems.",
        explanation: "Architecture defines major components and their connections. Common design patterns include Singleton, Factory, and Observer.",
        example: "A layered architecture separates presentation, business logic, and data access.",
        code: "",
        output: "",
        important: "Good architecture and design patterns improve maintainability and reusability."
    },
    {
        title: "Object Oriented Design Principles",
        definition: "Object oriented design principles are guidelines for creating flexible, understandable, and maintainable software.",
        explanation: "Important principles include high cohesion, low coupling, abstraction, encapsulation, and the SOLID principles.",
        example: "Separating payment processing from user interface code makes a system easier to maintain.",
        code: "",
        output: "",
        important: "Good design principles reduce complexity and improve software quality."
    }
],
"Web Engineering / Elective": [
    {
        title: "Introduction to Web Engineering",
        definition: "Web Engineering is the systematic approach to developing, testing, deploying, and maintaining web applications.",
        explanation: "It combines software engineering principles with web technologies to build reliable and user-friendly websites and applications.",
        example: "Developing an online university portal for students and teachers.",
        code: "",
        output: "",
        important: "Web Engineering applies engineering methods to web application development."
    },
    {
        title: "Web Application Architecture",
        definition: "Web application architecture describes the structure and organization of a web application.",
        explanation: "It defines how the frontend, backend, database, and other components communicate with each other.",
        example: "A student portal uses a frontend interface, backend server, and database.",
        code: "",
        output: "",
        important: "Good architecture improves scalability, security, and maintainability."
    },
    {
        title: "Web Requirements Engineering",
        definition: "Web requirements engineering identifies and documents the needs of users and stakeholders.",
        explanation: "It includes requirement gathering, analysis, specification, validation, and management.",
        example: "A university website requires student login, course information, and online notices.",
        code: "",
        output: "",
        important: "Clear requirements help developers build the correct application."
    },
    {
        title: "Frontend Development",
        definition: "Frontend development focuses on the visible part of a web application that users interact with.",
        explanation: "HTML structures web content, CSS controls presentation, and JavaScript adds interactive behavior.",
        example: "Creating a registration form with input fields and validation messages.",
        code: "",
        output: "",
        important: "Frontend development focuses on user interaction and presentation."
    },
    {
        title: "Backend Development",
        definition: "Backend development handles the server-side operations of a web application.",
        explanation: "It manages business logic, authentication, data processing, and communication with databases.",
        example: "A backend system verifies login details before allowing access to a student account.",
        code: "",
        output: "",
        important: "Backend development manages application logic and server operations."
    },
    {
        title: "Database Connectivity",
        definition: "Database connectivity allows a web application to communicate with a database.",
        explanation: "It enables applications to insert, retrieve, update, and delete information using suitable database technologies.",
        example: "A university portal retrieves student records from a database.",
        code: "",
        output: "",
        important: "Secure database connectivity is essential for data-driven applications."
    },
    {
        title: "Responsive Web Design",
        definition: "Responsive web design is an approach that makes websites adapt to different screen sizes and devices.",
        explanation: "It uses flexible layouts, relative units, media queries, and responsive images.",
        example: "A website automatically adjusts its layout for mobile phones, tablets, and laptops.",
        code: "",
        output: "",
        important: "Responsive design improves usability across different devices."
    },
    {
        title: "Web APIs and Services",
        definition: "A Web API allows different software applications to communicate over a network.",
        explanation: "APIs provide defined methods for exchanging data between clients and servers. REST is a widely used architectural style for web APIs.",
        example: "A weather application retrieves forecast information through a weather API.",
        code: "",
        output: "",
        important: "APIs support communication and integration between applications."
    },
    {
        title: "Web Application Testing",
        definition: "Web application testing checks whether a website or web application works correctly and meets its requirements.",
        explanation: "Testing includes functional testing, usability testing, compatibility testing, performance testing, and security testing.",
        example: "Testing a registration form on different browsers and screen sizes.",
        code: "",
        output: "",
        important: "Testing helps identify defects before deployment."
    },
    {
        title: "Web Application Security",
        definition: "Web application security protects websites, users, and data from unauthorized access and attacks.",
        explanation: "Important practices include input validation, secure authentication, access control, HTTPS, and safe data handling.",
        example: "Using secure authentication and validating form inputs in a student portal.",
        code: "",
        output: "",
        important: "Security should be considered throughout the development process."
    },
    {
        title: "Web Hosting and Deployment",
        definition: "Web hosting provides server resources for making a website accessible on the internet, while deployment publishes the application.",
        explanation: "Deployment involves preparing application files, configuring hosting, setting up domains, and checking the live website.",
        example: "Publishing a university project website using a hosting service.",
        code: "",
        output: "",
        important: "Deployment makes a web application available to its intended users."
    },
    {
        title: "Web Maintenance and Performance Optimization",
        definition: "Web maintenance involves updating and improving a website, while performance optimization makes it faster and more efficient.",
        explanation: "Common activities include fixing bugs, updating content, optimizing images, reducing unnecessary requests, and monitoring performance.",
        example: "Compressing website images to improve page loading speed.",
        code: "",
        output: "",
        important: "Regular maintenance keeps web applications reliable and efficient."
    }
],
"Mobile Application Development II / Elective": [
    {
        title: "Introduction to Advanced Mobile Application Development",
        definition: "Advanced Mobile Application Development focuses on building feature-rich, secure, and efficient mobile applications.",
        explanation: "It includes advanced interfaces, data management, APIs, device features, testing, and application deployment.",
        example: "Developing a mobile university application with attendance and course information.",
        code: "",
        output: "",
        important: "Advanced mobile development improves application functionality and user experience."
    },
    {
        title: "Advanced Mobile Application Architecture",
        definition: "Mobile application architecture defines how different components of a mobile application are organized.",
        explanation: "It separates user interfaces, business logic, data sources, and services to make applications easier to maintain.",
        example: "An application separates its login screen, authentication logic, and database operations.",
        code: "",
        output: "",
        important: "Good architecture improves maintainability and scalability."
    },
    {
        title: "Advanced User Interface and User Experience",
        definition: "Advanced mobile UI and UX design focuses on creating attractive, accessible, and easy-to-use mobile applications.",
        explanation: "It includes navigation, responsive layouts, touch interactions, accessibility, and consistent design.",
        example: "Creating a mobile dashboard with simple navigation and readable information cards.",
        code: "",
        output: "",
        important: "A good mobile interface should be consistent and user-friendly."
    },
    {
        title: "Mobile Database Management",
        definition: "Mobile database management involves storing, retrieving, and managing information within mobile applications.",
        explanation: "Mobile applications may use local databases, cloud databases, and synchronization techniques.",
        example: "A notes application stores notes locally and synchronizes them with an online account.",
        code: "",
        output: "",
        important: "Proper database management supports reliable data storage."
    },
    {
        title: "API Integration in Mobile Applications",
        definition: "API integration allows mobile applications to communicate with external services and servers.",
        explanation: "Applications send requests to APIs and receive responses containing information in formats such as JSON.",
        example: "A mobile application retrieves course information from a university server.",
        code: "",
        output: "",
        important: "APIs connect mobile applications with online services."
    },
    {
        title: "Cloud Integration and Synchronization",
        definition: "Cloud integration connects mobile applications with cloud-based storage and services.",
        explanation: "Synchronization keeps information consistent across devices by transferring updates between local and remote systems.",
        example: "A student accesses the same study notes on a phone and tablet.",
        code: "",
        output: "",
        important: "Cloud synchronization supports access to updated information across devices."
    },
    {
        title: "Mobile Device Features and Sensors",
        definition: "Mobile device integration allows applications to use built-in hardware features and sensors.",
        explanation: "Applications may use cameras, GPS, microphones, accelerometers, and other device capabilities with appropriate permissions.",
        example: "A navigation application uses GPS to identify the device's location.",
        code: "",
        output: "",
        important: "Device features can provide useful functionality to mobile applications."
    },
    {
        title: "Mobile Application Security",
        definition: "Mobile application security protects application data, user accounts, and device communication.",
        explanation: "It includes secure authentication, permission management, encrypted communication, and safe data storage.",
        example: "A banking application uses secure authentication to protect account information.",
        code: "",
        output: "",
        important: "Security must be included throughout mobile application development."
    },
    {
        title: "Background Services and Notifications",
        definition: "Background services perform selected tasks when an application is not actively open, while notifications provide updates to users.",
        explanation: "These features support reminders, synchronization, scheduled updates, and important alerts.",
        example: "A study application sends a notification about an upcoming assignment deadline.",
        code: "",
        output: "",
        important: "Background tasks and notifications should be efficient and permission-aware."
    },
    {
        title: "Mobile Application Testing",
        definition: "Mobile application testing evaluates the functionality, usability, compatibility, and performance of an application.",
        explanation: "Testing may include functional testing, device compatibility, network testing, usability testing, and security testing.",
        example: "Checking whether an application works correctly on different Android screen sizes.",
        code: "",
        output: "",
        important: "Testing helps ensure a consistent experience across devices."
    },
    {
        title: "Mobile Application Deployment",
        definition: "Mobile application deployment is the process of preparing and publishing an application for users.",
        explanation: "It includes building release versions, signing applications, preparing store information, and following platform requirements.",
        example: "Publishing an Android application through an official application distribution platform.",
        code: "",
        output: "",
        important: "Deployment makes a completed mobile application available to users."
    },
    {
        title: "Mobile Application Maintenance and Future Trends",
        definition: "Mobile application maintenance involves updating, improving, and supporting an application after release.",
        explanation: "It includes bug fixing, compatibility updates, performance improvements, and adapting to new mobile technologies.",
        example: "Updating an educational application to support a newer Android version.",
        code: "",
        output: "",
        important: "Regular maintenance keeps mobile applications useful and reliable."
    }
],
"University Elective Language": [
    {
        title: "Introduction to the Selected Language",
        definition: "An elective language is an additional language selected by students as part of their university studies.",
        explanation: "Students learn its background, importance, basic expressions, and role in communication.",
        example: "Learning basic greetings and introducing yourself in the selected language.",
        code: "",
        output: "",
        important: "Language learning begins with basic understanding and communication."
    },
    {
        title: "Alphabet and Pronunciation",
        definition: "An alphabet is a set of written symbols used to represent the sounds of a language.",
        explanation: "Students learn letters, sounds, pronunciation rules, and correct word formation.",
        example: "Practicing the alphabet and pronouncing simple words.",
        code: "",
        output: "",
        important: "Correct pronunciation supports effective communication."
    },
    {
        title: "Basic Vocabulary",
        definition: "Vocabulary is the collection of words used in a language.",
        explanation: "Students learn common words related to greetings, family, education, food, places, and daily activities.",
        example: "Learning words for student, teacher, book, university, and classroom.",
        code: "",
        output: "",
        important: "Building vocabulary improves speaking, reading, and writing."
    },
    {
        title: "Greetings and Self Introduction",
        definition: "Greetings are expressions used when meeting or communicating with people.",
        explanation: "Students practice introducing themselves, greeting others, and sharing basic personal information.",
        example: "Introducing your name, educational background, and field of study.",
        code: "",
        output: "",
        important: "Self-introduction is an essential everyday communication skill."
    },
    {
        title: "Basic Grammar",
        definition: "Grammar is the set of rules that explains how words are arranged to form meaningful sentences.",
        explanation: "Students study basic sentence structure, nouns, pronouns, verbs, adjectives, and other language rules.",
        example: "Creating simple sentences using a subject, verb, and object.",
        code: "",
        output: "",
        important: "Grammar helps learners communicate clearly and correctly."
    },
    {
        title: "Sentence Formation",
        definition: "Sentence formation is the process of arranging words to express a complete idea.",
        explanation: "Students practice affirmative, negative, and interrogative sentences in the selected language.",
        example: "Forming simple sentences about daily routines and university life.",
        code: "",
        output: "",
        important: "Correct sentence formation improves communication."
    },
    {
        title: "Everyday Conversations",
        definition: "Everyday conversation is the use of language in common daily interactions.",
        explanation: "Students practice asking questions, giving answers, requesting help, and exchanging information.",
        example: "A conversation between two students discussing their classes.",
        code: "",
        output: "",
        important: "Conversation practice develops speaking confidence."
    },
    {
        title: "Listening and Comprehension",
        definition: "Listening comprehension is the ability to understand spoken language.",
        explanation: "Students listen to words, sentences, and short conversations to identify meaning and important information.",
        example: "Listening to a short introduction and identifying the speaker's name and occupation.",
        code: "",
        output: "",
        important: "Regular listening practice improves language understanding."
    },
    {
        title: "Reading Skills",
        definition: "Reading skills involve understanding written words, sentences, and passages.",
        explanation: "Students read short texts, identify main ideas, understand vocabulary, and answer comprehension questions.",
        example: "Reading a short paragraph about university life.",
        code: "",
        output: "",
        important: "Reading develops vocabulary and comprehension."
    },
    {
        title: "Writing Skills",
        definition: "Writing skills are the abilities required to express ideas in written form.",
        explanation: "Students practice writing words, sentences, short paragraphs, and simple messages in the selected language.",
        example: "Writing a short paragraph introducing your university.",
        code: "",
        output: "",
        important: "Writing practice improves accuracy and expression."
    },
    {
        title: "Culture and Social Communication",
        definition: "Cultural communication is the use of language while respecting the customs and social practices of its speakers.",
        explanation: "Students explore common cultural expressions, polite language, greetings, and appropriate communication practices.",
        example: "Using polite expressions when speaking with teachers or elders.",
        code: "",
        output: "",
        important: "Understanding culture supports respectful communication."
    },
    {
        title: "Practical Language Assessment",
        definition: "Language assessment evaluates a learner's ability to understand and use a language.",
        explanation: "Students demonstrate their skills through vocabulary exercises, grammar activities, listening, reading, writing, and speaking tasks.",
        example: "Giving a short self-introduction and answering basic questions in the selected language.",
        code: "",
        output: "",
        important: "Assessment helps measure progress in all language skills."
    }
],
};
const bsseTopics = {

    "Programming Fundamentals": [
        "Introduction to Programming and Algorithms",
        "Variables, Data Types and Operators",
        "Conditional Statements and Loops",
        "Arrays and Functions"
    ],

    "Discrete Mathematics": [
        "Logic and Propositions",
        "Sets, Relations and Functions",
        "Mathematical Induction",
        "Graph Theory"
    ],

    "Application of Information and Communication Technologies": [
        "Introduction to ICT",
        "Computer Hardware and Software",
        "Internet and Networking",
        "ICT Applications"
    ],

    "Functional English": [
        "Grammar and Sentence Structure",
        "Reading Comprehension",
        "Writing Skills",
        "Communication Skills"
    ],

    "Applied Physics": [
        "Measurement and Physical Quantities",
        "Mechanics",
        "Electricity and Magnetism",
        "Modern Physics"
    ],

    "Ideology and Constitution of Pakistan": [
        "Ideology of Pakistan",
        "Pakistan Movement",
        "Constitutional Development",
        "Constitution of Pakistan"
    ],

    "Fehm-e-Quran": [
        "Introduction to Quran",
        "Selected Quranic Verses",
        "Translation and Explanation",
        "Moral Teachings"
    ],

    "Object Oriented Programming": [
        "Introduction to OOP",
        "Classes and Objects",
        "Constructors and Destructors",
        "Inheritance and Polymorphism"
    ],

    "Database Systems": [
        "Introduction to Databases",
        "ER Model and Database Design",
        "SQL Queries",
        "Normalization and Transactions"
    ],

    "Digital Logic Design": [
        "Number Systems",
        "Logic Gates",
        "Boolean Algebra",
        "Combinational and Sequential Circuits"
    ],

    "Multivariable Calculus": [
        "Functions of Several Variables",
        "Partial Derivatives",
        "Multiple Integrals",
        "Vector Calculus"
    ],

    "Linear Algebra": [
        "Matrices and Determinants",
        "Systems of Linear Equations",
        "Vectors and Vector Spaces",
        "Eigenvalues and Eigenvectors"
    ],

    "Data Structures": [
        "Arrays and Linked Lists",
        "Stacks and Queues",
        "Trees and Graphs",
        "Searching and Sorting"
    ],

    "Information Security": [
        "Security Fundamentals",
        "Cryptography",
        "Authentication and Access Control",
        "Security Threats and Protection"
    ],

    "Artificial Intelligence": [
        "Introduction to AI",
        "Search Algorithms",
        "Knowledge Representation",
        "Machine Learning Basics"
    ],

    "Computer Networks": [
        "Network Fundamentals",
        "OSI and TCP/IP Models",
        "IP Addressing",
        "Routing and Network Protocols"
    ],

    "Software Engineering": [
        "Introduction to Software Engineering",
        "Software Development Life Cycle",
        "Software Process Models",
        "Software Requirements"
    ],

    "Probability and Statistics": [
        "Probability Fundamentals",
        "Random Variables",
        "Probability Distributions",
        "Statistical Analysis"
    ],

    "Computer Organization and Assembly Language": [
        "Computer Architecture Basics",
        "CPU and Memory Organization",
        "Assembly Language",
        "Instruction Execution"
    ],

    "Software Design and Architecture": [
        "Software Design Principles",
        "Architectural Styles",
        "Design Patterns",
        "UML Diagrams"
    ],

    "Software Construction and Development": [
        "Software Construction Basics",
        "Coding Standards",
        "Debugging and Testing",
        "Version Control"
    ],

    "Expository Writing": [
        "Introduction to Expository Writing",
        "Paragraph Development",
        "Essay Writing",
        "Research and Argumentation"
    ],

    "Islamic Studies": [
        "Basic Islamic Concepts",
        "Sources of Islamic Teachings",
        "Islamic Ethics",
        "Rights and Responsibilities"
    ],

    "Operating Systems": [
        "Introduction to Operating Systems",
        "Process Management",
        "Memory Management",
        "File Systems"
    ],

    "Software Quality Engineering": [
        "Software Quality Concepts",
        "Quality Assurance",
        "Software Testing",
        "Quality Metrics"
    ],

    "Software Requirement Engineering": [
        "Requirement Fundamentals",
        "Requirement Elicitation",
        "Requirement Analysis",
        "Requirement Specification"
    ],

    "Introduction to Management": [
        "Management Fundamentals",
        "Planning and Organizing",
        "Leadership",
        "Decision Making"
    ],

    "Software Project Management": [
        "Project Management Basics",
        "Project Planning",
        "Cost and Time Estimation",
        "Risk Management"
    ],

    "Parallel and Distributed Computing": [
        "Parallel Computing Basics",
        "Distributed Systems",
        "Concurrency",
        "Distributed Processing"
    ],

    "Analysis of Algorithms": [
        "Algorithm Fundamentals",
        "Time and Space Complexity",
        "Asymptotic Notations",
        "Algorithm Design Techniques"
    ],

    "Introduction to Marketing": [
        "Marketing Fundamentals",
        "Market Research",
        "Marketing Strategies",
        "Digital Marketing"
    ],

    "Technical and Business Writing": [
        "Technical Communication",
        "Business Letters",
        "Reports and Proposals",
        "Professional Presentations"
    ],

    "Entrepreneurship": [
        "Introduction to Entrepreneurship",
        "Business Idea Development",
        "Business Planning",
        "Startup Management"
    ],

    "Final Year Project - I": [
        "Project Selection and Proposal",
        "Problem Identification",
        "Literature Review",
        "Project Planning and Design"
    ],

    "Final Year Project - II": [
        "Project Implementation",
        "System Testing and Evaluation",
        "Project Documentation",
        "Final Presentation and Defense"
    ],

    "Professional Practices": [
        "Professional Ethics",
        "Software Engineering Code of Ethics",
        "Teamwork and Responsibilities",
        "Legal and Social Issues"
    ],

    "Civics and Community Engagement": [
        "Citizenship and Society",
        "Civic Responsibilities",
        "Community Participation",
        "Social Development"
    ]
};
/* =====================================================
   BS DATA SCIENCE
   COMPLETE SYLLABUS - SEMESTER 1 TO 8
   ===================================================== */

const bsdsSyllabus = {

    // ================= SEMESTER 1 =================

    "Programming Fundamentals": [
        "Introduction to Programming",
        "Problem Solving Techniques",
        "Algorithms and Flowcharts",
        "Introduction to C++",
        "Structure of a C++ Program",
        "Variables and Constants",
        "Data Types",
        "Input and Output Statements",
        "Operators and Expressions",
        "Type Conversion",
        "Conditional Statements",
        "Nested If Statements",
        "Switch Statements",
        "For Loop",
        "While Loop",
        "Do While Loop",
        "Nested Loops",
        "Arrays",
        "One Dimensional Arrays",
        "Two Dimensional Arrays",
        "Strings",
        "Functions",
        "Function Parameters and Return Values",
        "Structures",
        "Debugging and Testing",
        "Programming Exercises"
    ],

    "Application of Information and Communication Technologies": [
        "Introduction to ICT",
        "History and Evolution of Computers",
        "Characteristics of Computers",
        "Types of Computers",
        "Computer Hardware",
        "Input and Output Devices",
        "Central Processing Unit",
        "Primary and Secondary Memory",
        "Computer Software",
        "Operating Systems",
        "Application Software",
        "Computer Networks",
        "Internet and World Wide Web",
        "Web Browsers and Search Engines",
        "Digital Communication",
        "Cloud Computing",
        "Information Systems",
        "ICT in Education",
        "ICT in Business and Healthcare",
        "Digital Citizenship",
        "Cyber Safety and Privacy"
    ],

    "Quantitative Reasoning - I (Discrete Structures)": [
        "Introduction to Discrete Mathematics",
        "Mathematical Logic",
        "Propositions",
        "Logical Connectives",
        "Truth Tables",
        "Logical Equivalence",
        "Predicates and Quantifiers",
        "Sets and Set Notation",
        "Subsets and Power Sets",
        "Set Operations",
        "Cartesian Products",
        "Relations",
        "Properties of Relations",
        "Equivalence Relations",
        "Functions",
        "One-to-One and Onto Functions",
        "Sequences and Summations",
        "Mathematical Induction",
        "Counting Principles",
        "Permutations and Combinations",
        "Pigeonhole Principle",
        "Graph Theory",
        "Paths and Circuits",
        "Trees and Their Applications"
    ],

    "Quantitative Reasoning - II (Calculus and Analytic Geometry)": [
        "Real Numbers and Functions",
        "Domain and Range",
        "Types of Functions",
        "Graphs of Functions",
        "Polynomial Functions",
        "Exponential and Logarithmic Functions",
        "Trigonometric Functions",
        "Limits",
        "Limit Laws",
        "Continuity",
        "Derivatives",
        "Differentiation Rules",
        "Chain Rule",
        "Implicit Differentiation",
        "Applications of Derivatives",
        "Increasing and Decreasing Functions",
        "Maxima and Minima",
        "Optimization Problems",
        "Introduction to Integration",
        "Indefinite Integrals",
        "Definite Integrals",
        "Integration Techniques",
        "Cartesian Coordinates",
        "Straight Lines and Circles",
        "Conic Sections"
    ],

    "Functional English": [
        "Parts of Speech",
        "Sentence Structure",
        "Types of Sentences",
        "Subject Verb Agreement",
        "Tenses",
        "Active and Passive Voice",
        "Direct and Indirect Speech",
        "Articles and Prepositions",
        "Vocabulary Development",
        "Synonyms and Antonyms",
        "Reading Comprehension",
        "Skimming and Scanning",
        "Paragraph Writing",
        "Essay Writing",
        "Grammar and Punctuation",
        "Listening Skills",
        "Speaking Skills",
        "Presentation Skills",
        "Academic Communication"
    ],


    // ================= SEMESTER 2 =================

    "Object Oriented Programming": [
        "Introduction to Object Oriented Programming",
        "Procedural and Object Oriented Programming",
        "Classes and Objects",
        "Data Members and Member Functions",
        "Access Specifiers",
        "Encapsulation",
        "Abstraction",
        "Constructors",
        "Parameterized Constructors",
        "Destructors",
        "Inheritance",
        "Types of Inheritance",
        "Function Overloading",
        "Operator Overloading",
        "Polymorphism",
        "Virtual Functions",
        "Friend Functions",
        "Static Members",
        "Pointers and Objects",
        "File Handling",
        "Exception Handling",
        "Object Oriented Design"
    ],

    "Database Systems": [
        "Introduction to Database Systems",
        "Database Concepts",
        "Database Management Systems",
        "Database Users and Administrators",
        "Database Models",
        "Relational Database Model",
        "Entities and Attributes",
        "Primary and Foreign Keys",
        "Entity Relationship Diagrams",
        "Relational Algebra",
        "Introduction to SQL",
        "DDL Commands",
        "DML Commands",
        "DCL and TCL Commands",
        "SELECT Queries",
        "WHERE and ORDER BY",
        "Aggregate Functions",
        "GROUP BY and HAVING",
        "Joins",
        "Subqueries",
        "Database Normalization",
        "Transactions",
        "Database Security",
        "Backup and Recovery"
    ],

    "Linear Algebra": [
        "Introduction to Linear Algebra",
        "Scalars and Vectors",
        "Vector Operations",
        "Matrices",
        "Types of Matrices",
        "Matrix Addition and Subtraction",
        "Matrix Multiplication",
        "Transpose of a Matrix",
        "Determinants",
        "Inverse of a Matrix",
        "Systems of Linear Equations",
        "Gaussian Elimination",
        "Row Echelon Form",
        "Vector Spaces",
        "Linear Independence",
        "Basis and Dimension",
        "Eigenvalues",
        "Eigenvectors",
        "Diagonalization",
        "Applications in Data Science"
    ],

    "Probability and Statistics": [
        "Introduction to Statistics",
        "Population and Sample",
        "Types of Data",
        "Data Collection Methods",
        "Frequency Distribution",
        "Tables and Graphs",
        "Measures of Central Tendency",
        "Mean, Median and Mode",
        "Measures of Dispersion",
        "Range and Variance",
        "Standard Deviation",
        "Introduction to Probability",
        "Sample Spaces and Events",
        "Addition and Multiplication Rules",
        "Conditional Probability",
        "Bayes Theorem",
        "Random Variables",
        "Probability Distributions",
        "Binomial Distribution",
        "Normal Distribution",
        "Sampling Techniques",
        "Introduction to Statistical Inference"
    ],

    "Communication and Presentation Skills": [
        "Introduction to Communication",
        "Communication Process",
        "Verbal Communication",
        "Non Verbal Communication",
        "Written Communication",
        "Listening Skills",
        "Speaking Skills",
        "Interpersonal Communication",
        "Group Discussion",
        "Team Communication",
        "Presentation Planning",
        "Presentation Structure",
        "Visual Aids",
        "Public Speaking",
        "Professional Communication",
        "Report Writing",
        "Email and Digital Communication"
    ],


    // ================= SEMESTER 3 =================

    "Data Structures and Algorithms": [
        "Introduction to Data Structures",
        "Abstract Data Types",
        "Algorithm Analysis",
        "Time Complexity",
        "Space Complexity",
        "Big O Notation",
        "Arrays",
        "Linked Lists",
        "Singly Linked Lists",
        "Doubly Linked Lists",
        "Stacks",
        "Stack Operations",
        "Queues",
        "Circular Queues",
        "Priority Queues",
        "Recursion",
        "Trees",
        "Binary Trees",
        "Binary Search Trees",
        "Tree Traversal",
        "Heaps",
        "Graphs",
        "Graph Traversal",
        "Hashing",
        "Searching Algorithms",
        "Sorting Algorithms"
    ],

    "Information Security": [
        "Introduction to Information Security",
        "Importance of Information Security",
        "Confidentiality Integrity and Availability",
        "Security Threats and Vulnerabilities",
        "Types of Cyber Threats",
        "Malware Awareness",
        "Social Engineering Awareness",
        "Authentication and Authorization",
        "Access Control",
        "Password Security",
        "Cryptography Fundamentals",
        "Encryption and Decryption",
        "Symmetric Encryption",
        "Asymmetric Encryption",
        "Digital Signatures",
        "Network Security Fundamentals",
        "Data Protection",
        "Privacy and Security Policies",
        "Risk Management",
        "Security Awareness and Ethics"
    ],

    "Artificial Intelligence": [
        "Introduction to Artificial Intelligence",
        "History of Artificial Intelligence",
        "Applications of AI",
        "Intelligent Agents",
        "Problem Solving in AI",
        "State Space Search",
        "Breadth First Search",
        "Depth First Search",
        "Heuristic Search",
        "Knowledge Representation",
        "Logic in AI",
        "Rule Based Systems",
        "Expert Systems",
        "Introduction to Machine Learning",
        "Supervised Learning",
        "Unsupervised Learning",
        "Introduction to Neural Networks",
        "Natural Language Processing",
        "Computer Vision",
        "AI Ethics and Responsible AI"
    ],

    "Digital Logic Design": [
        "Introduction to Digital Systems",
        "Number Systems",
        "Binary Number System",
        "Decimal and Hexadecimal Systems",
        "Number System Conversion",
        "Binary Arithmetic",
        "Logic Gates",
        "AND OR and NOT Gates",
        "NAND and NOR Gates",
        "XOR and XNOR Gates",
        "Boolean Algebra",
        "Boolean Laws",
        "Boolean Expression Simplification",
        "Karnaugh Maps",
        "Combinational Circuits",
        "Adders and Subtractors",
        "Multiplexers and Demultiplexers",
        "Encoders and Decoders",
        "Sequential Circuits",
        "Flip Flops",
        "Registers",
        "Counters"
    ],

    "Differential Equations": [
        "Introduction to Differential Equations",
        "Order and Degree",
        "Formation of Differential Equations",
        "First Order Differential Equations",
        "Separable Differential Equations",
        "Linear Differential Equations",
        "Exact Differential Equations",
        "Homogeneous Differential Equations",
        "Initial Value Problems",
        "Second Order Differential Equations",
        "Linear Differential Equations with Constant Coefficients",
        "Complementary Functions",
        "Particular Integrals",
        "Applications of Differential Equations",
        "Population Growth Models",
        "Exponential Growth and Decay",
        "Numerical Methods Introduction"
    ],


    // ================= SEMESTER 4 =================

    "Computer Networks": [
        "Introduction to Computer Networks",
        "Network Components",
        "Network Topologies",
        "Types of Networks",
        "LAN MAN and WAN",
        "Network Devices",
        "OSI Reference Model",
        "TCP/IP Model",
        "Physical Layer",
        "Data Link Layer",
        "Network Layer",
        "Transport Layer",
        "Application Layer",
        "IP Addressing",
        "IPv4 and IPv6",
        "Subnetting Fundamentals",
        "Routing and Switching",
        "TCP and UDP",
        "DNS and DHCP",
        "Wireless Networking",
        "Network Security Fundamentals"
    ],

    "Computer Organization and Assembly Language": [
        "Introduction to Computer Organization",
        "Computer Architecture",
        "Basic Computer Components",
        "CPU Organization",
        "Registers",
        "Arithmetic Logic Unit",
        "Control Unit",
        "Instruction Set Architecture",
        "Instruction Cycle",
        "Memory Organization",
        "Cache Memory",
        "Primary and Secondary Memory",
        "Input Output Organization",
        "Number Representation",
        "Machine Language",
        "Assembly Language",
        "Assembly Instructions",
        "Addressing Modes",
        "Assembly Language Programming Concepts",
        "Interrupts",
        "Performance and Pipelining"
    ],

    "Analysis of Algorithms": [
        "Introduction to Algorithm Analysis",
        "Algorithm Correctness",
        "Time Complexity",
        "Space Complexity",
        "Asymptotic Notations",
        "Big O Notation",
        "Omega and Theta Notations",
        "Best Average and Worst Cases",
        "Recurrence Relations",
        "Divide and Conquer",
        "Binary Search Analysis",
        "Merge Sort",
        "Quick Sort",
        "Greedy Algorithms",
        "Dynamic Programming",
        "Backtracking",
        "Graph Algorithms",
        "Shortest Path Algorithms",
        "Minimum Spanning Trees",
        "Complexity Classes",
        "P and NP Problems"
    ],

    "Introduction to Data Science": [
        "Introduction to Data Science",
        "History and Evolution of Data Science",
        "Data Science Lifecycle",
        "Data Science Applications",
        "Role of a Data Scientist",
        "Types of Data",
        "Structured Data",
        "Semi Structured Data",
        "Unstructured Data",
        "Data Collection",
        "Data Sources",
        "Data Acquisition",
        "Data Cleaning",
        "Data Preprocessing",
        "Exploratory Data Analysis",
        "Descriptive Statistics",
        "Data Visualization Fundamentals",
        "Introduction to Python for Data Science",
        "Introduction to NumPy",
        "Introduction to Pandas",
        "Data Ethics and Privacy",
        "Data Science Project Workflow"
    ],

    "Advanced Statistics": [
        "Review of Probability and Statistics",
        "Probability Distributions",
        "Discrete Probability Distributions",
        "Continuous Probability Distributions",
        "Normal Distribution",
        "Sampling Distributions",
        "Central Limit Theorem",
        "Point Estimation",
        "Interval Estimation",
        "Confidence Intervals",
        "Hypothesis Testing",
        "Null and Alternative Hypotheses",
        "P Values",
        "Z Tests and T Tests",
        "Chi Square Tests",
        "Analysis of Variance",
        "Correlation Analysis",
        "Simple Linear Regression",
        "Multiple Regression",
        "Statistical Modeling",
        "Non Parametric Tests"
    ],


    // ================= SEMESTER 5 =================

    "Operating Systems": [
        "Introduction to Operating Systems",
        "Functions of Operating Systems",
        "Types of Operating Systems",
        "Operating System Architecture",
        "Process Management",
        "Process States",
        "Threads",
        "CPU Scheduling",
        "Scheduling Algorithms",
        "Process Synchronization",
        "Deadlocks",
        "Memory Management",
        "Paging",
        "Segmentation",
        "Virtual Memory",
        "File Systems",
        "File Management",
        "Input Output Management",
        "Disk Scheduling",
        "Protection and Security"
    ],

    "Data Mining": [
        "Introduction to Data Mining",
        "Knowledge Discovery in Databases",
        "Data Mining Process",
        "Data Preprocessing",
        "Data Cleaning",
        "Data Integration",
        "Data Transformation",
        "Data Reduction",
        "Data Warehousing Basics",
        "Association Rule Mining",
        "Frequent Itemsets",
        "Classification",
        "Decision Trees",
        "Clustering",
        "K Means Clustering",
        "Hierarchical Clustering",
        "Outlier Detection",
        "Sequential Pattern Mining",
        "Text Mining Introduction",
        "Data Mining Evaluation",
        "Applications of Data Mining"
    ],

    "Data Warehousing and Business Intelligence": [
        "Introduction to Data Warehousing",
        "Operational Databases",
        "Data Warehouse Architecture",
        "Data Warehouse Components",
        "ETL Process",
        "Data Extraction",
        "Data Transformation",
        "Data Loading",
        "Fact Tables",
        "Dimension Tables",
        "Star Schema",
        "Snowflake Schema",
        "Data Marts",
        "OLTP and OLAP",
        "OLAP Operations",
        "Business Intelligence Concepts",
        "Business Reporting",
        "Dashboards",
        "Key Performance Indicators",
        "Business Analytics",
        "Data Warehouse Security"
    ],

    "Machine Learning": [
        "Introduction to Machine Learning",
        "Machine Learning Lifecycle",
        "Types of Machine Learning",
        "Supervised Learning",
        "Unsupervised Learning",
        "Reinforcement Learning",
        "Data Preparation",
        "Feature Selection",
        "Feature Engineering",
        "Training and Testing Data",
        "Linear Regression",
        "Logistic Regression",
        "Decision Trees",
        "Random Forest",
        "K Nearest Neighbors",
        "Support Vector Machines",
        "Naive Bayes",
        "Clustering Algorithms",
        "Model Evaluation",
        "Overfitting and Underfitting",
        "Cross Validation",
        "Introduction to Scikit Learn"
    ],

    "Deep Learning": [
        "Introduction to Deep Learning",
        "Artificial Neural Networks",
        "Biological and Artificial Neurons",
        "Perceptron Model",
        "Activation Functions",
        "Feedforward Neural Networks",
        "Loss Functions",
        "Gradient Descent",
        "Backpropagation",
        "Optimization Algorithms",
        "Regularization",
        "Convolutional Neural Networks",
        "CNN Architecture",
        "Recurrent Neural Networks",
        "Long Short Term Memory Networks",
        "Autoencoders",
        "Transfer Learning",
        "Deep Learning Frameworks",
        "Model Training and Evaluation",
        "Applications of Deep Learning"
    ],

    "University Elective - I": [
        "Introduction to the Selected Elective",
        "Fundamental Concepts",
        "Core Principles",
        "Important Models and Methods",
        "Tools and Technologies",
        "Practical Applications",
        "Case Studies",
        "Project Work",
        "Review and Assessment"
    ],


    // ================= SEMESTER 6 =================

    "Parallel and Distributed Computing": [
        "Introduction to Parallel Computing",
        "Introduction to Distributed Computing",
        "Parallel Processing Concepts",
        "Parallel Architectures",
        "Shared Memory Systems",
        "Distributed Memory Systems",
        "Concurrency",
        "Threads and Processes",
        "Synchronization",
        "Parallel Algorithms",
        "Task Decomposition",
        "Load Balancing",
        "Communication Models",
        "Distributed Systems Architecture",
        "Distributed File Systems",
        "Fault Tolerance",
        "Scalability",
        "Performance Evaluation",
        "Cloud and Cluster Computing"
    ],

    "Big Data Analytics": [
        "Introduction to Big Data",
        /* =====================================================
   BS DATA SCIENCE
   COMPLETE SYLLABUS - SEMESTER 1 TO 8
   ===================================================== */

    ]
    };


// =====================================================
// CONVERT ALL TOPICS INTO DETAILED LESSON OBJECTS
// =====================================================

Object.entries(bsdsSyllabus).forEach(([subject, topics]) => {

    detailedLessons["bsds|" + subject] = topics.map((topic, index) => {

        return {
            title: "Unit " + (index + 1) + ": " + topic,

            definition:
                topic + " is an important concept studied in " +
                subject + " as part of the BS Data Science program.",

            explanation:
                "In this unit, students study " + topic +
                " in the context of " + subject +
                ". The unit introduces its fundamental concepts, " +
                "principles, important methods, applications, " +
                "and its relationship with Data Science. " +
                "Students develop theoretical understanding " +
                "and learn how this topic is used in academic " +
                "and practical situations.",

            example:
                "Example: Students apply the concepts of " +
                topic + " to a relevant academic or practical " +
                "problem related to " + subject + ".",

            code: "",

            output: "",

            important:
                "Students should understand " + topic +
                ", remember its key concepts, explain its " +
           "importance, and identify its practical applications."

        };

    });

});


// =====================================================
// END OF BS DATA SCIENCE SYLLABUS
// =====================================================

Object.entries(bsseTopics).forEach(([subject, topics]) => {
    detailedLessons["bsse|" + subject] = topics.map((topic, index) => ({
        title: (index + 1) + ". " + topic,
        definition: topic + " is an important area of " + subject + ".",
        explanation: "This lesson introduces " + topic +
            " and explains its basic concepts, principles and applications in " +
            subject + ". Students learn the fundamental knowledge required to understand this topic.",
        example: "Example: Study a practical situation related to " +
            topic + " and explain how its concepts are applied.",
        code: "",
        output: "",
        important: "Understand the basic concepts of " + topic +
            " and learn their practical applications."
    }));
});
const bsaiTopics = {

    // SEMESTER 1
    "Programming Fundamentals": [
        "Introduction to Programming",
        "Algorithms and Flowcharts",
        "Variables and Data Types",
        "Operators and Expressions",
        "Conditional Statements",
        "Loops and Arrays",
        "Functions"
    ],

    "Discrete Mathematics": [
        "Logic and Propositions",
        "Sets, Relations and Functions",
        "Mathematical Induction",
        "Combinatorics",
        "Graph Theory"
    ],

    "Application of Information and Communication Technologies": [
        "Introduction to ICT",
        "Computer Hardware and Software",
        "Operating Systems",
        "Internet and Networking",
        "ICT Applications"
    ],

    "Functional English": [
        "Grammar and Sentence Structure",
        "Reading Comprehension",
        "Writing Skills",
        "Communication Skills"
    ],

    "Applied Physics": [
        "Measurement and Physical Quantities",
        "Mechanics",
        "Electricity and Magnetism",
        "Modern Physics"
    ],

    "Ideology and Constitution of Pakistan": [
        "Ideology of Pakistan",
        "Pakistan Movement",
        "Constitutional Development",
        "Constitution of Pakistan"
    ],

    "Fehm-e-Quran": [
        "Introduction to Quran",
        "Selected Quranic Verses",
        "Translation and Explanation",
        "Moral Teachings"
    ],

    // SEMESTER 2
    "Object Oriented Programming": [
        "Introduction to OOP",
        "Classes and Objects",
        "Constructors and Destructors",
        "Inheritance",
        "Polymorphism",
        "Encapsulation"
    ],

    "Digital Logic Design": [
        "Number Systems",
        "Logic Gates",
        "Boolean Algebra",
        "Combinational Circuits",
        "Sequential Circuits"
    ],

    "Linear Algebra": [
        "Matrices and Determinants",
        "Systems of Linear Equations",
        "Vectors and Vector Spaces",
        "Eigenvalues and Eigenvectors"
    ],

    "Calculus": [
        "Limits and Continuity",
        "Differentiation",
        "Integration",
        "Applications of Derivatives"
    ],

    "Expository Writing": [
        "Paragraph Writing",
        "Essay Writing",
        "Reading and Analysis",
        "Academic Writing"
    ],

    "Islamic Studies": [
        "Basic Islamic Concepts",
        "Sources of Islamic Teachings",
        "Islamic Ethics",
        "Rights and Responsibilities"
    ],

    // SEMESTER 3
    "Data Structures and Algorithms": [
        "Arrays and Linked Lists",
        "Stacks and Queues",
        "Trees and Graphs",
        "Searching and Sorting",
        "Algorithm Complexity"
    ],

    "Database Systems": [
        "Database Fundamentals",
        "ER Model",
        "Relational Database Model",
        "SQL Queries",
        "Normalization"
    ],

    "Probability and Statistics": [
        "Probability Fundamentals",
        "Random Variables",
        "Probability Distributions",
        "Descriptive Statistics",
        "Statistical Inference"
    ],

    "Computer Organization and Assembly Language": [
        "Computer Architecture",
        "CPU Organization",
        "Memory Organization",
        "Assembly Language",
        "Instruction Execution"
    ],

    "Communication Skills": [
        "Verbal Communication",
        "Non-Verbal Communication",
        "Presentation Skills",
        "Group Discussion",
        "Professional Communication"
    ],

    // SEMESTER 4
    "Artificial Intelligence": [
        "Introduction to Artificial Intelligence",
        "History and Applications of AI",
        "Intelligent Agents",
        "Problem Solving and Search Algorithms",
        "Breadth First Search and Depth First Search",
        "Knowledge Representation",
        "Expert Systems"
    ],

    "Machine Learning": [
        "Introduction to Machine Learning",
        "Supervised Learning",
        "Unsupervised Learning",
        "Regression and Classification",
        "Decision Trees",
        "Model Training and Evaluation"
    ],

    "Computer Networks": [
        "Network Fundamentals",
        "OSI and TCP/IP Models",
        "IP Addressing",
        "Routing and Switching",
        "Network Protocols"
    ],

    "Software Engineering": [
        "Introduction to Software Engineering",
        "Software Development Life Cycle",
        "Software Process Models",
        "Requirement Engineering",
        "Software Design"
    ],

    "Multivariable Calculus": [
        "Functions of Several Variables",
        "Partial Derivatives",
        "Multiple Integrals",
        "Vector Calculus"
    ],

    // SEMESTER 5
    "Deep Learning": [
        "Introduction to Deep Learning",
        "Artificial Neural Networks",
        "Perceptrons",
        "Backpropagation",
        "Convolutional Neural Networks",
        "Recurrent Neural Networks"
    ],

    "Operating Systems": [
        "Introduction to Operating Systems",
        "Process Management",
        "CPU Scheduling",
        "Memory Management",
        "File Systems"
    ],

    "Computer Vision": [
        "Introduction to Computer Vision",
        "Digital Image Processing",
        "Image Filtering",
        "Feature Detection",
        "Object Recognition"
    ],

    "Natural Language Processing": [
        "Introduction to NLP",
        "Text Preprocessing",
        "Tokenization",
        "Language Models",
        "Sentiment Analysis",
        "Text Classification"
    ],

    "Human Computer Interaction": [
        "Introduction to HCI",
        "User Interface Design",
        "User Experience",
        "Usability Testing",
        "Interaction Design"
    ],

    // SEMESTER 6
    "Reinforcement Learning": [
        "Introduction to Reinforcement Learning",
        "Agents and Environments",
        "Rewards and Policies",
        "Markov Decision Processes",
        "Q-Learning"
    ],

    "Data Mining": [
        "Introduction to Data Mining",
        "Data Preprocessing",
        "Association Rule Mining",
        "Clustering",
        "Classification"
    ],

    "Big Data Analytics": [
        "Introduction to Big Data",
        "Big Data Characteristics",
        "Data Processing",
        "Hadoop Fundamentals",
        "Data Analytics"
    ],

    "Cloud Computing": [
        "Introduction to Cloud Computing",
        "Cloud Service Models",
        "Cloud Deployment Models",
        "Virtualization",
        "Cloud Security"
    ],

    // SEMESTER 7
    "Final Year Project - I": [
        "Project Idea Selection",
        "Problem Identification",
        "Literature Review",
        "Project Proposal",
        "System Design and Planning"
    ],

    "AI Ethics and Governance": [
        "Introduction to AI Ethics",
        "Responsible AI",
        "Bias and Fairness",
        "Privacy and Security",
        "AI Governance"
    ],

    "Robotics": [
        "Introduction to Robotics",
        "Robot Components",
        "Sensors and Actuators",
        "Robot Kinematics",
        "Robot Control Systems"
    ],

    "Entrepreneurship": [
        "Introduction to Entrepreneurship",
        "Business Idea Development",
        "Business Planning",
        "Startup Management"
    ],

    // SEMESTER 8
    "Final Year Project - II": [
        "Project Implementation",
        "System Testing",
        "Performance Evaluation",
        "Project Documentation",
        "Final Presentation and Defense"
    ],

    "Professional Practices": [
        "Professional Ethics",
        "Professional Responsibilities",
        "Teamwork",
        "Legal and Social Issues"
    ],

    "Technical and Business Writing": [
        "Technical Communication",
        "Business Letters",
        "Report Writing",
        "Proposal Writing",
        "Professional Presentations"
    ],

    "Civics and Community Engagement": [
        "Citizenship and Society",
        "Civic Responsibilities",
        "Community Participation",
        "Social Development"
    ]
};
detailedLessons["bscy|Programming Fundamentals"] = [

    {
        title: "1. Introduction to Programming",
        definition: "Programming is the process of writing instructions that tell a computer how to perform specific tasks.",
        explanation: "Programming Fundamentals introduces students to the basic concepts of computer programming. Students learn how programs work, programming languages, source code, compilers, interpreters and the software development process.",
        example: "A program that accepts two numbers and displays their sum.",
        code: `#include <iostream>
using namespace std;

int main() {
    cout << "Welcome to Programming";
    return 0;
}`,
        output: "Welcome to Programming",
        important: [
            "Meaning of programming",
            "Programming languages",
            "Machine language and high-level languages",
            "Compiler and interpreter",
            "Source code and executable code",
            "Problem solving through programming"
        ]
    },

    {
        title: "2. Problem Solving Techniques",
        definition: "Problem solving is a systematic process of identifying a problem and developing a logical solution.",
        explanation: "Students learn how to understand a problem, identify inputs and outputs, divide complex problems into smaller tasks and develop step-by-step solutions.",
        example: "Calculate the total marks of three subjects.",
        code: `int a = 80, b = 75, c = 90;
int total = a + b + c;
cout << total;`,
        output: "245",
        important: [
            "Understanding the problem",
            "Identifying inputs and outputs",
            "Breaking problems into smaller tasks",
            "Developing logical solutions",
            "Testing solutions",
            "Algorithm design"
        ]
    },

    {
        title: "3. Algorithms and Flowcharts",
        definition: "An algorithm is a finite sequence of steps used to solve a particular problem.",
        explanation: "Students learn to represent solutions using algorithms and flowcharts. Flowcharts use standard symbols to represent input, output, processing and decision-making.",
        example: "Algorithm to add two numbers.",
        code: `Step 1: Start
Step 2: Input A and B
Step 3: SUM = A + B
Step 4: Display SUM
Step 5: Stop`,
        output: "A flow of five logical steps for addition.",
        important: [
            "Algorithm characteristics",
            "Flowchart symbols",
            "Start and stop symbols",
            "Input and output symbols",
            "Processing symbols",
            "Decision symbols",
            "Pseudocode",
            "Dry run and tracing"
        ]
    },

    {
        title: "4. Introduction to C++",
        definition: "C++ is a general-purpose programming language that supports procedural and object-oriented programming.",
        explanation: "Students learn the history and features of C++, development environments, compiling and executing programs, and the basic structure of a C++ application.",
        example: "Writing the first C++ program.",
        code: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello World";
    return 0;
}`,
        output: "Hello World",
        important: [
            "Introduction and history of C++",
            "Features of C++",
            "C++ compiler",
            "IDE and code editor",
            "Writing and running programs",
            "Syntax and logical errors"
        ]
    },

    {
        title: "5. Structure of a C++ Program",
        definition: "The structure of a C++ program consists of different components arranged according to language syntax.",
        explanation: "Students understand header files, namespace declarations, main function, statements, comments and return statements.",
        example: "Understanding the main function.",
        code: `#include <iostream>
using namespace std;

int main() {
    // Display a message
    cout << "Learning C++";
    return 0;
}`,
        output: "Learning C++",
        important: [
            "Header files",
            "Namespace",
            "Main function",
            "Statements and expressions",
            "Comments",
            "Return statement",
            "Program execution"
        ]
    },

    {
        title: "6. Variables, Constants and Data Types",
        definition: "Variables are named memory locations used to store data, while constants hold values that cannot be changed during program execution.",
        explanation: "Students learn variable declaration, initialization, naming rules, constants and fundamental C++ data types.",
        example: "Storing a student's age and GPA.",
        code: `int age = 18;
float gpa = 3.5;
char grade = 'A';
const int year = 2026;

cout << age << endl;
cout << gpa << endl;
cout << grade;`,
        output: "18\n3.5\nA",
        important: [
            "Variable declaration",
            "Variable initialization",
            "Naming conventions",
            "int, float and double",
            "char and bool",
            "String data type",
            "Constants",
            "Type conversion"
        ]
    },

    {
        title: "7. Input and Output Statements",
        definition: "Input and output operations allow programs to receive information and display results.",
        explanation: "Students learn cin, cout, insertion and extraction operators, multiple inputs and formatted output.",
        example: "Taking a student's name and age.",
        code: `string name;
int age;

cout << "Enter name: ";
cin >> name;

cout << "Enter age: ";
cin >> age;

cout << name << " " << age;`,
        output: "Enter name: Ali\nEnter age: 20\nAli 20",
        important: [
            "cin statement",
            "cout statement",
            "Insertion operator",
            "Extraction operator",
            "Multiple inputs",
            "Formatted output",
            "getline()"
        ]
    },

    {
        title: "8. Operators and Expressions",
        definition: "Operators are symbols used to perform mathematical, comparison and logical operations on values.",
        explanation: "Students learn arithmetic, relational, logical, assignment, increment and decrement operators and operator precedence.",
        example: "Performing arithmetic operations.",
        code: `int a = 10, b = 5;

cout << a + b << endl;
cout << a - b << endl;
cout << a * b << endl;
cout << a / b;`,
        output: "15\n5\n50\n2",
        important: [
            "Arithmetic operators",
            "Relational operators",
            "Logical operators",
            "Assignment operators",
            "Increment and decrement",
            "Operator precedence",
            "Expressions"
        ]
    },

    {
        title: "9. Conditional Statements",
        definition: "Conditional statements allow a program to execute different instructions based on conditions.",
        explanation: "Students learn if, if-else, nested if and else-if ladder for decision-making in programming.",
        example: "Checking whether a student passed.",
        code: `int marks = 75;

if (marks >= 50) {
    cout << "Pass";
}
else {
    cout << "Fail";
}`,
        output: "Pass",
        important: [
            "if statement",
            "if-else statement",
            "Nested if",
            "Else-if ladder",
            "Comparison conditions",
            "Logical conditions"
        ]
    },

    {
        title: "10. Switch Statements",
        definition: "A switch statement selects one block of code from multiple possible cases.",
        explanation: "Students learn switch-case syntax, break statements, default cases and menu-driven programs.",
        example: "A simple menu selection.",
        code: `int choice = 2;

switch (choice) {
    case 1:
        cout << "Home";
        break;
    case 2:
        cout << "Student";
        break;
    default:
        cout << "Invalid";
}`,
        output: "Student",
        important: [
            "Switch syntax",
            "Case labels",
            "Break statement",
            "Default case",
            "Menu-driven programs"
        ]
    },

    {
        title: "11. Loops and Iteration",
        definition: "Loops are programming structures used to repeat a block of instructions.",
        explanation: "Students learn for, while and do-while loops, nested loops, loop conditions and control statements.",
        example: "Displaying numbers from 1 to 5.",
        code: `for (int i = 1; i <= 5; i++) {
    cout << i << " ";
}`,
        output: "1 2 3 4 5",
        important: [
            "For loop",
            "While loop",
            "Do-while loop",
            "Nested loops",
            "Break and continue",
            "Infinite loops",
            "Loop tracing"
        ]
    },

    {
        title: "12. Arrays and Strings",
        definition: "An array stores multiple values of the same data type, while strings represent sequences of characters.",
        explanation: "Students learn one-dimensional and two-dimensional arrays, indexing, traversal, searching, basic sorting and string operations.",
        example: "Storing and displaying student marks.",
        code: `int marks[3] = {80, 75, 90};

for (int i = 0; i < 3; i++) {
    cout << marks[i] << " ";
}`,
        output: "80 75 90",
        important: [
            "Array declaration",
            "Array initialization",
            "Array indexing",
            "One-dimensional arrays",
            "Two-dimensional arrays",
            "Array traversal",
            "Basic searching and sorting",
            "String declaration and operations"
        ]
    },

    {
        title: "13. Functions",
        definition: "A function is a reusable block of code designed to perform a particular task.",
        explanation: "Students learn function declaration, definition, calling, parameters, arguments, return values, local and global variables.",
        example: "Creating a function to add two numbers.",
        code: `int add(int a, int b) {
    return a + b;
}

int main() {
    cout << add(5, 3);
    return 0;
}`,
        output: "8",
        important: [
            "Function declaration",
            "Function definition",
            "Function calling",
            "Parameters and arguments",
            "Return values",
            "Void functions",
            "Local and global variables",
            "Function overloading basics",
            "Recursion introduction"
        ]
    },

    {
        title: "14. Structures",
        definition: "A structure is a user-defined data type that groups different types of related data under one name.",
        explanation: "Students learn structure declaration, members, structure variables, accessing members and arrays of structures.",
        example: "Storing student information.",
        code: `struct Student {
    int rollNo;
    string name;
};

int main() {
    Student s1;
    s1.rollNo = 101;
    s1.name = "Ali";

    cout << s1.name;
    return 0;
}`,
        output: "Ali",
        important: [
            "Structure declaration",
            "Structure members",
            "Structure variables",
            "Dot operator",
            "Array of structures",
            "Nested structures"
        ]
    },

    {
        title: "15. Debugging, Testing and Programming Practice",
        definition: "Debugging is the process of identifying and correcting errors in a program.",
        explanation: "Students learn to identify syntax, runtime and logical errors, test programs, trace execution and develop problem-solving skills through practical exercises.",
        example: "Finding and correcting an incorrect calculation.",
        code: `int a = 10;
int b = 20;
int sum = a + b;

cout << "Sum = " << sum;`,
        output: "Sum = 30",
        important: [
            "Syntax errors",
            "Runtime errors",
            "Logical errors",
            "Debugging techniques",
            "Testing and verification",
            "Dry runs",
            "Program documentation",
            "Programming assignments",
            "Practical lab exercises"
        ]
    }

];
// --------------------------------------------------
// 5. NAVIGATION
// --------------------------------------------------

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.querySelectorAll(".nav-btn").forEach(button => {
        button.classList.remove("active");
    });

    const selectedPage = $(pageId);

    if (!selectedPage) {
        console.error("Page not found:", pageId);
        return;
    }

    selectedPage.classList.add("active");

    const selectedButton = document.querySelector(
        `.nav-btn[data-page="${pageId}"]`
    );

    if (selectedButton) {
        selectedButton.classList.add("active");
    }

    if (pageId === "tasks" && typeof loadTasks === "function") {
    loadTasks();
}

if (pageId === "assignments" && typeof loadAssignments === "function") {
    loadAssignments();
}
}

document.querySelectorAll(".nav-btn").forEach(button => {
    button.addEventListener("click", function () {
        showPage(this.dataset.page);
    });
});

// --------------------------------------------------
// 6. FACULTY AND PROGRAM DROPDOWNS
// --------------------------------------------------

function fillProgramDropdown(facultyId, programId) {
    const facultySelect = $(facultyId);
    const programSelect = $(programId);

    if (!facultySelect || !programSelect) return;

    const faculty = facultySelect.value;

    programSelect.innerHTML = '<option value="">Choose BS Program</option>';

    if (!faculty || !faculties[faculty]) {
        programSelect.disabled = true;
        return;
    }

    faculties[faculty].forEach(program => {
        const option = document.createElement("option");
        option.value = program.id;
        option.textContent = program.name;
        programSelect.appendChild(option);
    });

    programSelect.disabled = false;
}

$("studyFaculty").addEventListener("change", () => {
    fillProgramDropdown("studyFaculty", "studyProgram");

    $("studySemester").value = "";
    $("studySemester").disabled = true;

    $("studySubject").innerHTML =
        '<option value="">First select semester</option>';
    $("studySubject").disabled = true;

    $("studyResult").innerHTML = "";
});

$("studyProgram").addEventListener("change", () => {
    const program = $("studyProgram").value;

    $("studySemester").value = "";
    $("studySemester").disabled = !program;

    $("studySubject").innerHTML =
        '<option value="">First select semester</option>';
    $("studySubject").disabled = true;

    $("studyResult").innerHTML = "";
});

$("studySemester").addEventListener("change", loadSubjects);

function loadSubjects() {
    const program = $("studyProgram").value;
    const semester = $("studySemester").value;
    const subjectSelect = $("studySubject");

    subjectSelect.innerHTML = '<option value="">Choose Subject</option>';
    $("studyResult").innerHTML = "";

    if (!program || !semester) {
        subjectSelect.disabled = true;
        return;
    }

    const subjects = curriculum[program]?.[semester];

    if (!subjects || subjects.length === 0) {
        subjectSelect.innerHTML =
            '<option value="">Semester data not available yet</option>';
        subjectSelect.disabled = true;

        $("studyResult").innerHTML =
            "<p>Official semester-wise subject data for this program and semester has not yet been added. Please check the university curriculum page.</p>";
        return;
    }

    subjects.forEach(subject => {
        const option = document.createElement("option");
        option.value = subject;
        option.textContent = subject;
        subjectSelect.appendChild(option);
    });

    subjectSelect.disabled = false;
}

// --------------------------------------------------
// 7. STUDENT PROFILE
// --------------------------------------------------

$("profileFaculty").addEventListener("change", () => {
    fillProgramDropdown("profileFaculty", "degree");
});

async function saveProfile() {
    const profile = {
        name: $("studentName").value.trim(),
        university: $("university").value,
        faculty: $("profileFaculty").value,
        degree: $("degree").value,
        semester: $("semester").value
    };

    if (!profile.name || !profile.faculty ||
        !profile.degree || !profile.semester) {
        $("profileMessage").textContent = "Please fill all fields.";
        return;
    }

    try {
        localStorage.setItem('studentProfile', JSON.stringify(profile));
        $("profileMessage").textContent = "Profile saved successfully! ✓";
    } catch (error) {
        $("profileMessage").textContent =
            "Could not save profile: " + error.message;
    }
}

async function loadProfile() {
    try {
        const profile = JSON.parse(localStorage.getItem('studentProfile') || '{}');

        if (profile.name) $("studentName").value = profile.name;

        if (profile.university) {
            $("university").value = "Emerson University Multan";
        }

        if (profile.faculty && faculties[profile.faculty]) {
            $("profileFaculty").value = profile.faculty;
            fillProgramDropdown("profileFaculty", "degree");
        }

        if (profile.degree) $("degree").value = profile.degree;
        if (profile.semester) $("semester").value = profile.semester;

    } catch (error) {
        console.log("Profile not loaded:", error.message);
    }
}

// --------------------------------------------------
// 8. START LEARNING
// --------------------------------------------------

function startLearning() {

    const program = $("studyProgram").value;
    const semester = $("studySemester").value;
    const subject = $("studySubject").value;
    const mode = $("studyMode").value;
    const output = $("studyResult");

    if (!program || !semester || !subject || !mode) {
        output.innerHTML = "<p>Please select all options first.</p>";
        return;
    }

    const material = learningMaterial[subject];

const lessons =
    detailedLessons[program + "|" + subject] ||
    detailedLessons[subject];
    let html = `
        <h2>${subject}</h2>
        <p><strong>Program:</strong> ${program.toUpperCase()}</p>
        <p><strong>Semester:</strong> ${semester}</p>
    `;

    if (mode === "topics") {

        if (!lessons) {
            output.innerHTML = `
                <h2>${subject}</h2>
                <p>Detailed lessons are being prepared for this subject.</p>
            `;
            return;
        }

        lessons.forEach(lesson => {

            html += `
                <div class="syllabus-unit">

                    <h3>${lesson.title}</h3>

                    <h4>Definition</h4>
                    <p>${lesson.definition}</p>

                    <h4>Explanation</h4>
                    <p>${lesson.explanation}</p>

                    <h4>Example</h4>
                    <p>${lesson.example}</p>

                    ${lesson.code ? `
    <h4>C++ Program</h4>
    <pre><code>${lesson.code}</code></pre>
` : ""}

${lesson.output ? `
    <h4>Expected Output</h4>
    <pre>${lesson.output}</pre>
` : ""}

        

                    <h4>Important Point</h4>
                    <p>${lesson.important}</p>

                </div>
            `;
        });

    } else {

        if (!material) {
            output.innerHTML = `
                <h2>${subject}</h2>
                <p>Quick revision material is not available yet.</p>
            `;
            return;
        }

        html += "<h3>Quick Revision Notes</h3><ul>";

        material.revision.forEach(note => {
            html += `<li>${note}</li>`;
        });

        html += "</ul>";
    }

    output.innerHTML = html;


     html = `<h2>${subject}</h2>`;

    if (mode === "topics") {
        html += "<h3>Available Study Topics</h3><ul>";

        material.topics.forEach(topic => {
            html += `<li>${topic}</li>`;
        });

        html += "</ul>";
    } else {
        html += "<h3>Quick Revision Notes</h3><ul>";

        material.revision.forEach(note => {
            html += `<li>${note}</li>`;
        });

        html += "</ul>";
    }

    output.innerHTML = html;
}

// --------------------------------------------------
// ==========================================
// STUDY TASKS + DEADLINE TRACKER
// ==========================================

function getSavedData(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch (error) {
        return [];
    }
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// Get remaining days
function getDeadlineInfo(date) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const deadline = new Date(date + "T00:00:00");
    const difference = Math.ceil(
        (deadline - today) / (1000 * 60 * 60 * 24)
    );

    let color, message;

    if (difference < 0) {
        color = "red";
        message = "Overdue by " + Math.abs(difference) + " days";
    } else if (difference === 0) {
        color = "red";
        message = "Due Today!";
    } else if (difference <= 2) {
        color = "red";
        message = difference + " Days Left";
    } else if (difference <= 7) {
        color = "blue";
        message = difference + " Days Left";
    } else {
        color = "green";
        message = difference + " Days Left";
    }

    return { difference, color, message };
}

// Create deadline tracker
function createTracker(date) {
    const info = getDeadlineInfo(date);

    const tracker = document.createElement("div");
    tracker.className = "deadline-tracker " + info.color;

    const label = document.createElement("div");
    label.className = "tracker-label";
    label.textContent = "⏳ " + info.message;

    const bar = document.createElement("div");
    bar.className = "tracker-bar";

    const progress = document.createElement("div");
    progress.className = "tracker-progress";

    const percentage = info.difference < 0
        ? 100
        : Math.max(0, Math.min(100,
            ((14 - info.difference) / 14) * 100
        ));

    progress.style.width = percentage + "%";

    bar.appendChild(progress);
    tracker.append(label, bar);

    return tracker;
}

// ==========================================
// ADD STUDY TASK
// ==========================================

function addTask() {
    const title = $("taskTitle").value.trim();
    const date = $("taskDate").value;
    const message = $("taskMessage");

    message.className = "message";

    if (!title || !date) {
        message.textContent = "Please enter task name and date.";
        message.classList.add("error-message");
        return;
    }

    if (date < new Date().toLocaleDateString("en-CA")) {
        message.textContent = "Please select a valid future date.";
        message.classList.add("error-message");
        return;
    }

    try {
        const tasks = getSavedData("studyTasks");

        tasks.push({
            id: Date.now() + Math.random(),
            title: title,
            date: date
        });

        saveData("studyTasks", tasks);

        $("taskTitle").value = "";
        $("taskDate").value = "";

        message.textContent = "✓ Study Task Added Successfully!";
        message.classList.add("success-message");

        loadTasks();

    } catch (error) {
        message.textContent = "Could not save task.";
        message.classList.add("error-message");
    }
}

// ==========================================
// LOAD STUDY TASKS
// ==========================================

function loadTasks() {
    const tasks = getSavedData("studyTasks");
    const list = $("taskList");

    if (!list) return;

    if ($("taskCount")) {
        $("taskCount").textContent = tasks.length;
    }

    list.innerHTML = "";

    if (tasks.length === 0) {
        list.innerHTML = '<p class="empty">No tasks added yet.</p>';
        return;
    }

    tasks.forEach(task => {
        const item = document.createElement("div");
        item.className = "item";

        const info = document.createElement("div");

        const title = document.createElement("strong");
        title.textContent = task.title;

        const date = document.createElement("small");
        date.textContent = "Due Date: " + task.date;

        info.append(title, date);

        item.append(info, createTracker(task.date));

        const del = document.createElement("button");
        del.className = "delete-btn";
        del.textContent = "Delete";

        del.onclick = () => deleteTask(task.id);

        item.appendChild(del);
        list.appendChild(item);
    });
}

// ==========================================
// DELETE STUDY TASK
// ==========================================

function deleteTask(id) {
    const tasks = getSavedData("studyTasks");
    const updated = tasks.filter(task => task.id !== id);

    saveData("studyTasks", updated);
    loadTasks();
}

// ==========================================
// ADD ASSIGNMENT
// ==========================================

function addAssignment() {
    const title = $("assignmentTitle").value.trim();
    const subject = $("assignmentSubject").value.trim();
    const date = $("assignmentDate").value;

    const message = $("assignmentMessage");
    message.className = "message";

    if (!title || !subject || !date) {
        message.textContent = "Please enter title, subject and date.";
        message.classList.add("error-message");
        return;
    }

    if (date < new Date().toLocaleDateString("en-CA")) {
        message.textContent = "Please select a valid future date.";
        message.classList.add("error-message");
        return;
    }

    try {
        const assignments = getSavedData("studyAssignments");

        assignments.push({
            id: Date.now() + Math.random(),
            title: title,
            subject: subject,
            date: date
        });

        saveData("studyAssignments", assignments);

        $("assignmentTitle").value = "";
        $("assignmentSubject").value = "";
        $("assignmentDate").value = "";

        message.textContent = "✓ Assignment Added Successfully!";
        message.classList.add("success-message");

        loadAssignments();

    } catch (error) {
        message.textContent = "Could not save assignment.";
        message.classList.add("error-message");
    }
}

// ==========================================
// LOAD ASSIGNMENTS
// ==========================================

function loadAssignments() {
    const assignments = getSavedData("studyAssignments");
    const list = $("assignmentList");

    if (!list) return;

    if ($("assignmentCount")) {
        $("assignmentCount").textContent = assignments.length;
    }

    list.innerHTML = "";

    if (assignments.length === 0) {
        list.innerHTML = '<p class="empty">No assignments added yet.</p>';
        return;
    }

    assignments.forEach(assignment => {
        const item = document.createElement("div");
        item.className = "item";

        const info = document.createElement("div");

        const title = document.createElement("strong");
        title.textContent = assignment.title;

        const details = document.createElement("small");
        details.textContent =
            assignment.subject + " • Submission Date: " + assignment.date;

        info.append(title, details);

        item.append(info, createTracker(assignment.date));

        const del = document.createElement("button");
        del.className = "delete-btn";
        del.textContent = "Delete";

        del.onclick = () => deleteAssignment(assignment.id);

        item.appendChild(del);
        list.appendChild(item);
    });
}

// ==========================================
// DELETE ASSIGNMENT
// ==========================================

function deleteAssignment(id) {
    const assignments = getSavedData("studyAssignments");

    const updated = assignments.filter(
        assignment => assignment.id !== id
    );

    saveData("studyAssignments", updated);
    loadAssignments();
}

// --------------------------------------------------
// 11. MARKS CALCULATOR
// --------------------------------------------------

async function calculateMarks() {
    const obtainedInput = $("obtained").value;
    const totalInput = $("total").value;

    const obtained = Number(obtainedInput);
    const total = Number(totalInput);

    if (obtainedInput === "" || totalInput === "" ||
        total <= 0 || obtained < 0 || obtained > total) {
        $("marksResult").textContent = "Please enter valid marks.";
        return;
    }
    try {
        const data = await api("/api/percentage", "POST", {
            obtained,
            total
        });

        const percentage = data.percentage !== undefined
            ? Number(data.percentage)
            : (obtained / total) * 100;

        const grade =
            percentage >= 85 ? "A" :
            percentage >= 80 ? "A-" :
            percentage >= 75 ? "B+" :
            percentage >= 70 ? "B" :
            percentage >= 65 ? "B-" :
            percentage >= 60 ? "C" :
            percentage >= 50 ? "D" : "F";

        const cgpa =
            percentage >= 85 ? "4.00" :
            percentage >= 80 ? "3.70" :
            percentage >= 75 ? "3.30" :
            percentage >= 70 ? "3.00" :
            percentage >= 65 ? "2.70" :
            percentage >= 60 ? "2.30" :
            percentage >= 50 ? "2.00" : "0.00";

        $("marksResult").innerHTML =
            "Percentage: " + percentage.toFixed(2) + "%" +
            "<br>Grade: " + (data.grade || grade) +
            "<br>CGPA estimate: " + cgpa + " / 4.00";

    } catch (error) {
        $("marksResult").textContent = "Error: " + error.message;
    }
}

// --------------------------------------------------
// ==========================================
// // ==========================================
// REAL MCQ QUIZ SYSTEM
// ==========================================
var quizBank = {

    "Programming Fundamentals": [
        {
            question: "Which programming language is used in this course?",
            options: ["HTML", "C++", "CSS", "SQL"],
            answer: 1,
            explanation: "C++ is used to learn Programming Fundamentals."
        },
        {
            question: "Which symbol ends a statement in C++?",
            options: [".", ":", ";", ","],
            answer: 2,
            explanation: "A semicolon ends most C++ statements."
        },
        {
            question: "Which data type stores whole numbers?",
            options: ["int", "float", "char", "string"],
            answer: 0,
            explanation: "The int data type stores integer values."
        },
        {
            question: "Which loop executes while a condition is true?",
            options: ["if", "while", "switch", "break"],
            answer: 1,
            explanation: "A while loop repeats while its condition is true."
        },
        {
            question: "Which statement is used for decision making?",
            options: ["cout", "cin", "if", "return"],
            answer: 2,
            explanation: "The if statement checks a condition."
        }
    ],

    "Discrete Structures": [
        {
            question: "What is a set?",
            options: [
                "Collection of distinct objects",
                "A programming language",
                "A loop",
                "A computer"
            ],
            answer: 0,
            explanation: "A set is a collection of distinct objects."
        },
        {
            question: "What does ∪ represent?",
            options: ["Intersection", "Union", "Division", "Subtraction"],
            answer: 1,
            explanation: "The symbol ∪ represents union."
        },
        {
            question: "What does ∩ represent?",
            options: ["Union", "Addition", "Intersection", "Multiplication"],
            answer: 2,
            explanation: "The symbol ∩ represents intersection."
        },
        {
            question: "What is a proposition?",
            options: [
                "A statement that is true or false",
                "A question",
                "A command",
                "A variable"
            ],
            answer: 0,
            explanation: "A proposition has a definite truth value."
        },
        {
            question: "What is the negation of True?",
            options: ["True", "False", "Both", "None"],
            answer: 1,
            explanation: "The negation of True is False."
        }
    ],

    "Functional English": [
        {
            question: "Which one is a noun?",
            options: ["Beautiful", "Quickly", "Book", "Run"],
            answer: 2,
            explanation: "Book is a noun because it names a thing."
        },
        {
            question: "What is the plural of Child?",
            options: ["Childs", "Children", "Childes", "Childrens"],
            answer: 1,
            explanation: "Children is the plural form of child."
        },
        {
            question: "Which one is an adjective?",
            options: ["Beautiful", "Quickly", "Running", "Happiness"],
            answer: 0,
            explanation: "Beautiful describes a noun, so it is an adjective."
        },
        {
            question: "What is the past tense of Go?",
            options: ["Goes", "Going", "Went", "Gone"],
            answer: 2,
            explanation: "Went is the simple past tense of Go."
        },
        {
            question: "Choose the correct sentence.",
            options: [
                "She go to school.",
                "She goes to school.",
                "She going school.",
                "She gone to school."
            ],
            answer: 1,
            explanation: "She goes to school is grammatically correct."
        }
    ],

    "Applications of ICT": [
        {
            question: "What does ICT stand for?",
            options: [
                "Information and Communication Technology",
                "Internet Computer Transfer",
                "International Communication Tool",
                "Information Control Technique"
            ],
            answer: 0,
            explanation: "ICT stands for Information and Communication Technology."
        },
        {
            question: "Which device is used to input text?",
            options: ["Monitor", "Keyboard", "Printer", "Speaker"],
            answer: 1,
            explanation: "A keyboard is used to enter text."
        },
        {
            question: "What does CPU stand for?",
            options: [
                "Central Processing Unit",
                "Computer Personal Unit",
                "Central Program Utility",
                "Control Processing User"
            ],
            answer: 0,
            explanation: "CPU stands for Central Processing Unit."
        },
        {
            question: "Which is an operating system?",
            options: ["Google", "Windows", "YouTube", "MS Word"],
            answer: 1,
            explanation: "Windows is an operating system."
        },
        {
            question: "Which software is used for presentations?",
            options: ["MS Excel", "MS Word", "MS PowerPoint", "Notepad"],
            answer: 2,
            explanation: "MS PowerPoint is used to create presentations."
        }
    ],

    "Ideology and Constitution of Pakistan": [
        {
            question: "When did Pakistan become independent?",
            options: ["1940", "1945", "1947", "1956"],
            answer: 2,
            explanation: "Pakistan became independent on 14 August 1947."
        },
        {
            question: "Who is known as the founder of Pakistan?",
            options: [
                "Allama Iqbal",
                "Liaquat Ali Khan",
                "Quaid-e-Azam",
                "Sir Syed Ahmad Khan"
            ],
            answer: 2,
            explanation: "Quaid-e-Azam Muhammad Ali Jinnah is the founder of Pakistan."
        },
        {
            question: "When was the Lahore Resolution passed?",
            options: ["1930", "1940", "1947", "1956"],
            answer: 1,
            explanation: "The Lahore Resolution was passed in 1940."
        },
        {
            question: "What is the capital of Pakistan?",
            options: ["Lahore", "Karachi", "Multan", "Islamabad"],
            answer: 3,
            explanation: "Islamabad is the capital of Pakistan."
        },
        {
            question: "When was the first Constitution of Pakistan enforced?",
            options: ["1947", "1956", "1962", "1973"],
            answer: 1,
            explanation: "The first Constitution was enforced in 1956."
        }
    ]

};


// ==========================================
// QUIZ VARIABLES
// ==========================================

let currentQuiz = [];
let currentQuestion = 0;
let userAnswers = [];
let quizSubject = "";

// ==========================================
// START QUIZ
// ==========================================

function startRealQuiz() {

    const subject = document.getElementById("quizSubject").value;

    if (!subject) {
        alert("Please select a subject first.");
        return;
    }

    if (!quizBank[subject]) {
        alert("Questions are not available for this subject.");
        return;
    }

    quizSubject = subject;
    currentQuiz = quizBank[subject];

    currentQuestion = 0;
    userAnswers = [];

    document.getElementById("quizResult").innerHTML = "";

    document.getElementById("realQuizArea").style.display = "block";

    showQuizQuestion();
}


// ==========================================
// DISPLAY QUESTION
// ==========================================

function showQuizQuestion() {

    const quizArea = document.getElementById("realQuizArea");

    const q = currentQuiz[currentQuestion];

    let html = `
        <div class="quiz-question-box">

            <h3>${quizSubject}</h3>

            <p>
                Question ${currentQuestion + 1}
                of ${currentQuiz.length}
            </p>

            <h4>${q.question}</h4>

            <div class="quiz-options">
    `;

    q.options.forEach((option, index) => {

        html += `
            <label class="quiz-option">

                <input
                    type="radio"
                    name="quizAnswer"
                    value="${index}"
                >

                ${option}

            </label>
        `;

    });

    html += `
            </div>

            <button onclick="nextQuizQuestion()">

                ${
                    currentQuestion === currentQuiz.length - 1
                    ? "Submit Quiz"
                    : "Next Question"
                }

            </button>

        </div>
    `;

    quizArea.innerHTML = html;
}


// ==========================================
// NEXT QUESTION
// ==========================================

function nextQuizQuestion() {

    const selected = document.querySelector(
        'input[name="quizAnswer"]:checked'
    );

    if (!selected) {
        alert("Please select an answer first.");
        return;
    }

    userAnswers[currentQuestion] = Number(selected.value);

    if (currentQuestion < currentQuiz.length - 1) {

        currentQuestion++;

        showQuizQuestion();

    } else {

        calculateRealQuizResult();

    }
}


// ==========================================
// CALCULATE QUIZ RESULT
// ==========================================

function calculateRealQuizResult() {

    let score = 0;

    currentQuiz.forEach((q, index) => {

        if (userAnswers[index] === q.answer) {
            score++;
        }

    });

    const total = currentQuiz.length;

    const percentage = Math.round((score / total) * 100);

    let message = "";

    if (percentage >= 80) {
        message = "Excellent! Outstanding performance!";
    } else if (percentage >= 60) {
        message = "Good job! Keep improving.";
    } else if (percentage >= 40) {
        message = "Nice effort! More practice is needed.";
    } else {
        message = "Keep learning! You can improve your score.";
    }

    let html = `

        <div class="quiz-result-box">

            <h2>Quiz Completed!</h2>

            <h3>${quizSubject}</h3>

            <h1>${percentage}%</h1>

            <p><strong>Total Questions:</strong> ${total}</p>

            <p><strong>Correct Answers:</strong> ${score}</p>

            <p><strong>Wrong Answers:</strong> ${total - score}</p>

            <p><strong>Your Score:</strong> ${score} / ${total}</p>

            <h3>${message}</h3>

            <hr>

            <h3>Answer Review</h3>

    `;

    currentQuiz.forEach((q, index) => {

        const isCorrect = userAnswers[index] === q.answer;

        html += `

            <div class="quiz-review-item">

                <p><strong>Q${index + 1}:</strong> ${q.question}</p>

                <p>
                    Your Answer:
                    ${q.options[userAnswers[index]]}
                </p>

                <p>
                    Correct Answer:
                    ${q.options[q.answer]}
                </p>

                <p>
                    ${isCorrect ? "✓ Correct" : "✗ Incorrect"}
                </p>

                <p>
                    Explanation: ${q.explanation}
                </p>

                <hr>

            </div>

        `;

    });

    html += `

            <button onclick="restartRealQuiz()">
                Try Again
            </button>

        </div>

    `;

    document.getElementById("realQuizArea").innerHTML = "";

    document.getElementById("realQuizResult").innerHTML = html;
}


// ==========================================
// RESTART QUIZ
// ==========================================

function restartRealQuiz() {

    startRealQuiz();

}

// --------------------------------------------------
// 13. START WEBSITE
// --------------------------------------------------

loadProfile();
loadTasks();
loadAssignments();

console.log("Smart Student Survival Assistant is running!");
// ==========================================
// FIX STUDY TASK AND ASSIGNMENT BUTTONS
// ==========================================

function connectStudyButtons() {

    const taskButton = document.querySelector(
        '#tasks button.primary'
    );

    const assignmentButton = document.querySelector(
        '#assignments button.primary'
    );

    if (taskButton) {
        taskButton.addEventListener("click", function () {
            addTask();
        });
    }

    if (assignmentButton) {
        assignmentButton.addEventListener("click", function () {
            addAssignment();
        });
    }
}

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        connectStudyButtons
    );
} else {
    connectStudyButtons();
}
console.log("TASK FUNCTION:", typeof addTask);
console.log("ASSIGNMENT FUNCTION:", typeof addAssignment);
console.log("LOAD TASKS:", typeof loadTasks);
console.log("LOAD ASSIGNMENTS:", typeof loadAssignments);
