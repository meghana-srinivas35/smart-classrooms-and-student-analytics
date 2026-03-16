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
    
    def get_platform_context(self, user_id=None, user_role="student"):
        """Get comprehensive platform data for AI context"""
        try:
            # Get data from localStorage simulation (in real app, this would be from database)
            platform_data = {
                "students": self._get_students_data(),
                "sections": self._get_sections_data(),
                "assignments": self._get_assignments_data(),
                "resources": self._get_resources_data(),
                "attendance": self._get_attendance_data(),
                "analytics": self._get_analytics_data(),
                "users": self._get_users_data()
            }
            
            # Filter data based on user role and permissions
            if user_role == "student" and user_id:
                platform_data = self._filter_student_data(platform_data, user_id)
            elif user_role == "teacher" and user_id:
                platform_data = self._filter_teacher_data(platform_data, user_id)
            
            return platform_data
        except Exception as e:
            print(f"Error getting platform context: {e}")
            return {}
    
    def _get_students_data(self):
        """Simulate getting students data"""
        return {
            "total_students": 150,
            "active_students": 142,
            "performance_distribution": {
                "excellent": 25,
                "good": 68,
                "average": 35,
                "needs_improvement": 14,
                "at_risk": 8
            },
            "recent_trends": "Overall performance improving by 12% this semester"
        }
    
    def _get_sections_data(self):
        """Simulate getting sections data"""
        return {
            "total_sections": 8,
            "subjects": ["Mathematics", "Physics", "Chemistry", "Computer Science", "English", "History"],
            "average_class_size": 25,
            "most_popular_subject": "Computer Science",
            "challenging_subjects": ["Physics", "Mathematics"]
        }
    
    def _get_assignments_data(self):
        """Simulate getting assignments data"""
        return {
            "total_assignments": 45,
            "pending_submissions": 12,
            "average_score": 78.5,
            "subjects_with_most_assignments": ["Mathematics", "Computer Science"],
            "upcoming_deadlines": 8,
            "late_submissions_trend": "Decreased by 15% this month"
        }
    
    def _get_resources_data(self):
        """Simulate getting resources data"""
        return {
            "total_resources": 120,
            "most_accessed": "Computer Science notes",
            "resource_types": {
                "documents": 65,
                "videos": 35,
                "links": 20
            },
            "recent_uploads": 8,
            "popular_subjects": ["Computer Science", "Mathematics", "Physics"]
        }
    
    def _get_attendance_data(self):
        """Simulate getting attendance data"""
        return {
            "overall_attendance_rate": 87.5,
            "trend": "Improving",
            "best_performing_section": "CS-A",
            "attendance_patterns": {
                "monday": 92,
                "tuesday": 89,
                "wednesday": 85,
                "thursday": 88,
                "friday": 82
            },
            "students_at_risk": 12
        }
    
    def _get_analytics_data(self):
        """Simulate getting analytics data"""
        return {
            "performance_trends": "Upward trend in last 3 months",
            "subject_difficulty_ranking": ["Physics", "Mathematics", "Chemistry", "Computer Science"],
            "engagement_metrics": {
                "resource_usage": "High",
                "assignment_completion": "Good",
                "attendance_consistency": "Moderate"
            },
            "predictions": {
                "semester_performance": "Expected 8% improvement",
                "at_risk_students": 8,
                "intervention_needed": 5
            }
        }
    
    def _get_users_data(self):
        """Simulate getting users data"""
        return {
            "total_users": 165,
            "students": 150,
            "teachers": 12,
            "admins": 3,
            "active_sessions": 45,
            "platform_usage": "High engagement across all user types"
        }
    
    def _filter_student_data(self, data, student_id):
        """Filter data for student view"""
        # Remove sensitive information, keep relevant student data
        return {
            "personal_performance": "Your performance is above average",
            "attendance_rate": "89%",
            "assignments_pending": 2,
            "recommended_resources": data["resources"]["popular_subjects"],
            "class_average": data["assignments"]["average_score"],
            "subjects": data["sections"]["subjects"]
        }
    
    def _filter_teacher_data(self, data, teacher_id):
        """Filter data for teacher view"""
        # Provide comprehensive data for teachers
        return data
    
    def enhanced_chat_response(self, user_message, user_id=None, user_role="student", context=None):
        """Generate AI response with full platform context"""
        try:
            # Get comprehensive platform data
            platform_data = self.get_platform_context(user_id, user_role)
            
            # Build enhanced prompt with platform context
            role_context = {
                "student": "You are helping a student. Use their personal data and class context to provide personalized guidance.",
                "teacher": "You are assisting a teacher. Provide insights about their classes, student performance, and teaching recommendations.",
                "admin": "You are supporting an administrator. Provide system-wide analytics, trends, and management insights."
            }
            
            prompt = f"""
            {self.system_context}
            
            CURRENT PLATFORM DATA:
            {json.dumps(platform_data, indent=2)}
            
            USER ROLE: {user_role.upper()}
            {role_context.get(user_role, role_context["student"])}
            
            ADDITIONAL CONTEXT: {context if context else "General inquiry"}
            
            USER MESSAGE: {user_message}
            
            INSTRUCTIONS:
            - Analyze the platform data to provide personalized, data-driven responses
            - Reference specific metrics, trends, and insights from the data
            - Provide actionable recommendations based on the user's role and the data
            - Be conversational but professional
            - Limit response to 300 words for readability
            
            AURIX RESPONSE:
            """
            
            print(f"Enhanced AI prompt length: {len(prompt)} characters")
            response = self.model.generate_content(prompt)
            
            if not response.text or response.text.strip() == "":
                return {
                    "success": False,
                    "error": "Empty response from AI",
                    "response": "I apologize, but I'm having trouble accessing the platform data right now. Please try again."
                }
            
            return {
                "success": True,
                "response": response.text.strip(),
                "timestamp": datetime.now().isoformat(),
                "data_sources": list(platform_data.keys()) if platform_data else []
            }
            
        except Exception as e:
            print(f"Enhanced AI Service Error: {str(e)}")
            return {
                "success": False,
                "error": str(e),
                "response": "I'm experiencing technical difficulties accessing the platform data. Please try again later."
            }
    
    def analyze_student_performance(self, student_id, detailed=False):
        """Comprehensive student performance analysis"""
        try:
            platform_data = self.get_platform_context(student_id, "student")
            
            prompt = f"""
            As AURIX, analyze this student's comprehensive performance data:
            
            STUDENT DATA:
            {json.dumps(platform_data, indent=2)}
            
            PLATFORM CONTEXT:
            - Overall class performance trends
            - Subject difficulty rankings
            - Attendance patterns
            - Assignment completion rates
            
            Provide a detailed analysis in JSON format:
            {{
                "overall_grade": "A/B/C/D/F",
                "performance_trend": "improving/stable/declining",
                "strengths": ["area1", "area2"],
                "areas_for_improvement": ["area1", "area2"],
                "risk_level": "low/medium/high",
                "personalized_recommendations": ["rec1", "rec2", "rec3"],
                "predicted_outcomes": "semester prediction",
                "intervention_needed": true/false,
                "study_plan": "customized study approach",
                "resource_recommendations": ["resource1", "resource2"]
            }}
            """
            
            response = self.model.generate_content(prompt)
            try:
                analysis = json.loads(response.text)
                return {"success": True, "analysis": analysis}
            except:
                return {
                    "success": True,
                    "analysis": {
                        "overall_assessment": response.text,
                        "data_driven": True,
                        "platform_integrated": True
                    }
                }
                
        except Exception as e:
            return {
                "success": False,
                "error": str(e),
                "analysis": {"error": "Unable to analyze performance"}
            }
    
    def generate_class_insights(self, teacher_id, section_id=None):
        """Generate insights for teachers about their classes"""
        try:
            platform_data = self.get_platform_context(teacher_id, "teacher")
            
            prompt = f"""
            As AURIX, provide comprehensive class insights for this teacher:
            
            PLATFORM DATA:
            {json.dumps(platform_data, indent=2)}
            
            Generate insights in JSON format:
            {{
                "class_overview": "overall class status",
                "performance_highlights": ["highlight1", "highlight2"],
                "areas_of_concern": ["concern1", "concern2"],
                "student_engagement": "high/medium/low",
                "attendance_insights": "attendance analysis",
                "assignment_patterns": "assignment completion patterns",
                "recommendations": ["teaching_rec1", "teaching_rec2"],
                "students_needing_attention": ["student1", "student2"],
                "resource_suggestions": ["resource1", "resource2"],
                "next_actions": ["action1", "action2"]
            }}
            """
            
            response = self.model.generate_content(prompt)
            try:
                insights = json.loads(response.text)
                return {"success": True, "insights": insights}
            except:
                return {
                    "success": True,
                    "insights": {"overview": response.text}
                }
                
        except Exception as e:
            return {
                "success": False,
                "error": str(e),
                "insights": {}
            }
    
    def generate_admin_dashboard(self):
        """Generate comprehensive admin dashboard insights"""
        try:
            platform_data = self.get_platform_context(None, "admin")
            
            prompt = f"""
            As AURIX, provide comprehensive administrative insights:
            
            FULL PLATFORM DATA:
            {json.dumps(platform_data, indent=2)}
            
            Generate admin dashboard insights in JSON format:
            {{
                "system_health": "excellent/good/needs_attention/critical",
                "key_metrics": {{
                    "total_engagement": "percentage",
                    "performance_trend": "direction",
                    "attendance_rate": "percentage",
                    "resource_utilization": "percentage"
                }},
                "alerts": ["alert1", "alert2"],
                "achievements": ["achievement1", "achievement2"],
                "recommendations": ["admin_rec1", "admin_rec2"],
                "predictions": {{
                    "next_month_trends": "prediction",
                    "risk_factors": ["risk1", "risk2"],
                    "opportunities": ["opp1", "opp2"]
                }},
                "action_items": ["action1", "action2"]
            }}
            """
            
            response = self.model.generate_content(prompt)
            try:
                dashboard = json.loads(response.text)
                return {"success": True, "dashboard": dashboard}
            except:
                return {
                    "success": True,
                    "dashboard": {"overview": response.text}
                }
                
        except Exception as e:
            return {
                "success": False,
                "error": str(e),
                "dashboard": {}
            }
    
    def smart_resource_recommendations(self, user_id, user_role, subject=None, difficulty=None):
        """AI-powered resource recommendations based on platform data"""
        try:
            platform_data = self.get_platform_context(user_id, user_role)
            
            prompt = f"""
            As AURIX, recommend resources based on platform data and user needs:
            
            USER PROFILE:
            - Role: {user_role}
            - Subject Interest: {subject or "General"}
            - Difficulty Level: {difficulty or "Adaptive"}
            
            PLATFORM DATA:
            {json.dumps(platform_data, indent=2)}
            
            Generate personalized resource recommendations in JSON format:
            {{
                "recommended_resources": [
                    {{
                        "title": "Resource Title",
                        "type": "document/video/link",
                        "subject": "subject",
                        "difficulty": "easy/medium/hard",
                        "reason": "why this resource is recommended",
                        "priority": "high/medium/low"
                    }}
                ],
                "learning_path": ["step1", "step2", "step3"],
                "study_schedule": "recommended schedule",
                "success_metrics": "how to measure progress"
            }}
            """
            
            response = self.model.generate_content(prompt)
            try:
                recommendations = json.loads(response.text)
                return {"success": True, "recommendations": recommendations}
            except:
                return {
                    "success": True,
                    "recommendations": {"overview": response.text}
                }
                
        except Exception as e:
            return {
                "success": False,
                "error": str(e),
                "recommendations": {}
            }
    
    # Legacy method for backward compatibility
    def chat_response(self, user_message, user_role="student", context=None):
        """Legacy chat response method"""
        return self.enhanced_chat_response(user_message, None, user_role, context)

