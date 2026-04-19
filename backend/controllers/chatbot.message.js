import User from "../models/user.model.js";

export const Message = async (req, res) => {
    try {
        const { text } = req.body;

        if (!text?.trim()) {
            return res.status(400).json({ error: "Kuch toh likho!" });
        }

        // 1. User ka message DB mein save karo
        const user = await User.create({ sender: "user", text });

        // 2. Ek hi jagah saare Questions aur Answers
        const botResponses = {
            // HR & Background
            "tell me about yourself": "I am an AI Interview Assistant built by a passionate developer to help students crack tech interviews.",
            "how do you handle pressure": "I stay calm, prioritize tasks using a To-Do list, and focus on one problem at a time.",
            "greatest achievement": "Successfully building this full-stack chatbot and connecting it with MongoDB!",

            // Data Structures (DSA)
            "what is a data structure": "It's a way of organizing and storing data so it can be used efficiently. Like Arrays, Linked Lists, or Trees.",
            "array vs linked list": "Arrays have fixed size and fast access. Linked Lists have dynamic size but slower access as you have to traverse nodes.",
            "what is time complexity": "It's the amount of time an algorithm takes to run based on the input size, usually measured in Big O notation.",
            "stack vs queue": "Stack is LIFO (Last In First Out) like a pile of plates. Queue is FIFO (First In First Out) like a movie ticket line.",

            // Web Dev & MERN
            "virtual dom": "A lightweight copy of the real DOM. React updates it first, compares it, and then only changes the necessary parts of the real UI.",
            "mern stack": "MERN stands for MongoDB, Express, React, and Node.js. It's a full-stack JavaScript framework.",
            "rest api": "It's an architectural style for providing standards between computer systems on the web, making it easier for systems to communicate.",
            // HR & Personal (1-10)
    "tell me about yourself": "I am Anu's AI Assistant, trained to help with tech interview preparation.",
    "what are your strengths": "My strengths include quick learning, problem-solving, and a strong grip on the MERN stack.",
    "what are your weaknesses": "Sometimes I focus too much on details, but I am learning to manage my time better with the Pomodoro technique.",
    "why should we hire you": "I have hands-on experience with MERN, a silver medal in sports (focus), and I am a college topper (consistency).",
    "where do you see yourself in 5 years": "I see myself as a Senior Full-Stack Developer, leading impactful projects and mentoring juniors.",
    "how do you handle stress": "I stay calm, break the problem into smaller tasks, and take short breaks to regain focus.",
    "why software engineering": "I love the thrill of solving real-world problems using logic and code.",
    "teamwork or individual": "I enjoy both, but I believe teamwork brings diverse perspectives that lead to better solutions.",
    "handle disagreement with teammate": "I prefer a data-driven discussion and listening to their technical perspective to find a middle ground.",
    "greatest achievement": "Being a university silver medalist and a college topper in B.Tech CSE.",

    // Data Structures (11-30)
    "what is a data structure": "A way of organizing and storing data efficiently, like Arrays, Stacks, or Queues.",
    "what is an array": "A collection of similar data types stored in contiguous memory locations.",
    "linked list vs array": "Arrays have fast access but fixed size. Linked Lists have dynamic size but slower access.",
    "what is a stack": "A LIFO (Last In First Out) data structure, like a pile of books.",
    "what is a queue": "A FIFO (First In First Out) data structure, like people waiting in a line.",
    "what is time complexity": "A measure of the time an algorithm takes to run relative to the input size (Big O notation).",
    "what is space complexity": "The total memory space required by an algorithm to complete its execution.",
    "what is recursion": "A process where a function calls itself to solve smaller instances of the same problem.",
    "binary search": "An efficient O(log n) search algorithm that works on sorted arrays by dividing the search interval in half.",
    "linear search": "A simple O(n) search that checks every element until the target is found.",
    "bubble sort": "A simple sorting algorithm that repeatedly steps through the list and swaps adjacent elements.",
    "what is a tree": "A hierarchical data structure with a root node and child nodes.",
    "what is a graph": "A collection of nodes (vertices) and edges that connect them.",
    "hashing": "A technique to uniquely identify objects and store them for fast retrieval using a hash function.",
    "what is a pointer": "A variable that stores the memory address of another variable.",
    "what is dynamic programming": "An optimization technique that solves complex problems by breaking them into overlapping subproblems.",
    "binary tree vs bst": "A Binary Search Tree (BST) is a binary tree where the left child is smaller and the right child is larger than the parent.",
    "what is a heap": "A special tree-based data structure that satisfies the heap property (max-heap or min-heap).",
    "what is a doubly linked list": "A linked list where each node has pointers to both the next and the previous node.",
    "what is bfs": "Breadth-First Search is a graph traversal algorithm that explores neighbors before going deeper.",

    // MERN & Web Dev (31-50)
    "what is mern": "MERN stands for MongoDB, Express, React, and Node.js—a full-stack JavaScript framework.",
    "what is react": "A JavaScript library for building user interfaces, especially single-page applications.",
    "what is virtual dom": "A lightweight copy of the Real DOM that React uses to optimize UI updates.",
    "what is nodejs": "A JavaScript runtime built on Chrome's V8 engine that allows running JS on the server.",
    "express js": "A minimal and flexible Node.js web application framework for building APIs.",
    "mongodb": "A NoSQL, document-oriented database that stores data in JSON-like formats.",
    "what is a hook": "Hooks like useState and useEffect allow you to use state and lifecycle features in functional components.",
    "what is state in react": "An object that holds data that may change over the lifetime of a component.",
    "props in react": "Short for properties, used to pass data from a parent component to a child component.",
    "what is middleware": "Functions that have access to the request and response objects to perform tasks before reaching the route.",
    "restful api": "An architectural style that uses HTTP requests (GET, POST, PUT, DELETE) to manage data.",
    "jwt": "JSON Web Token is used for securely transmitting information between parties as a JSON object.",
    "cors": "Cross-Origin Resource Sharing is a security feature that allows/restricts resources on a web page to be requested from another domain.",
    "what is npm": "Node Package Manager, the default package manager for Node.js.",
    "package json": "A file that contains metadata about the project and its dependencies.",
    "what is git": "A version control system to track changes in source code during development.",
    "useEffect hook": "A hook used for handling side effects like data fetching or DOM updates in functional components.",
    "redux": "A predictable state container for JavaScript apps, used for global state management.",
    "sql vs nosql": "SQL is relational and structured; NoSQL is non-relational and flexible like MongoDB.",
    "html vs css": "HTML provides the structure of a webpage, while CSS provides the styling and layout."
        };

        // 3. Match karne ka logic
        const normalizedText = text.toLowerCase().trim();
        const botResponse = botResponses[normalizedText] || "Ye sawal badhiya hai! Main abhi iska jawab seekh raha hoon. Kuch aur poocho?";

        // 4. Response bhej do
        return res.status(200).json({
            userMessage: user.text,
            botMessage: botResponse
        });

    } catch (error) {
        console.log("Error:", error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
};
  

     


