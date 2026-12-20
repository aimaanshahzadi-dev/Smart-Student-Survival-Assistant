#include <iostream>
#include <string>
#include <cstdlib>
using namespace std;

// Percentage calculator - AAP KA PURANA CODE, SAME HAI
double calculatePercentage(double obtained, double total) {
    if (total <= 0 || obtained < 0 || obtained > total) return -1;
    return (obtained / total) * 100;
}
string calculateGrade(double percentage) {
    if (percentage >= 80) return "A+";
    else if (percentage >= 70) return "A";
    else if (percentage >= 60) return "B";
    else if (percentage >= 50) return "C";
    else if (percentage >= 40) return "D";
    else return "F";
}
double calculateQuizScore(int correct, int total) {
    if (total <= 0 || correct < 0 || correct > total) return -1;
    return (static_cast<double>(correct) / total) * 100;
}

// Helper: 3 topics + revision ke liye chhota function
string makeNotes(string title, string t1, string t2, string t3, string r1, string r2, string r3, string mode) {
    if (mode == "topics") {
        return "\n========================================\n" + title + "\n========================================\n\nTOPIC 1:\n" + t1 + "\n\nTOPIC 2:\n" + t2 + "\n\nTOPIC 3:\n" + t3 + "\n\n========================================\nEND OF NOTES\n========================================\n";
    }
    if (mode == "revision") {
        return "\n" + title + " - QUICK REVISION\n1. " + r1 + "\n2. " + r2 + "\n3. " + r3 + "\nEXAM TIP: Har topic ka ek program / ek misal zaroor yaad karein.\n";
    }
    return "Invalid study mode.";
}

