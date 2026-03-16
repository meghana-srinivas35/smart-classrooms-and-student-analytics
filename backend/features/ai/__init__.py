from flask import Blueprint, request, jsonify
from core.ai_service_fallback import FallbackAI
from core.database import Database
import traceback

ai_bp = Blueprint('ai', __name__)
ai_service = FallbackAI()
db = Database()

class AIController:
    @staticmethod
    def chat_with_ai():
        """Enhanced chatbot with full platform integration"""
        try:
            data = request.get_json()
            user_message = data.get('message', '')
            user_id = data.get('user_id')
            user_role = data.get('role', 'student')
            context = data.get('context', '')
            
            if not user_message.strip():
                return {'error': 'Message cannot be empty'}, 400
            
            # Get enhanced AI response with platform data
            response = ai_service.enhanced_chat_response(
                user_message, user_id, user_role, context
            )
            
            # Store conversation in database (optional)
            conversation = {
                'user_id': user_id,
                'user_message': user_message,
                'ai_response': response.get('response', ''),
                'user_role': user_role,
                'timestamp': response.get('timestamp', ''),
                'success': response.get('success', False),
                'data_sources': response.get('data_sources', [])
            }
            
            return jsonify({
                'success': True,
                'message': response.get('response', ''),
                'response': response.get('response', ''),  # Add both fields for compatibility
                'timestamp': response.get('timestamp', ''),
                'data_sources': response.get('data_sources', []),
                'platform_integrated': True
            }), 200
            
        except Exception as e:
            print(f"Enhanced Chat error: {str(e)}")
            print(f"Traceback: {traceback.format_exc()}")
            return jsonify({
                'success': False,
                'error': 'Failed to process chat request',
                'message': 'I apologize, but I\'m having trouble accessing the platform data right now. Please try again later.'
            }), 500
    
    @staticmethod
    def analyze_student_performance():
        """Comprehensive student performance analysis"""
        try:
            data = request.get_json()
            student_id = data.get('student_id')
            detailed = data.get('detailed', False)
            
            if not student_id:
                return {'error': 'Student ID is required'}, 400
            
            analysis = ai_service.analyze_student_performance(student_id, detailed)
            
            return jsonify({
                'success': analysis.get('success', True),
                'analysis': analysis.get('analysis', {}),
                'platform_integrated': True
            }), 200
            
        except Exception as e:
            print(f"Performance analysis error: {str(e)}")
            return jsonify({
                'success': False,
                'error': 'Failed to analyze performance',
                'analysis': {}
            }), 500
    
    @staticmethod
    def get_class_insights():
        """Teacher class insights with AI analysis"""
        try:
            data = request.get_json()
            teacher_id = data.get('teacher_id')
            section_id = data.get('section_id')
            
            if not teacher_id:
                return {'error': 'Teacher ID is required'}, 400
            
            insights = ai_service.generate_class_insights(teacher_id, section_id)
            
            return jsonify({
                'success': insights.get('success', True),
                'insights': insights.get('insights', {}),
                'platform_integrated': True
            }), 200
            
        except Exception as e:
            print(f"Class insights error: {str(e)}")
            return jsonify({
                'success': False,
                'error': 'Failed to generate class insights',
                'insights': {}
            }), 500
    
    @staticmethod
    def get_admin_dashboard():
        """AI-powered admin dashboard insights"""
        try:
            dashboard = ai_service.generate_admin_dashboard()
            
            return jsonify({
                'success': dashboard.get('success', True),
                'dashboard': dashboard.get('dashboard', {}),
                'platform_integrated': True
            }), 200
            
        except Exception as e:
            print(f"Admin dashboard error: {str(e)}")
            return jsonify({
                'success': False,
                'error': 'Failed to generate admin dashboard',
                'dashboard': {}
            }), 500
    
    @staticmethod
    def get_smart_resource_recommendations():
        """AI-powered resource recommendations"""
        try:
            data = request.get_json()
            user_id = data.get('user_id')
            user_role = data.get('role', 'student')
            subject = data.get('subject')
            difficulty = data.get('difficulty')
            
            recommendations = ai_service.smart_resource_recommendations(
                user_id, user_role, subject, difficulty
            )
            
            return jsonify({
                'success': recommendations.get('success', True),
                'recommendations': recommendations.get('recommendations', {}),
                'platform_integrated': True
            }), 200
            
        except Exception as e:
            print(f"Resource recommendations error: {str(e)}")
            return jsonify({
                'success': False,
                'error': 'Failed to generate resource recommendations',
                'recommendations': {}
            }), 500