# Create global instance
AIService = SmartClassroomAI
    
    def get_study_suggestions(self, subject, performance_data=None, learning_style=None):
        """Generate personalized study suggestions with platform integration"""
        try:
            platform_data = self.get_platform_context()
            
            prompt = f"""
            As AURIX, provide study suggestions using comprehensive platform data:
            
            SUBJECT: {subject}
            PERFORMANCE DATA: {performance_data if performance_data else "Not provided"}
            LEARNING STYLE: {learning_style if learning_style else "General"}
            
            PLATFORM CONTEXT:
            {json.dumps(platform_data, indent=2)}
            
            Provide 5 data-driven, personalized study suggestions in JSON format:
            {{
                "suggestions": [
                    {{"title": "Suggestion Title", "description": "Detailed description with platform insights", "priority": "high/medium/low", "data_source": "what platform data supports this"}},
                    ...
                ]
            }}
            """
            
            response = self.model.generate_content(prompt)
            try:
                suggestions = json.loads(response.text)
                return {"success": True, "data": suggestions}
            except:
                return {
                    "success": True,
                    "data": {
                        "suggestions": [
                            {
                                "title": "AI Study Recommendation",
                                "description": response.text,
                                "priority": "medium",
                                "data_source": "Platform analytics"
                            }
                        ]
                    }
                }
                
        except Exception as e:
            return {
                "success": False,
                "error": str(e),
                "data": {
                    "suggestions": [
                        {
                            "title": "General Study Tip",
                            "description": "Create a study schedule and stick to it. Break down complex topics into smaller, manageable chunks.",
                            "priority": "high",
                            "data_source": "Best practices"
                        }
                    ]
                }
            }
    
    def analyze_performance(self, student_data):
        """Analyze student performance and provide insights"""
        try:
            prompt = f"""
            Analyze this student performance data and provide insights:
            
            Data: {json.dumps(student_data, indent=2)}
            
            Provide analysis in JSON format:
            {{
                "overall_assessment": "Brief overall assessment",
                "strengths": ["strength1", "strength2"],
                "areas_for_improvement": ["area1", "area2"],
                "recommendations": ["recommendation1", "recommendation2"],
                "risk_level": "low/medium/high"
            }}
            """
            
            response = self.model.generate_content(prompt)
            try:
                analysis = json.loads(response.text)
                return {"success": True, "analysis": analysis}
            except:
                return {
                    "success": True,
                    "analysis": {
                        "overall_assessment": response.text[:200],
                        "strengths": ["Consistent effort"],
                        "areas_for_improvement": ["Time management"],
                        "recommendations": ["Regular study schedule"],
                        "risk_level": "medium"
                    }
                }
                
        except Exception as e:
            return {
                "success": False,
                "error": str(e),
                "analysis": {
                    "overall_assessment": "Unable to analyze at this time",
                    "strengths": [],
                    "areas_for_improvement": [],
                    "recommendations": [],
                    "risk_level": "unknown"
                }
            }
    
    def generate_assignment_help(self, assignment_topic, subject, difficulty_level="medium"):
        """Generate assignment help and guidance"""
        try:
            prompt = f"""
            Help a student with their assignment:
            
            Topic: {assignment_topic}
            Subject: {subject}
            Difficulty: {difficulty_level}
            
            Provide structured help in JSON format:
            {{
                "approach": "Step-by-step approach to tackle this assignment",
                "key_points": ["point1", "point2", "point3"],
                "resources": ["resource1", "resource2"],
                "tips": ["tip1", "tip2"],
                "estimated_time": "time estimate"
            }}
            """
            
            response = self.model.generate_content(prompt)
            try:
                help_data = json.loads(response.text)
                return {"success": True, "help": help_data}
            except:
                return {
                    "success": True,
                    "help": {
                        "approach": response.text,
                        "key_points": ["Break down the problem", "Research thoroughly", "Plan your work"],
                        "resources": ["Textbooks", "Online resources", "Teacher guidance"],
                        "tips": ["Start early", "Take breaks", "Review your work"],
                        "estimated_time": "2-3 hours"
                    }
                }
                
        except Exception as e:
            return {
                "success": False,
                "error": str(e),
                "help": {
                    "approach": "Unable to provide specific guidance at this time",
                    "key_points": [],
                    "resources": [],
                    "tips": [],
                    "estimated_time": "Unknown"
                }
            }
    
    def get_course_recommendations(self, student_interests, current_performance, career_goals=None):
        """Recommend courses based on student profile"""
        try:
            prompt = f"""
            Recommend courses for a student based on:
            
            Interests: {student_interests}
            Current Performance: {current_performance}
            Career Goals: {career_goals if career_goals else "Not specified"}
            
            Provide recommendations in JSON format:
            {{
                "recommended_courses": [
                    {{"name": "Course Name", "reason": "Why this course", "difficulty": "easy/medium/hard"}},
                    ...
                ],
                "career_alignment": "How these align with career goals"
            }}
            """
            
            response = self.model.generate_content(prompt)
            try:
                recommendations = json.loads(response.text)
                return {"success": True, "recommendations": recommendations}
            except:
                return {
                    "success": True,
                    "recommendations": {
                        "recommended_courses": [
                            {
                                "name": "Based on your profile",
                                "reason": response.text,
                                "difficulty": "medium"
                            }
                        ],
                        "career_alignment": "These courses will help develop relevant skills"
                    }
                }
                
        except Exception as e:
            return {
                "success": False,
                "error": str(e),
                "recommendations": {
                    "recommended_courses": [],
                    "career_alignment": "Unable to provide recommendations at this time"
                }
            }