string getStudyMaterial(string subject, string mode) {
    // ---------- SEMESTER 1 ----------
    if (subject == "pf") {
        if (mode == "topics") {
            return R"STUDY(

 PROGRAMMING FUNDAMENTALS - COMPLETE NOTES


TOPIC 1: VARIABLES AND DATA TYPES
A variable is a named memory location used to store data.
Types: int, float, double, char, string, bool.
Example: int age = 18; float marks = 85.5; string name = "Sania";

TOPIC 2: IF-ELSE CONDITIONS
If-else decision making ke liye hota hai.
if (marks >= 50) cout << "Pass"; else cout << "Fail";
Types: simple if, if-else, else-if ladder, nested if.

TOPIC 3: LOOPS
Loop ek kaam bar bar karta hai.
Types: for, while, do-while.
Example: for (int i=1; i<=5; i++) cout << i;

TOPIC 4: ARRAYS
Array ek hi naam me same type ki kayi values rakhta hai.
Example: int marks[5] = {80,75,90,85,70}; Index 0 se shuru hota hai.

TOPIC 5: FUNCTIONS
Function ek reusable block hai jo ek kaam karta hai.
Example: int add(int a,int b){ return a+b; }

TOPIC 6: STRUCTURES
struct Student { string name; int rollNo; float marks; };
Members ko dot (.) se access karte hain.

END OF PROGRAMMING FUNDAMENTALS NOTES

)STUDY";
        }
        if (mode == "revision") return "PF Revision: Variables, If-Else, Loops, Arrays, Functions, Structures. Har topic ka ek program yaad karein.";
        return "Invalid study mode.";
    }
    if (subject == "ict") {
        return makeNotes("ICT - SEM 1 - HEC",
        "Introduction to ICT: ICT ka matlab Information and Communication Technology hai. Computer, Mobile, Internet sab ICT me aate hain. ICT se parhna, kaam aur communication asan hota hai.",
        "Computer Hardware and Software: Hardware wo cheez hai jisko hum chhu sakte hain - Keyboard, Mouse, Monitor. Software programs hote hain - Windows, MS Word, Browser. Hardware bina Software ke kaam nahi karta.",
        "Internet, Networks and Communication: Internet duniya bhar ke computers ko jorta hai. Network me computers ek doosre se data share karte hain. Email, WhatsApp, Zoom sab Internet se chalte hain.",
        "ICT = Information + Communication + Technology.", "Hardware = physical parts, Software = programs.", "Internet computers ko jorta hai.", mode);
    }
    if (subject == "islamiat") {
        return makeNotes("ISLAMIAT - SEM 1 - HEC",
        "Allah Taala - Mukammal Sabaq: Allah Taala ek hai, uska koi shareek nahi. Yehi Tauheed hai. Allah har cheez ka Khaliq hai, usne zameen, aasman, insan sab banaye. Allah har dua sunta hai, har jagah se dekh raha hai. Hame sirf Allah se mangna chahiye aur usi par bharosa karna chahiye. Sabaq: Allah par yaqeen ho to kisi se darne ki zaroorat nahi.",
        "Namaz: Namaz din me 5 waqt farz hai: Fajr, Zohar, Asar, Maghrib, Isha. Namaz insan ko buraion se rokti hai aur dil ko sukoon deti hai. Wuzu karke, waqt par Namaz parhna chahiye.",
        "Akhlaq: Ache Akhlaq ka matlab hai: Sach bolna, Bado ka adab karna, Choton se mohabbat karna, Kisi ko takleef na dena, Amanat me khayanat na karna.",
        "Tauheed: Allah ek hai.", "Namaz 5 waqt farz hai.", "Akhlaq: Sach + Adab + Mohabbat.", mode);
    }
    if (subject == "english") {
        return makeNotes("ENGLISH - SEM 1 - HEC",
        "Grammar: Grammar sahi jumla banana sikhata hai. Tenses: Present, Past, Future. Active Passive aur Direct Indirect isme aate hain. Misal: He writes a letter - Active. A letter is written by him - Passive.",
        "Essay Writing: Essay me 3 hisse hote hain: Introduction, Body, Conclusion. Introduction me topic ka taaruf, Body me tafseel, Conclusion me natija likhte hain.",
        "Comprehension: Passage ko dhyan se parh kar sawalon ke jawab dena. Pehle passage 2 bar parhein, phir sawal dekhein, phir jawab likhein.",
        "Grammar = sahi jumla.", "Essay = Intro + Body + Conclusion.", "Comprehension = pehle parhein, phir jawab.", mode);
    }
    if (subject == "pakstudies") {
        return makeNotes("PAKISTAN STUDIES - SEM 1 - HEC",
        "Ideology of Pakistan: Pakistan ka matlab La Ilaha Illallah hai. Pakistan Islam ke naam par bana. Quaid-e-Azam Muhammad Ali Jinnah ne iski qayadat ki. 14 August 1947 ko Pakistan bana.",
        "Constitution: Constitution mulk ka sab se bara qanoon hai. Pakistan me 1973 ka Constitution chalta hai. Isme har shehri ke huqooq likhe hain.",
        "Geography of Pakistan: Pakistan ke 4 sube hain: Punjab, Sindh, KPK, Balochistan. Dar-ul-Hakoomat Islamabad hai. Sab se bara suba Balochistan hai, sab se zyada abadi Punjab me hai.",
        "Pakistan 14 Aug 1947 ko bana.", "1973 ka Constitution chalta hai.", "4 sube: Punjab, Sindh, KPK, Balochistan.", mode);
    }
    // ---------- SEMESTER 2 ----------
    if (subject == "discrete") {
        return makeNotes("DISCRETE STRUCTURES - SEM 2 - HEC",
        "Logic and Propositions - Deep Detail: Logic sach (True) aur jhoot (False) ko check karta hai. Proposition wo jumla hai jo sach ya jhoot ho. AND (&&): Dono sach to jawab sach. OR (||): Ek bhi sach to jawab sach. NOT (!): Sach ko jhoot kar deta hai. Truth Table har mumkin surat ka jawab likhta hai. Misal: Darwaza kholne ke liye Chabi AUR Handle dono chahiye - ye AND logic hai.",
        "Sets and Set Operations: Set cheezon ka well-defined group hai. Misal: {1,2,3}. Union: Dono sets ko mila dena. Intersection: Jo dono me common hai. Difference: Jo ek me hai doosre me nahi. Complement: Jo set me nahi hai.",
        "Relations and Functions: Relation do sets ke darmiyan talluq batata hai. Function ek khaas relation hai jisme har input ka sirf ek output hota hai. Misal: Har student ka sirf ek roll number hota hai.",
        "Proposition = sach ya jhoot wala jumla.", "Set = cheezon ka group.", "Function = har input ka ek output.", mode);
    }
    if (subject == "oop") {
        return makeNotes("OBJECT ORIENTED PROGRAMMING - SEM 2 - HEC",
        "Classes and Objects: Class ek naksha (blueprint) hai, Object us nakshay se bani hui cheez hai. Misal: Car class hai, meri Car object hai. Class me data + functions hote hain.",
        "Inheritance: Ek class doosri class ki khoobiyan le leti hai. Parent class ko Base, Child ko Derived kehte hain. Misal: Janwar class se Kutta class ne khoobiyan leen.",
        "Polymorphism and Encapsulation: Polymorphism ka matlab ek naam, kayi kaam. Encapsulation ka matlab data ko chhupana aur sirf zaroori cheez dikhana. Misal: ATM machine andar ka data nahi dikhata, sirf button dikhata hai.",
        "Class = naksha, Object = bani hui cheez.", "Inheritance = khoobiyan lena.", "Encapsulation = data chhupana.", mode);
    }
    if (subject == "dld") {
        return makeNotes("DIGITAL LOGIC DESIGN - SEM 2 - HEC",
        "Number Systems: Binary (0,1), Decimal (0-9), Octal, Hexadecimal. Computer sirf Binary samajhta hai. Misal: Decimal 5 = Binary 101.",
        "Logic Gates: AND, OR, NOT, NAND, NOR, XOR. AND: dono 1 to output 1. OR: ek bhi 1 to output 1. NOT: 1 ko 0 kar deta hai.",
        "Combinational Circuits: Adder, Multiplexer, Decoder. Adder do numbers ko jorta hai. Multiplexer kayi inputs me se ek ko chunta hai.",
        "Computer sirf 0 aur 1 samajhta hai.", "Gates: AND, OR, NOT.", "Adder = jorne wala circuit.", mode);
    }
    // ---------- SEMESTER 3 ----------
    if (subject == "datastruct") {
        return makeNotes("DATA STRUCTURES - SEM 3 - HEC",
        "Arrays and Linked Lists: Array me data ek line me hota hai. Linked List me har dabba agle dabbe ka pata rakhta hai. Linked List me naya data dalna asan hai.",
        "Stacks and Queues: Stack = LIFO, jo sab se akhir me gaya wo pehle bahar aaye ga. Misal: Plates ka dher. Queue = FIFO, jo pehle gaya wo pehle bahar aaye ga. Misal: Bank ki line.",
        "Trees and Graphs: Tree me ek Root hota hai aur neeche branches hoti hain. Misal: Family Tree. Graph me Points aur Lines hoti hain. Misal: Google Maps ka rasta.",
        "Stack = LIFO, Queue = FIFO.", "Linked List = jura hua data.", "Tree = Root + Branches.", mode);
    }
    if (subject == "co") {
        return makeNotes("COMPUTER ORGANIZATION - SEM 3 - HEC",
        "CPU: CPU computer ka dimagh hai. Iske 3 hisse: ALU (hisab), CU (control), Registers (chhoti memory).",
        "Memory Hierarchy: Cache sab se tez, phir RAM, phir Hard Disk. Cache chhoti lekin tez hoti hai.",
        "Instruction Cycle: Fetch, Decode, Execute, Store. Pehle hukm lana, phir samajhna, phir chalana, phir save karna.",
        "CPU = dimagh.", "Cache tez, Hard Disk bari.", "Cycle = Fetch, Decode, Execute.", mode);
    }
    // ---------- SEMESTER 4 ----------
    if (subject == "os") {
        return makeNotes("OPERATING SYSTEMS - SEM 4 - HEC",
        "Introduction to OS: OS hardware aur user ke darmiyan pul hai. Misal: Windows, Linux, Android. OS bina computer nahi chal sakta.",
        "Process Management: Process wo program hai jo chal raha hai. OS ek waqt me kayi processes ko sambhalta hai. Scheduling se faisla hota hai kis ko pehle CPU mile ga.",
        "Deadlock and Memory Management: Deadlock jab 2 processes ek doosre ka intezar karte rahen aur koi aage na barhe. Memory Management me OS yaad rakhta hai kis ko kitni memory mili.",
        "OS = hardware aur user ka pul.", "Process = chalta hua program.", "Deadlock = ek doosre ka intezar.", mode);
    }
    if (subject == "db") {
        return makeNotes("DATABASE SYSTEMS - SEM 4 - HEC",
        "Introduction to Database: Database data ko tartib se rakhta hai. Misal: School ka sara record ek Database me hota hai. DBMS usko chalata hai.",
        "SQL: SQL se data nikala aur dala jata hai. SELECT data nikalta hai, INSERT naya data dalta hai, UPDATE purana badalta hai, DELETE mitata hai.",
        "Normalization: Normalization se data ki dohrahat (duplication) khatam hoti hai. Misal: Ek student ka naam ek hi jagah likha ho, har jagah nahi.",
        "Database = tartib se data.", "SQL = SELECT, INSERT, UPDATE, DELETE.", "Normalization = duplication khatam.", mode);
    }
    // ---------- SEMESTER 5 ----------
    if (subject == "se") {
        return makeNotes("SOFTWARE ENGINEERING - SEM 5 - HEC",
        "SDLC: Software banane ke steps: Requirement, Design, Coding, Testing, Maintenance. Pehle samajhna, phir banana, phir test karna.",
        "Agile Model: Agile me kaam chhote chhote hisson me hota hai. Har 2 hafte baad naya hissa client ko dikhaya jata hai. Ghalti jaldi pakri jati hai.",
        "Testing: Testing se pata chalta hai software sahi chal raha hai ya nahi. Unit Testing chhota hissa test karta hai, System Testing poora software test karta hai.",
        "SDLC = 5 steps.", "Agile = chhote hisse.", "Testing = ghalti pakarna.", mode);
    }
    if (subject == "cn") {
        return makeNotes("COMPUTER NETWORKS - SEM 5 - HEC",
        "OSI Model: OSI ke 7 layers hain: Physical, Data Link, Network, Transport, Session, Presentation, Application. Har layer ka apna kaam hai.",
        "TCP/IP: TCP data ko tukron me bhejta hai, IP unko sahi pata par pohunchata hai. Dono mil kar Internet chalate hain.",
        "IP Addressing: Har device ka ek alag IP Address hota hai. Misal: 192.168.1.1. Is se pata chalta hai data kahan bhejna hai.",
        "OSI = 7 layers.", "TCP = tukre karna, IP = pata.", "IP = device ka address.", mode);
    }
    // ---------- SEMESTER 6 ----------
    if (subject == "compiler") {
        return makeNotes("COMPILER CONSTRUCTION - SEM 6 - HEC",
        "Phases of Compiler: Lexical, Syntax, Semantic, Code Generation. Pehle lafz alag, phir jumla check, phir matlab, phir code banana.",
        "Lexical Analysis: Code ko chhote chhote Tokens me torna. Misal: int age = 20; me int, age, =, 20 alag Tokens hain.",
        "Parsing: Parser check karta hai ke jumla Grammar ke mutabiq hai ya nahi. Agar bracket band nahi to Error aata hai.",
        "Compiler = code ko machine code banana.", "Tokens = chhote tukre.", "Parser = grammar check.", mode);
    }
    if (subject == "hci") {
        return makeNotes("HUMAN COMPUTER INTERACTION - SEM 6 - HEC",
        "Usability: Software asan, tez aur ghalti se bachne wala hona chahiye. User ko sochna na pare ke button kahan hai.",
        "UI Design: Button bare, rang saaf, likhai parhne wali ho. Jo cheez zyada zaroori hai wo oopar ho.",
        "User Testing: Asli users se software chalwa kar dekhna ke unko kahan mushkil ho rahi hai. Phir usko theek karna.",
        "Usability = asan istemal.", "UI = dikhne wala hissa.", "Testing = user se check karwana.", mode);
    }
    // ---------- SEMESTER 7 ----------
    if (subject == "ai") {
        return makeNotes("ARTIFICIAL INTELLIGENCE - SEM 7 - HEC",
        "Introduction to AI: AI ka matlab computer ko insan jaisa sochna sikhana. Misal: Google Assistant, ChatGPT.",
        "Machine Learning: Machine Learning me computer misalon se seekhta hai. Jitni zyada misalein, utna acha seekhta hai.",
        "Search Algorithms: Rasta dhoondna. Misal: Google Maps sab se chhota rasta BFS / A* se dhoondta hai.",
        "AI = insan jaisa sochna.", "ML = misalon se seekhna.", "Search = rasta dhoondna.", mode);
    }
    if (subject == "cyber") {
        return makeNotes("CYBER SECURITY - SEM 7 - HEC",
        "Introduction: Cyber Security computer aur data ko choron se bachata hai. Misal: Password, Antivirus.",
        "Malware: Virus, Worm, Trojan ye sab nuksan pohunchane wale programs hain. Anjaan link par click nahi karna chahiye.",
        "Cryptography: Data ko code me badalna taake chor parh na sake. Misal: WhatsApp ke messages encrypted hote hain.",
        "Security = bachao.", "Malware = nuksan wala program.", "Cryptography = code me badalna.", mode);
    }
    // ---------- SEMESTER 8 ----------
    if (subject == "pp") {
        return makeNotes("PROFESSIONAL PRACTICES - SEM 8 - HEC",
        "Ethics: Kaam me imandari, jhoot na bolna, doosre ka kaam chori na karna. Professional insan apne kaam ka zimmedar hota hai.",
        "CV and Interview: CV me apni taleem, skills aur projects saaf likhein. Interview me waqt par jayein, aankhon me dekh kar jawab dein.",
        "Freelancing and Jobs: Freelancing me ghar beth kar kaam karte hain. Job me office me kaam karte hain. Dono me mehnat aur waqt ki pabandi zaroori hai.",
        "Ethics = imandari.", "CV = apna taaruf.", "Job = waqt ki pabandi.", mode);
    }
    if (subject == "ml") {
        return makeNotes("MACHINE LEARNING - SEM 8 - HEC",
        "Supervised Learning: Teacher ke saath seekhna. Data me jawab pehle se likha hota hai. Misal: Bachon ki tasveer dekh kar batana ye billa hai ya kutta.",
        "Unsupervised Learning: Bina teacher ke seekhna. Computer khud groups banata hai. Misal: Ek jaisi cheezon ko ek group me rakhna.",
        "Overfitting: Jab computer sirf ratta lagaye, naya sawal na kar sake. Is se bachne ke liye naya data se test karte hain.",
        "Supervised = jawab pehle se pata.", "Unsupervised = khud group banana.", "Overfitting = ratta lagana.", mode);
    }
    if (subject == "physics") {
        return makeNotes("APPLIED PHYSICS - SEM 1 - HEC",
        "Motion: Har cheez harkat me hai. Speed = Fasla / Waqt. Misal: Agar car 60 km 1 ghante me jaye to speed 60 km/h hai.",
        "Force and Energy: Force wo dhakka hai jo cheez ko harkat deta hai. Energy kaam karne ki salahiyat hai. Misal: Chalta hua pankha Energy se chalta hai.",
        "Electricity: Bijli taaron me behti hai. Voltage dhakka hai, Current behna hai. Misal: Mobile charger bijli ko battery me bhejta hai.",
        "Speed = Fasla / Waqt.", "Force = dhakka.", "Bijli = Voltage + Current.", mode);
    }
    if (subject == "math") {
        return makeNotes("GENERAL MATHEMATICS / CALCULUS - SEM 1 - HEC",
        "Numbers: Natural, Whole, Integer, Rational numbers. Misal: 1, 2, 3 Natural hain. -2, -1, 0, 1 Integer hain.",
        "Functions: Function ek machine hai, ek cheez dalo, doosri niklegi. Misal: f(x) = 2x, agar x=3 to jawab 6.",
        "Calculus - Limits and Derivatives: Derivative ka matlab tabdeeli ki raftaar. Misal: Car ki speed uski position ka derivative hai.",
        "Numbers ki aqsaam yaad karein.", "Function = machine.", "Derivative = tabdeeli ki raftaar.", mode);
    }
    if (subject == "quran") {
        return makeNotes("FEHM-E-QURAN I - SEM 1 - HEC",
        "Quran Allah Taala ki aakhri Kitab hai. Ye Huzoor (SAW) par nazil hui. Isme insan ki kamyabi ka rasta hai.",
        "Surah Fatiha: Ye Quran ki pehli Surah hai. Isme hum Allah se seedhe raste ki dua mangte hain.",
        "Allah Taala - Mukammal Sabaq: Allah ek hai, uska koi shareek nahi. Wo har dua sunta hai. Hame sirf us par bharosa karna chahiye.",
        "Quran = Allah ki Kitab.", "Surah Fatiha = dua.", "Tauheed = Allah ek hai.", mode);
    }
    return "Subject not found.";
}

int main(int argc, char* argv[]) {
    if (argc < 2) { cout << "Usage: percentage | study | quiz"; return 0; }
    string cmd = argv[1];
    if (cmd == "percentage" && argc >= 4) {
        double ob = atof(argv[2]); double tot = atof(argv[3]);
        double p = calculatePercentage(ob, tot);
        if (p < 0) { cout << "Invalid input"; return 0; }
        cout << p << "|" << calculateGrade(p);
        return 0;
    }
    if (cmd == "quiz" && argc >= 4) {
        int c = atoi(argv[2]); int t = atoi(argv[3]);
        cout << calculateQuizScore(c, t);
        return 0;
    }
    if (cmd == "study" && argc >= 4) {
        cout << getStudyMaterial(argv[2], argv[3]);
        return 0;
    }
    cout << "Invalid command.";
    return 0;
}