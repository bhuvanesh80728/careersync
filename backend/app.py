import os
import sqlite3
import time
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
from werkzeug.utils import secure_filename

# Initialize Flask application
app = Flask(__name__)
# Enable CORS for frontend integration
CORS(app)

# Configuration
DB_NAME = 'users.db'
UPLOAD_FOLDER = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'uploads')
ALLOWED_EXTENSIONS = {'pdf', 'doc', 'docx'}

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 10 * 1024 * 1024  # 10MB limit

# Ensure the upload directory exists
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

def get_db_connection():
    conn = sqlite3.connect(DB_NAME)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            fullName TEXT NOT NULL,
            phone TEXT NOT NULL,
            desiredRole TEXT NOT NULL,
            resumePath TEXT NOT NULL
        )
    ''')
    conn.commit()
    conn.close()

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/api/register', methods=['POST'])
def register():
    # Registration fields come via multipart/form-data
    email = request.form.get('email')
    password = request.form.get('password')
    full_name = request.form.get('fullName')
    phone = request.form.get('phone')
    desired_role = request.form.get('desiredRole')

    if not all([email, password, full_name, phone, desired_role]):
        return jsonify({'message': 'Missing required fields'}), 400

    # Handle file upload
    if 'resume' not in request.files:
        return jsonify({'message': 'No resume file uploaded'}), 400

    file = request.files['resume']

    if file.filename == '':
        return jsonify({'message': 'No resume file selected'}), 400

    if not allowed_file(file.filename):
        return jsonify({'message': 'Unsupported file format. Please upload PDF, DOC, or DOCX'}), 400

    # Ensure unique and secure filename
    filename = secure_filename(file.filename)
    unique_filename = f"{int(time.time())}_{filename}"
    file_path = os.path.join(app.config['UPLOAD_FOLDER'], unique_filename)
    
    try:
        # Save file to uploads folder
        file.save(file_path)

        # Hash the password
        password_hash = generate_password_hash(password)

        conn = get_db_connection()
        cursor = conn.cursor()

        # Check if email already exists
        cursor.execute('SELECT id FROM users WHERE email = ?', (email,))
        existing_user = cursor.fetchone()
        if existing_user:
            conn.close()
            # Clean up the saved file if registration fails
            if os.path.exists(file_path):
                os.remove(file_path)
            return jsonify({'message': 'An account with this email already exists'}), 400

        # Insert user into database
        cursor.execute('''
            INSERT INTO users (email, password_hash, fullName, phone, desiredRole, resumePath)
            VALUES (?, ?, ?, ?, ?, ?)
        ''', (email, password_hash, full_name, phone, desired_role, unique_filename))
        
        conn.commit()
        conn.close()

        return jsonify({
            'message': 'Registration successful',
            'user': {
                'email': email,
                'fullName': full_name,
                'phone': phone,
                'desiredRole': desired_role,
                'resumePath': unique_filename
            }
        }), 201

    except Exception as e:
        # Clean up the file if it was saved
        if os.path.exists(file_path):
            os.remove(file_path)
        return jsonify({'message': f'Server error: {str(e)}'}), 500

@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json()
    if not data:
        return jsonify({'message': 'Missing JSON payload'}), 400

    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return jsonify({'message': 'Email and password are required'}), 400

    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute('SELECT * FROM users WHERE email = ?', (email,))
        user = cursor.fetchone()
        conn.close()

        if user and check_password_hash(user['password_hash'], password):
            return jsonify({
                'message': 'Login successful',
                'user': {
                    'email': user['email'],
                    'fullName': user['fullName'],
                    'phone': user['phone'],
                    'desiredRole': user['desiredRole'],
                    'resumePath': user['resumePath']
                }
            }), 200
        else:
            return jsonify({'message': 'Invalid email or password'}), 401

    except Exception as e:
        return jsonify({'message': f'Server error: {str(e)}'}), 500

# Static file route to serve uploaded resumes
@app.route('/api/uploads/<filename>', methods=['GET'])
def get_uploaded_file(filename):
    # Ensure safe file serving from the uploads directory
    return send_from_directory(app.config['UPLOAD_FOLDER'], filename)

if __name__ == '__main__':
    # Initialize SQLite database schema
    init_db()
    print("Database initialized successfully.")
    # Run the server on host 0.0.0.0 and port from environment (Render compatibility)
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