# Enhanced Routes with Platform Integration
@ai_bp.route('/api/ai/chat', methods=['POST'])
def chat():
    """Enhanced AI Chatbot with platform data integration"""
    return AIController.chat_with_ai()

@ai_bp.route('/api/ai/student-analysis', methods=['POST'])
def student_analysis():
    """Comprehensive student performance analysis"""
    return AIController.analyze_student_performance()

@ai_bp.route('/api/ai/class-insights', methods=['POST'])
def class_insights():
    """AI-powered class insights for teachers"""
    return AIController.get_class_insights()

@ai_bp.route('/api/ai/admin-dashboard', methods=['GET'])
def admin_dashboard():
    """AI-powered admin dashboard insights"""
    return AIController.get_admin_dashboard()

@ai_bp.route('/api/ai/smart-resources', methods=['POST'])
def smart_resources():
    """AI-powered resource recommendations"""
    return AIController.get_smart_resource_recommendations()

@ai_bp.route('/api/ai/study-suggestions', methods=['POST'])
def study_suggestions():
    """Enhanced study suggestions with platform data"""
    try:
        data = request.get_json()
        subject = data.get('subject', '')
        user_id = data.get('user_id')
        performance_data = data.get('performance_data')
        learning_style = data.get('learning_style')
        
        if not subject:
            return {'error': 'Subject is required'}, 400
        
        suggestions = ai_service.get_study_suggestions(subject, performance_data, learning_style)
        
        return jsonify({
            'success': suggestions.get('success', True),
            'suggestions': suggestions.get('data', {}).get('suggestions', []),
            'platform_integrated': True
        }), 200
        
    except Exception as e:
        print(f"Study suggestions error: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to generate study suggestions',
            'suggestions': []
        }), 500

@ai_bp.route('/api/ai/assignment-help', methods=['POST'])
def assignment_help():
    """Enhanced assignment help with platform context"""
    try:
        data = request.get_json()
        assignment_topic = data.get('topic', '')
        subject = data.get('subject', '')
        difficulty_level = data.get('difficulty', 'medium')
        user_id = data.get('user_id')
        user_role = data.get('role', 'student')
        
        if not assignment_topic or not subject:
            return {'error': 'Topic and subject are required'}, 400
        
        # Use enhanced AI with platform context
        context = f"Assignment help for {subject} - {assignment_topic} (Difficulty: {difficulty_level})"
        response = ai_service.enhanced_chat_response(
            f"Help me with my {subject} assignment on {assignment_topic}. The difficulty level is {difficulty_level}. Please provide structured guidance.",
            user_id, user_role, context
        )
        
        return jsonify({
            'success': response.get('success', True),
            'help': {
                'guidance': response.get('response', ''),
                'platform_integrated': True
            }
        }), 200
        
    except Exception as e:
        print(f"Assignment help error: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to generate assignment help',
            'help': {}
        }), 500

@ai_bp.route('/api/ai/health', methods=['GET'])
def ai_health():
    """Enhanced AI service health check"""
    try:
        # Test enhanced AI service
        test_response = ai_service.enhanced_chat_response("Health check", None, "student", "System test")
        return jsonify({
            'status': 'healthy',
            'ai_service': 'operational' if test_response.get('success') else 'degraded',
            'platform_integration': 'active',
            'features': [
                'enhanced_chatbot', 'student_analysis', 'class_insights', 
                'admin_dashboard', 'smart_resources', 'study_suggestions', 
                'assignment_help', 'performance_analysis'
            ],
            'data_sources': test_response.get('data_sources', [])
        }), 200
    except Exception as e:
        return jsonify({
            'status': 'unhealthy',
            'ai_service': 'down',
            'error': str(e)
        }), 500