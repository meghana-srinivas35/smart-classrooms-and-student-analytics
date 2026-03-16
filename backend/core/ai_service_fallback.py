from datetime import datetime
import random

class FallbackAI:
    """Fallback AI Service that works without external APIs"""
    
    def __init__(self):
        self.responses = [
            "Hello! I'm AURIX, your AI study assistant. How can I help you with your academics today?",
            "Hi there! I'm AURIX. I'm here to help you with your studies, assignments, and academic questions.",
            "Greetings! I'm AURIX, your educational AI companion. What would you like to learn about today?",
            "Hello! I'm AURIX. I can help you with study tips, assignment guidance, and academic support.",
            "Hi! I'm AURIX, your smart classroom AI assistant. How can I assist with your learning journey?"
        ]
        
        self.study_tips = [
            "Create a consistent study schedule and stick to it for better retention.",
            "Use active recall techniques - test yourself instead of just re-reading notes.",
            "Take regular breaks using the Pomodoro technique (25 min study, 5 min break).",
            "Form study groups to discuss concepts and learn from peers.",
            "Practice spaced repetition to improve long-term memory retention."
        ]
    
    def enhanced_chat_response(self, user_message, user_id=None, user_role="student", context=None):
        """Generate response based on user message - handles ANY topic"""
        try:
            user_message_lower = user_message.lower()
            
            # Greeting responses
            if any(word in user_message_lower for word in ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening']):
                greetings = [
                    f"Hello! I'm AURIX, your AI assistant. I can help with studies, answer questions, have conversations, or just chat. What's on your mind?",
                    f"Hi there! I'm AURIX. Whether you need academic help, want to discuss something, or just chat - I'm here for you. How can I help?",
                    f"Hey! I'm AURIX, your friendly AI companion. Ask me anything - studies, general knowledge, advice, or just casual conversation. What would you like to talk about?"
                ]
                response = random.choice(greetings)
            
            # How are you / Personal questions
            elif any(phrase in user_message_lower for phrase in ['how are you', 'how r u', 'whats up', "what's up", 'how do you do']):
                responses = [
                    "I'm doing great, thank you for asking! I'm here and ready to help you with anything. How are you doing today?",
                    "I'm excellent! Always happy to chat and help. How about you? What brings you here today?",
                    "I'm wonderful, thanks! I'm AURIX, and I'm here to assist you with whatever you need. How can I help you today?"
                ]
                response = random.choice(responses)
            
            # Who are you / About AURIX
            elif any(phrase in user_message_lower for phrase in ['who are you', 'what are you', 'tell me about yourself', 'your name']):
                response = "I'm AURIX, an AI assistant integrated into the Smart Classrooms Analytics platform. I can help with academic questions, provide information on various topics, offer advice, have conversations, and assist with your learning journey. I'm here to make your educational experience better and more engaging. What would you like to know or discuss?"
            
            # Thank you
            elif any(word in user_message_lower for word in ['thank', 'thanks', 'appreciate']):
                responses = [
                    "You're very welcome! Happy to help anytime. Is there anything else you'd like to know?",
                    "My pleasure! That's what I'm here for. Feel free to ask me anything else!",
                    "Glad I could help! Don't hesitate to reach out if you have more questions."
                ]
                response = random.choice(responses)
            
            # Jokes and fun
            elif any(word in user_message_lower for word in ['joke', 'funny', 'laugh', 'humor']):
                jokes = [
                    "Why do programmers prefer dark mode? Because light attracts bugs! 😄 Want to hear another one?",
                    "Why did the student eat his homework? Because the teacher said it was a piece of cake! 😂 Need help with actual homework?",
                    "What's a computer's favorite snack? Microchips! 🤓 Want to learn about actual computer chips?",
                    "Why was the math book sad? It had too many problems! 📚 Speaking of which, need help solving any?"
                ]
                response = random.choice(jokes)
            
            # Weather (general response)
            elif 'weather' in user_message_lower:
                response = "I don't have real-time weather data, but I'd recommend checking a weather app or website for accurate forecasts! Is there anything else I can help you with - maybe something related to your studies or general questions?"
            
            # Time and date
            elif any(word in user_message_lower for word in ['time', 'date', 'day', 'today']):
                now = datetime.now()
                response = f"Right now it's {now.strftime('%I:%M %p')} on {now.strftime('%A, %B %d, %Y')}. How can I help you today?"
            
            # Motivation and encouragement
            elif any(word in user_message_lower for word in ['motivate', 'inspire', 'encourage', 'confidence', 'believe']):
                motivations = [
                    "You've got this! Every expert was once a beginner. Keep pushing forward, and remember that progress, not perfection, is what matters. What are you working on?",
                    "Believe in yourself! Your potential is limitless. Every challenge is an opportunity to grow stronger and smarter. What goal are you pursuing?",
                    "Stay strong! Success is not final, failure is not fatal - it's the courage to continue that counts. You're capable of amazing things! What's your next step?",
                    "You're doing great! Remember, the only way to do great work is to love what you do. Keep learning, keep growing! What are you passionate about?"
                ]
                response = random.choice(motivations)
            
            # General knowledge questions - try to answer directly
            elif any(phrase in user_message_lower for phrase in ['tell me about', 'what is', 'who is', 'where is', 'when was', 'why is', 'how does']):
                # Try to provide a helpful answer based on the question
                response = f"I'd be happy to help answer your question! While I may not have every detail, I can provide information on many topics - especially academic subjects like Math, Science, Computer Science, and more. Could you be more specific about what you'd like to know? Or if this is about a particular subject, let me know which one!"
            
            # Life advice and personal topics
            elif any(word in user_message_lower for word in ['advice', 'should i', 'help me decide', 'what should', 'recommend']):
                response = "I'm here to help! While I can offer general guidance, remember that important decisions are best made by considering your personal situation, values, and goals. For academic advice, I'm very knowledgeable! For life decisions, I can share perspectives, but you know yourself best. What would you like advice on?"
            
            # Feelings and emotions
            elif any(word in user_message_lower for word in ['sad', 'happy', 'angry', 'frustrated', 'excited', 'nervous', 'worried', 'anxious', 'stressed']):
                if any(word in user_message_lower for word in ['sad', 'frustrated', 'worried', 'anxious', 'stressed']):
                    response = "I hear you, and it's okay to feel this way. Everyone faces challenges. If you're stressed about studies, I can help with that! If it's something else, remember that talking to friends, family, or a counselor can really help. Want to talk about what's on your mind?"
                else:
                    response = "That's wonderful! I'm glad you're feeling positive! Whether you're excited about learning something new or just having a great day, I'm here to chat or help with anything you need. What's making you feel this way?"
            
            # Hobbies and interests
            elif any(word in user_message_lower for word in ['hobby', 'interest', 'like to', 'enjoy', 'favorite', 'love']):
                response = "That's great! Having interests and hobbies is important for a balanced life. Whether it's sports, music, art, reading, gaming, or anything else - pursuing what you enjoy helps you grow! I'm particularly good at helping with academic interests and learning new subjects. What are you passionate about?"
            
            # Technology and gadgets
            elif any(word in user_message_lower for word in ['phone', 'laptop', 'computer', 'gadget', 'device', 'smartphone']):
                response = "Technology is fascinating! I can help explain how computers work, discuss programming, or talk about tech concepts. If you're asking about specific devices or recommendations, I'd suggest checking tech review sites for the latest info. Want to learn about computer science or technology concepts?"
            
            # Movies, music, entertainment
            elif any(word in user_message_lower for word in ['movie', 'music', 'song', 'game', 'video', 'entertainment', 'netflix', 'youtube']):
                response = "Entertainment is a great way to relax! While I don't have personal preferences or access to current entertainment databases, I can discuss the technology behind streaming, the psychology of entertainment, or help with media-related studies. What interests you about this topic?"
            
            # Food and cooking
            elif any(word in user_message_lower for word in ['food', 'cook', 'recipe', 'eat', 'hungry', 'restaurant']):
                response = "Food is essential and enjoyable! While I can't taste or cook, I can discuss nutrition science, food chemistry, or the cultural aspects of cuisine if you're studying those topics. For recipes and restaurant recommendations, food apps and websites are your best bet! Anything food-related you'd like to learn about?"
            
            # Sports and fitness
            elif any(word in user_message_lower for word in ['sport', 'exercise', 'fitness', 'workout', 'gym', 'athlete']):
                response = "Sports and fitness are great for health and well-being! I can explain the science behind exercise, discuss sports physics, or talk about health and nutrition. If you're looking for workout plans, consulting a fitness professional is best. Want to learn about the science of sports or fitness?"
            
            # Travel and places
            elif any(word in user_message_lower for word in ['travel', 'trip', 'vacation', 'country', 'city', 'place', 'visit']):
                response = "Travel is an amazing way to learn and experience new cultures! I can discuss geography, cultural studies, or the history of different places. For travel planning and recommendations, travel websites and guides are most helpful. Interested in learning about world geography or cultures?"
            
            # Mathematics questions
            elif any(word in user_message_lower for word in ['math', 'mathematics', 'equation', 'solve', 'calculate']):
                if 'quadratic' in user_message_lower:
                    response = "For quadratic equations (ax² + bx + c = 0): Use the quadratic formula x = (-b ± √(b²-4ac))/2a. First find the discriminant (b²-4ac). If positive: 2 real roots, if zero: 1 root, if negative: no real roots. What specific quadratic equation are you working on?"
                elif 'derivative' in user_message_lower:
                    response = "For derivatives: d/dx(xⁿ) = nxⁿ⁻¹, d/dx(sin x) = cos x, d/dx(cos x) = -sin x, d/dx(eˣ) = eˣ, d/dx(ln x) = 1/x. Use chain rule for composite functions. What function do you need to differentiate?"
                elif 'integral' in user_message_lower:
                    response = "For integration: ∫xⁿdx = xⁿ⁺¹/(n+1) + C, ∫sin x dx = -cos x + C, ∫cos x dx = sin x + C, ∫eˣdx = eˣ + C. Use substitution or integration by parts for complex functions. What integral are you solving?"
                elif 'limit' in user_message_lower:
                    response = "For limits: Direct substitution first. If 0/0 or ∞/∞, use L'Hôpital's rule. For limits at infinity, divide by highest power. Common: lim(sin x/x) as x→0 = 1. What limit problem are you working on?"
                else:
                    response = "I can help with math problems! Please share your specific question - whether it's algebra, calculus, geometry, trigonometry, or any other math topic. What's the exact problem you're stuck on?"
            
            # Physics questions
            elif any(word in user_message_lower for word in ['physics', 'force', 'motion', 'energy', 'wave']):
                if 'newton' in user_message_lower or 'force' in user_message_lower:
                    response = "Newton's Laws: 1st: Object at rest stays at rest unless acted upon by force. 2nd: F = ma (Force = mass × acceleration). 3rd: Every action has equal and opposite reaction. For problems, identify forces, draw free body diagrams, apply F = ma. What's your physics problem?"
                elif 'energy' in user_message_lower:
                    response = "Energy types: Kinetic (KE = ½mv²), Potential (PE = mgh), Conservation: Total energy remains constant. Work = Force × distance. Power = Work/time. What energy problem are you solving?"
                elif 'wave' in user_message_lower:
                    response = "Wave equation: v = fλ (velocity = frequency × wavelength). For sound: v ≈ 343 m/s in air. For light: v = c = 3×10⁸ m/s. Frequency and period: f = 1/T. What wave concept do you need help with?"
                else:
                    response = "I can explain physics concepts! Share your specific question about mechanics, thermodynamics, waves, electricity, magnetism, or any physics topic. What's puzzling you?"
            
            # Chemistry questions
            elif any(word in user_message_lower for word in ['chemistry', 'chemical', 'reaction', 'molecule', 'atom']):
                if 'balance' in user_message_lower or 'equation' in user_message_lower:
                    response = "To balance chemical equations: 1) Count atoms of each element on both sides, 2) Add coefficients to balance, 3) Start with most complex molecule, 4) Balance metals first, then non-metals, then hydrogen and oxygen. What equation do you need to balance?"
                elif 'mole' in user_message_lower:
                    response = "Mole calculations: 1 mole = 6.022×10²³ particles = atomic/molecular mass in grams. Use: moles = mass/molar mass, moles = volume/22.4L (at STP), moles = Molarity × Volume(L). What mole problem are you working on?"
                elif 'ph' in user_message_lower or 'acid' in user_message_lower:
                    response = "pH scale: pH = -log[H⁺], pH < 7 = acidic, pH = 7 = neutral, pH > 7 = basic. Strong acids: HCl, HNO₃, H₂SO₄. Strong bases: NaOH, KOH, Ca(OH)₂. What pH calculation do you need help with?"
                else:
                    response = "I can help with chemistry problems! Ask about chemical equations, stoichiometry, acids/bases, organic chemistry, or any chemistry concept. What's your specific question?"
            
            # Biology questions
            elif any(word in user_message_lower for word in ['biology', 'cell', 'dna', 'protein', 'evolution']):
                if 'cell' in user_message_lower:
                    response = "Cell structure: Nucleus (control center), Mitochondria (powerhouse), Ribosomes (protein synthesis), ER (transport), Golgi (packaging). Plant cells also have cell wall, chloroplasts, large vacuole. What cell concept do you need explained?"
                elif 'dna' in user_message_lower:
                    response = "DNA structure: Double helix, A-T and G-C base pairs. DNA → RNA (transcription) → Protein (translation). DNA replication is semiconservative. What DNA process are you studying?"
                elif 'photosynthesis' in user_message_lower:
                    response = "Photosynthesis: 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂. Light reactions (thylakoids) produce ATP/NADPH. Calvin cycle (stroma) fixes CO₂ into glucose. What aspect of photosynthesis confuses you?"
                else:
                    response = "I can explain biology concepts! Ask about cells, genetics, evolution, ecology, human body systems, or any biology topic. What's your specific question?"
            
            # Computer Science questions
            elif any(word in user_message_lower for word in ['programming', 'code', 'algorithm', 'computer', 'software', 'machine learning', 'ai', 'data science']):
                if 'supervised learning' in user_message_lower:
                    response = "Supervised Learning: Algorithm learns from labeled training data (input-output pairs). Types: Classification (predicting categories like spam/not spam) and Regression (predicting continuous values like house prices). Examples: Linear Regression, Decision Trees, SVM, Neural Networks. The model learns patterns to make predictions on new, unseen data. What ML concept would you like to explore next?"
                elif 'unsupervised learning' in user_message_lower:
                    response = "Unsupervised Learning: Algorithm finds patterns in data without labeled examples. Types: Clustering (grouping similar data like customer segments), Association (finding relationships like 'people who buy X also buy Y'), Dimensionality Reduction (simplifying data while keeping important info). Examples: K-means, Hierarchical clustering, PCA. What unsupervised technique interests you?"
                elif 'neural network' in user_message_lower or 'deep learning' in user_message_lower:
                    response = "Neural Networks: Inspired by brain neurons. Structure: Input layer → Hidden layers → Output layer. Each connection has weights, nodes have activation functions. Deep Learning uses multiple hidden layers. Applications: Image recognition, NLP, speech recognition. Backpropagation trains the network by adjusting weights. What neural network aspect do you want to understand?"
                elif 'machine learning' in user_message_lower or 'ml' in user_message_lower:
                    response = "Machine Learning: Computer systems that learn and improve from data without explicit programming. Types: Supervised (labeled data), Unsupervised (unlabeled data), Reinforcement (reward-based). Process: Data Collection → Preprocessing → Model Selection → Training → Evaluation → Deployment. What ML topic would you like to dive into?"
                elif 'data science' in user_message_lower:
                    response = "Data Science: Extracting insights from data using statistics, programming, and domain knowledge. Process: Data Collection → Cleaning → Exploration → Analysis → Visualization → Interpretation. Tools: Python/R, SQL, Pandas, NumPy, Matplotlib. Skills needed: Statistics, Programming, Business understanding. What data science concept interests you?"
                elif 'algorithm' in user_message_lower:
                    response = "Common algorithms: Sorting (bubble, merge, quick), Searching (linear, binary), Graph (BFS, DFS, Dijkstra). Time complexity: O(1) constant, O(n) linear, O(n²) quadratic, O(log n) logarithmic. Space complexity also matters. What algorithm do you need help with?"
                elif 'python' in user_message_lower:
                    response = "Python basics: Variables (x = 5), Lists [1,2,3], Loops (for, while), Functions (def name():), Classes (class Name:). Libraries: NumPy (arrays), Pandas (data), Matplotlib (plots), Scikit-learn (ML). What Python concept are you learning?"
                elif 'java' in user_message_lower:
                    response = "Java basics: public static void main(String[] args), Data types (int, String, boolean), Classes and objects, Inheritance, Polymorphism. OOP principles: Encapsulation, Inheritance, Polymorphism, Abstraction. What Java topic do you need help with?"
                elif 'flask' in user_message_lower:
                    response = "Flask: Lightweight Python web framework for building web applications and APIs. Key concepts: Routes (@app.route('/path')), Templates (Jinja2), Request handling (GET, POST), Sessions, Blueprints for organization. Basic app: from flask import Flask; app = Flask(__name__); @app.route('/') def home(): return 'Hello World!'. Great for APIs and small-medium web apps. What Flask concept do you need help with?"
                elif 'django' in user_message_lower:
                    response = "Django: Full-featured Python web framework following 'batteries included' philosophy. Features: ORM (database abstraction), Admin interface, Authentication, URL routing, Templates. Architecture: Models (data), Views (logic), Templates (presentation). More heavyweight than Flask but includes everything. What Django aspect interests you?"
                elif 'web development' in user_message_lower or 'html' in user_message_lower or 'css' in user_message_lower or 'javascript' in user_message_lower:
                    response = "Web Development: HTML (structure), CSS (styling), JavaScript (interactivity). Frontend frameworks: React, Vue, Angular. Backend: Python (Flask/Django), Node.js, PHP. Databases: SQL (MySQL, PostgreSQL), NoSQL (MongoDB). What web development topic do you want to learn?"
                elif 'api' in user_message_lower or 'rest' in user_message_lower:
                    response = "REST API: Representational State Transfer for web services. HTTP methods: GET (retrieve), POST (create), PUT (update), DELETE (remove). Status codes: 200 (OK), 404 (Not Found), 500 (Server Error). JSON format for data exchange. Flask example: @app.route('/api/users', methods=['GET']). What API concept do you need explained?"
                else:
                    response = "I can help with programming and computer science! Ask about algorithms, data structures, machine learning, AI, data science, specific languages (Python, Java, C++), databases, or coding problems. What's your programming question?"
            
            # English/Literature questions
            elif any(word in user_message_lower for word in ['english', 'literature', 'essay', 'grammar', 'writing']):
                if 'essay' in user_message_lower:
                    response = "Essay structure: Introduction (hook, background, thesis), Body paragraphs (topic sentence, evidence, analysis), Conclusion (restate thesis, summarize, final thought). Use transitions between paragraphs. What type of essay are you writing?"
                elif 'grammar' in user_message_lower:
                    response = "Common grammar rules: Subject-verb agreement, proper tense usage, comma rules, apostrophes for possession/contractions, their/there/they're, your/you're, its/it's. What specific grammar rule do you need clarified?"
                else:
                    response = "I can help with English concepts! Ask about grammar, essay writing, literature analysis, poetry, or any language arts topic. What's your specific question?"
            
            # Statistics and Data Analysis
            elif any(word in user_message_lower for word in ['statistics', 'probability', 'data analysis', 'regression', 'correlation']):
                if 'regression' in user_message_lower:
                    response = "Linear Regression: Models relationship between variables using y = mx + b. Multiple regression uses multiple predictors. R-squared measures how well model fits data (0-1, higher is better). Assumptions: linearity, independence, normality, equal variance. What regression concept do you need help with?"
                elif 'probability' in user_message_lower:
                    response = "Probability basics: P(A) = favorable outcomes / total outcomes. Rules: P(A or B) = P(A) + P(B) - P(A and B), P(A and B) = P(A) × P(B|A). Normal distribution: 68-95-99.7 rule. What probability concept are you studying?"
                elif 'correlation' in user_message_lower:
                    response = "Correlation: Measures linear relationship between variables (-1 to +1). Positive: both increase together. Negative: one increases, other decreases. Zero: no linear relationship. Remember: correlation ≠ causation! What correlation question do you have?"
                else:
                    response = "I can explain statistics concepts! Ask about probability, regression, correlation, hypothesis testing, distributions, or data analysis methods. What statistical concept interests you?"
            
            # Economics and Business
            elif any(word in user_message_lower for word in ['economics', 'business', 'finance', 'accounting', 'marketing']):
                if 'supply and demand' in user_message_lower:
                    response = "Supply and Demand: Supply curve slopes upward (higher price → more supply), Demand curve slopes downward (higher price → less demand). Equilibrium where curves intersect. Shifts: demand (income, preferences), supply (costs, technology). What economics concept do you need explained?"
                elif 'accounting' in user_message_lower:
                    response = "Accounting equation: Assets = Liabilities + Equity. Income Statement shows revenues and expenses over time. Balance Sheet shows financial position at a point in time. Cash Flow Statement tracks cash in/out. What accounting topic interests you?"
                else:
                    response = "I can help with business and economics concepts! Ask about supply/demand, accounting principles, marketing strategies, or financial concepts. What business topic do you need help with?"
            
            # Psychology and Social Sciences
            elif any(word in user_message_lower for word in ['psychology', 'sociology', 'behavior', 'cognitive']):
                if 'cognitive' in user_message_lower:
                    response = "Cognitive Psychology studies mental processes: perception, memory, thinking, problem-solving. Key concepts: Working memory (limited capacity), Long-term memory (unlimited), Attention (selective focus), Schema (mental frameworks). What cognitive concept interests you?"
                elif 'behavior' in user_message_lower:
                    response = "Behavioral Psychology: Classical conditioning (Pavlov's dogs), Operant conditioning (rewards/punishments), Social learning (observing others). Applications in education, therapy, marketing. What behavioral concept do you want to explore?"
                else:
                    response = "I can explain psychology and social science concepts! Ask about cognitive processes, behavioral theories, social psychology, or research methods. What interests you?"
            
            # Environmental Science
            elif any(word in user_message_lower for word in ['environment', 'ecology', 'climate', 'sustainability']):
                if 'climate change' in user_message_lower:
                    response = "Climate Change: Long-term shifts in global temperatures and weather patterns. Main cause: greenhouse gases (CO₂, CH₄, N₂O) from human activities. Effects: rising temperatures, sea level rise, extreme weather. Solutions: renewable energy, efficiency, carbon capture. What climate aspect interests you?"
                elif 'ecosystem' in user_message_lower:
                    response = "Ecosystem: Community of living organisms interacting with their environment. Energy flows: Producers (plants) → Primary consumers (herbivores) → Secondary consumers (carnivores). Nutrient cycles: carbon, nitrogen, phosphorus. What ecosystem concept do you need explained?"
                else:
                    response = "I can explain environmental science! Ask about climate change, ecosystems, pollution, sustainability, or conservation. What environmental topic interests you?"
            
            # History and Social Studies
            elif any(word in user_message_lower for word in ['history', 'historical', 'civilization', 'war', 'revolution']):
                response = "I can help with historical concepts, events, and analysis! Please ask about specific time periods, civilizations, wars, revolutions, or historical figures. What historical topic are you studying?"
            
            # General academic questions - catch all questions with better responses
            elif '?' in user_message or any(word in user_message_lower for word in ['what', 'how', 'why', 'when', 'where', 'explain', 'help', 'define', 'describe', 'tell me', 'can you']):
                # Provide intelligent response based on question type
                if any(word in user_message_lower for word in ['framework', 'library', 'tool', 'software', 'package', 'module']):
                    response = f"You're asking about a software framework or tool. I can help with many popular frameworks! For programming: Flask/Django (Python web), React/Vue (JavaScript frontend), TensorFlow/PyTorch (Machine Learning), Pandas/NumPy (Data Science). Which specific framework or tool are you interested in? Or tell me what you're trying to build, and I can suggest the right tools!"
                elif any(word in user_message_lower for word in ['concept', 'theory', 'principle', 'idea', 'definition']):
                    response = f"I can explain concepts and theories across many subjects! I'm particularly strong in: Mathematics (calculus, algebra, statistics), Physics (mechanics, thermodynamics), Chemistry (reactions, stoichiometry), Biology (cells, genetics), Computer Science (algorithms, ML, AI), and more. Which subject area is your question about? Or just ask your question directly, and I'll do my best to explain!"
                elif any(word in user_message_lower for word in ['work', 'works', 'function', 'process', 'operate']):
                    response = f"I can explain how things work! Whether it's how algorithms work, how chemical reactions occur, how biological processes function, how machines operate, or how systems are designed - I'm here to help. What specifically would you like to understand? Feel free to ask directly!"
                elif any(word in user_message_lower for word in ['solve', 'solution', 'answer', 'calculate']):
                    response = f"I can help you solve problems! I'm great at: Math problems (equations, calculus, algebra), Physics problems (force, energy, motion), Chemistry problems (balancing equations, stoichiometry), Programming problems (algorithms, debugging), and more. Please share the specific problem you're working on, and I'll guide you through the solution!"
                elif any(word in user_message_lower for word in ['learn', 'study', 'understand', 'know']):
                    response = f"I'm here to help you learn! I can teach you about: Programming (Python, Java, Web Dev), Math (all levels), Science (Physics, Chemistry, Biology), Computer Science (AI, ML, Data Science), and many other subjects. What would you like to learn about? Ask me anything, and I'll explain it clearly!"
                else:
                    # Always provide a helpful, encouraging response
                    response = f"Great question! I'm AURIX, and I'm here to help you with anything. I'm especially good at: Math, Physics, Chemistry, Biology, Computer Science (Programming, AI, ML, Web Dev), Statistics, and more. I can explain concepts, solve problems, provide study tips, or just have a conversation. What would you like to know more about? Feel free to ask your question directly!"
            
            # Catch-all for ANY input - ALWAYS provide a helpful response
            else:
                # Analyze the message and provide intelligent response
                if len(user_message.strip()) > 0:
                    # Check if it contains any academic keywords
                    academic_keywords = ['study', 'learn', 'class', 'homework', 'assignment', 'test', 'exam', 'grade', 'subject', 'course', 'lecture', 'notes', 'book', 'chapter', 'problem', 'question', 'answer', 'solution']
                    if any(keyword in user_message_lower for keyword in academic_keywords):
                        response = f"I can help with that! You mentioned something about academics. I'm AURIX, your AI study assistant. I can help with: Math, Science, Programming, and many other subjects. I can explain concepts, solve problems, provide study strategies, or answer questions. What specifically would you like help with?"
                    else:
                        # General conversational response
                        response = f"Thanks for reaching out! I'm AURIX, your AI assistant. I can help with many things: academic questions (Math, Science, Programming, etc.), general knowledge, study advice, or just friendly conversation. Based on what you said, how can I assist you today? Feel free to ask me anything!"
                else:
                    # Empty message
                    response = "Hello! I'm AURIX, your AI assistant. How can I help you today?"
            
            return {
                "success": True,
                "response": response,
                "timestamp": datetime.now().isoformat()
            }
            
        except Exception as e:
            return {
                "success": False,
                "error": str(e),
                "response": "Hello! I'm AURIX. I'm having a small technical issue, but I'm still here to answer your academic questions!"
            }
    
    def chat_response(self, user_message, user_role="student", context=None):
        """Legacy method"""
        return self.enhanced_chat_response(user_message, None, user_role, context)

# Create instance
AIService = FallbackAI