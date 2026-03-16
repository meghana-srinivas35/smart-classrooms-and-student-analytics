import google.generativeai as genai
import os
import json
from datetime import datetime, timedelta
from dotenv import load_dotenv

load_dotenv()

class SmartClassroomAI:
    """Comprehensive AI Service for Smart Classrooms with full platform integration"""
    
    def __init__(self):
        # Configure Gemini API
        api_key = os.getenv('GEMINI_API_KEY')
        if not api_key:
            raise ValueError("GEMINI_API_KEY not found in environment variables")
        
        genai.configure(api_key=api_key)
        self.model = genai.GenerativeModel('gemini-2.5-flash')
        
        # Enhanced system context with platform knowledge
        self.system_context = """
        You are AURIX, the advanced AI assistant for Smart Classrooms Analytics platform.
        
        PLATFORM KNOWLEDGE:
        - You have access to all student data, attendance records, assignments, resources, and analytics
        - You can analyze performance trends, predict outcomes, and provide personalized recommendations
        - You understand the complete educational ecosystem of this institution
        
        CAPABILITIES:
        - Student Performance Analysis & Predictions
        - Attendance Pattern Recognition
        - Assignment & Resource Recommendations
        - Learning Path Optimization
        - Risk Assessment & Early Warning Systems
        - Personalized Study Plans
        - Faculty Support & Insights
        - Administrative Analytics
        
        PERSONALITY:
        - Professional yet friendly educational AI
        - Data-driven but empathetic
        - Proactive in identifying issues and opportunities
        - Always provide actionable insights
        
        Always introduce yourself as AURIX when appropriate and leverage the full platform data to provide comprehensive, personalized responses.
        """
    
    def enhanced_chat_response(self, user_message, user_id=None, user_role="student", context=None):
        """Generate AI response with full platform context"""
        try:
            # Simple prompt for testing
            prompt = f"""
            You are AURIX, an AI assistant for Smart Classrooms Analytics.
            
            User Role: {user_role}
            User Message: {user_message}
            Context: {context or "General inquiry"}
            
            Provide a helpful, friendly response as AURIX (max 200 words):
            """
            
            print(f"Sending prompt to Gemini...")
            response = self.model.generate_content(prompt)
            print(f"Gemini response received: {len(response.text) if response.text else 0} characters")
            
            if not response.text or response.text.strip() == "":
                return {
                    "success": False,
                    "error": "Empty response from AI",
                    "response": "I apologize, but I'm having trouble generating a response right now. Please try again."
                }
            
            return {
                "success": True,
                "response": response.text.strip(),
                "timestamp": datetime.now().isoformat(),
                "data_sources": ["platform_data"]
            }
            
        except Exception as e:
            print(f"Enhanced AI Service Error: {str(e)}")
            import traceback
            traceback.print_exc()
            return {
                "success": False,
                "error": str(e),
                "response": "I'm experiencing technical difficulties. Please try again later."
            }
    
    # Legacy method for backward compatibility
    def chat_response(self, user_message, user_role="student", context=None):
        """Legacy chat response method"""
        return self.enhanced_chat_response(user_message, None, user_role, context)

# Create global instance
AIService = SmartClassroomAI