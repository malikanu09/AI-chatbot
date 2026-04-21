import User from "../models/user.model.js";

export const Message = async (req, res) => {
    try {
        const { text } = req.body;
        if (!text?.trim()) return res.status(400).json({ error: "Kuch toh likho!" });

        await User.create({ sender: "user", text });

        const botResponses = {
            // --- HR & PERSONAL (1-15) ---
            "hi": "Hi! I'm Botspoof. Ready to prep for your MERN/DSA interview?",
            "hello": "Hello! Let's start your interview practice. What topic should we pick?",
            "tell me about yourself": "I am an AI Assistant created by Anu, designed to help candidates ace technical interviews.",
            "strengths": "My strengths are quick problem-solving, consistency, and a deep understanding of full-stack development.",
            "weaknesses": "I sometimes focus too much on minor details, but I'm working on better time management.",
            "hire you": "I have hands-on MERN experience, a university silver medal in sports, and I'm a consistent topper.",
            "5 years": "In 5 years, I see myself as a Lead Full-Stack Developer building scalable products.",
            "stress": "I handle stress by breaking big problems into small, manageable tasks and staying organized.",
            "teamwork": "I enjoy collaborating. Teamwork brings diverse ideas that lead to better solutions.",
            "disagreement": "I prefer data-driven discussions and listening to others to find a middle ground.",
            "achievement": "Successfully building this MERN chatbot and winning a silver medal in Shot Put (UTU).",
            "leadership": "To me, leadership is about guiding others while being open to learning from the team.",
            "salary": "I am looking for a package between 10-30 LPA, depending on the role and growth opportunities.",
            "why software": "I love the logic behind solving real-world problems through code.",
            "hobbies": "Apart from coding, I enjoy sports and staying active, which keeps my mind sharp.",

            // --- DSA (16-35) ---
            "data structure": "It's a way to organize and store data efficiently, like Arrays, Trees, or Graphs.",
            "array": "An array stores similar data types in contiguous memory locations. Fast access, fixed size.",
            "linked list": "A linear data structure where elements are nodes connected by pointers. Dynamic size.",
            "stack": "Stack is LIFO (Last In First Out). Think of a pile of plates.",
            "queue": "Queue is FIFO (First In First Out). Think of a line at a ticket counter.",
            "time complexity": "It's the amount of time an algorithm takes to run relative to input size (Big O).",
            "space complexity": "It refers to the total memory space required by an algorithm to execute.",
            "recursion": "A process where a function calls itself to solve smaller sub-problems.",
            "binary search": "An O(log n) search algorithm that works by dividing a sorted array in half.",
            "linear search": "An O(n) search that checks every element one by one.",
            "bubble sort": "A simple sorting algorithm that swaps adjacent elements if they are in the wrong order.",
            "tree": "A hierarchical structure with a root and child nodes. Very useful for search operations.",
            "graph": "A collection of nodes (vertices) and edges that connect them.",
            "hashing": "Using a hash function to map data to a fixed-size value for fast retrieval.",
            "pointer": "A variable that stores the memory address of another variable.",
            "dynamic programming": "Solving complex problems by breaking them into overlapping sub-problems (DP).",
            "bst": "In a Binary Search Tree, left is smaller and right is larger than the parent node.",
            "heap": "A special tree-based structure used in priority queues (Max-heap or Min-heap).",
            "bfs": "Breadth-First Search visits neighbors first before going deeper into a graph.",
            "dfs": "Depth-First Search goes deep into a branch before backtracking.",

            // --- MERN & WEB DEV (36-50) ---
            "mern": "MERN stands for MongoDB (DB), Express (Backend), React (Frontend), and Node.js (Runtime).",
            "react": "A JS library for building fast and interactive User Interfaces using components.",
            "virtual dom": "A lightweight copy of the real DOM that React uses for efficient UI updates.",
            "node": "Node.js is a JavaScript runtime built on Chrome's V8 engine for server-side coding.",
            "express": "A minimal web framework for Node.js used to build robust APIs.",
            "mongodb": "A NoSQL database that stores data in JSON-like flexible documents.",
            "hooks": "Hooks (useState, useEffect) let you use state in functional components.",
            "state": "An object that holds dynamic data within a React component.",
            "props": "Properties used to pass data from a parent component to a child.",
            "middleware": "Functions that run between receiving a request and sending a response in Express.",
            "rest api": "An architecture using HTTP methods (GET, POST, PUT, DELETE) to handle data.",
            "jwt": "JSON Web Token is used for secure authentication and data sharing.",
            "cors": "Cross-Origin Resource Sharing allows your backend to talk to a different frontend domain.",
            "npm": "Node Package Manager, the tool used to install and manage JS libraries.",
            "git": "A version control system to track changes in your code and collaborate.",
        };

        const normalizedText = text.toLowerCase().trim();
        let botResponse = null;

        // SMART KEYWORD MATCHING
        for (let key in botResponses) {
            if (normalizedText.includes(key)) {
                botResponse = botResponses[key];
                break; 
            }
        }

        if (!botResponse) {
            botResponse = "Ye sawal badhiya hai! Main abhi iska jawab seekh raha hoon. MERN ya DSA prep ke baare mein kuch aur poochiye!";
        }

        return res.status(200).json({ botMessage: botResponse });

    } catch (error) {
        console.log("Error:", error);
        return res.status(500).json({ error: "Server Error" });
    }
};