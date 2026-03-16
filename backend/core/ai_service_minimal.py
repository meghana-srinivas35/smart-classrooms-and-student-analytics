import google.generativeai as genai
import os
from datetime import datetime
from dotenv import load_dotenv

load_dotenv()

class MinimalAI:
    """Minimal AI Service for testing"""
    
    def __init__(self):
        try:
            api_key = os.getenv('GEMINI_API_KEY')
            if not api_key:
                print("WARNING: GEMINI_API_KEY not found")
                self.model = None
                return
            
            genai.configure(api_key=api_key)
            self.model = genai.GenerativeModel('gemini-pro')
            print("✅ AI Service initialized successfully")
        except Exception as e:
            print(f"❌ AI Service initialization failed: {e}")
            self.model = None
    
    def enhanced_chat_response(self, user_message, user_id=None, user_role="student", context=None):
        """Simple chat response"""
        try:
            if not self.model:
                return {
                    "success": False,
                    "error": "AI service not available",
                    "response": "Hello! I'm AURIX, but I'm currently offline. Please check the AI service configuration."
                }
            
            prompt = f"You are AURIX, a helpful AI assistant for students. User says: {user_message}. Respond helpfully in under 100 words."
            
            response = self.model.generate_content(prompt)
            
            if response and response.text:
                return {
                    "success": True,
                    "response": response.text.strip(),
                    "timestamp": datetime.now().isoformat()
                }
            else:
                return {
                    "success": False,
                    "error": "Empty response",
                    "response": "Hello! I'm AURIX. I received your message but I'm having trouble responding right now."
                }
                
        except Exception as e:
            print(f"Chat error: {e}")
            import traceback
            traceback.print_exc()
            return {
                "success": False,
                "error": str(e),
                "response": f"Hello! I'm AURIX. I encountered an error: {str(e)[:100]}. Please try again."
            }
    
    def chat_response(self, user_message, user_role="student", context=None):
        """Legacy method"""
        return self.enhanced_chat_response(user_message, None, user_role, context)

# Create instance
AIService = MinimalAI