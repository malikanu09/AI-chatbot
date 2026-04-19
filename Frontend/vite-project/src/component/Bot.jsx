import React, { useState } from 'react';
import axios from 'axios';
import { FaUserCircle } from 'react-icons/fa';

function Bot() {
    const [messages, setMessages] = useState([]); 
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSendMessage = async () => {
        if (!input.trim()) return; 
        
        setLoading(true);
        const userMsg = { text: input, sender: 'user' };
        setMessages((prev) => [...prev, userMsg]);

        try { 
            const res = await axios.post("http://localhost:4002/bot/v1/message", {
                text: input
            });

            // Yahan 'botMessage' wahi key hai jo humne backend mein set ki thi
            if (res.data && res.data.botMessage) {
                const botMsg = { text: res.data.botMessage, sender: 'bot' };
                setMessages((prev) => [...prev, botMsg]);
            }

        } catch (error) {
            console.error("Error:", error);
            setMessages((prev) => [...prev, { text: "Server se connection nahi ho paya!", sender: 'bot' }]);
        } finally {
            setInput("");
            setLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') handleSendMessage();
    };

    return (
        <div className="flex flex-col h-screen bg-[#0d0d0d] text-white">
            <header className="fixed top-0 left-0 w-full border-b border-gray-800 bg-[#0d0d0d] z-10">
                <div className="container mx-auto flex justify-between items-center px-6 py-4">
                    <h1 className="text-lg font-bold text-green-500">Botspoof AI</h1>
                    <FaUserCircle size={30} className="cursor-pointer" />
                </div>
            </header>

            <main className="flex-1 overflow-y-auto pt-20 pb-24 px-4">
                <div className="max-w-4xl mx-auto flex flex-col space-y-3">
                    {messages.length === 0 ? (
                        <div className="text-center text-gray-400 text-lg mt-10">
                            Hi Anu, I'm <span className="text-green-500 font-semibold">Botspoof</span>. Ask me anything about DSA or MERN!
                        </div>
                    ) : (
                        messages.map((msg, idx) => (
                            <div key={idx} className={`px-4 py-2 rounded-xl max-w-[75%] ${msg.sender === "user" ? "bg-blue-600 self-end" : "bg-gray-800 self-start"}`}>
                                {msg.text}
                            </div>
                        ))
                    )}
                    {loading && (
                        <div className="bg-gray-800 text-gray-400 px-4 py-2 rounded-xl max-w-[60%] self-start italic">
                            Thinking...
                        </div>
                    )}
                </div>
            </main>

            <footer className="fixed bottom-0 left-0 w-full border-t border-gray-800 bg-[#0d0d0d] p-4">
                <div className="max-w-4xl mx-auto flex bg-gray-900 rounded-full px-4 py-2 shadow-lg border border-gray-700">
                    <input
                        type="text"
                        className="flex-1 bg-transparent outline-none text-white px-2"
                        placeholder="Type your question..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyPress}
                    />
                    <button onClick={handleSendMessage} className="bg-green-600 hover:bg-green-700 px-6 py-1 rounded-full text-white font-medium transition-all">
                        Send
                    </button>
                </div>
            </footer>
        </div>
    );
}

export default Bot;