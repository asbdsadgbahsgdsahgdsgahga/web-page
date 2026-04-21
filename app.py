from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import json
from datetime import datetime

app = Flask(__name__)
CORS(app)

CONTACTS_FILE = 'contacts.json'
ADMISSIONS_FILE = 'admissions.json'

def save_contact(data):
    if os.path.exists(CONTACTS_FILE):
        with open(CONTACTS_FILE, 'r') as f:
            contacts = json.load(f)
    else:
        contacts = []
    
    # Add timestamp
    data['timestamp'] = datetime.now().isoformat()
    contacts.append(data)
    
    with open(CONTACTS_FILE, 'w') as f:
        json.dump(contacts, f, indent=2)

def save_admission(data):
    if os.path.exists(ADMISSIONS_FILE):
        with open(ADMISSIONS_FILE, 'r') as f:
            admissions = json.load(f)
    else:
        admissions = []
    
    # Add timestamp and application ID
    data['timestamp'] = datetime.now().isoformat()
    data['application_id'] = f"APP-{len(admissions) + 1:04d}"
    admissions.append(data)
    
    with open(ADMISSIONS_FILE, 'w') as f:
        json.dump(admissions, f, indent=2)

@app.route('/api/contact', methods=['POST'])
def contact():
    try:
        data = request.get_json()
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        name = data.get('name', '').strip()
        email = data.get('email', '').strip()
        message = data.get('message', '').strip()
        
        if not name or not email or not message:
            return jsonify({'error': 'All fields are required.'}), 400
        
        if len(name) < 2:
            return jsonify({'error': 'Name must be at least 2 characters long.'}), 400
        
        if '@' not in email or '.' not in email:
            return jsonify({'error': 'Please provide a valid email address.'}), 400
        
        if len(message) < 10:
            return jsonify({'error': 'Message must be at least 10 characters long.'}), 400
        
        save_contact({'name': name, 'email': email, 'message': message})
        return jsonify({'success': True, 'message': 'Contact form submitted successfully'}), 200
    
    except Exception as e:
        return jsonify({'error': 'Server error occurred'}), 500

@app.route('/api/admission', methods=['POST'])
def admission():
    try:
        data = request.get_json()
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        # Required fields
        required_fields = ['firstName', 'lastName', 'email', 'program', 'startTerm']
        for field in required_fields:
            if not data.get(field, '').strip():
                return jsonify({'error': f'{field} is required.'}), 400
        
        # Validate email
        email = data.get('email', '').strip()
        if '@' not in email or '.' not in email:
            return jsonify({'error': 'Please provide a valid email address.'}), 400
        
        # Validate program
        valid_programs = ['computer-science', 'business-administration', 'engineering', 'arts-humanities']
        if data.get('program') not in valid_programs:
            return jsonify({'error': 'Please select a valid program.'}), 400
        
        # Validate term
        valid_terms = ['fall-2025', 'spring-2026', 'summer-2026']
        if data.get('startTerm') not in valid_terms:
            return jsonify({'error': 'Please select a valid start term.'}), 400
        
        save_admission(data)
        return jsonify({
            'success': True, 
            'message': 'Application submitted successfully',
            'application_id': data.get('application_id')
        }), 200
    
    except Exception as e:
        return jsonify({'error': 'Server error occurred'}), 500

@app.route('/api/contacts', methods=['GET'])
def get_contacts():
    try:
        if os.path.exists(CONTACTS_FILE):
            with open(CONTACTS_FILE, 'r') as f:
                contacts = json.load(f)
        else:
            contacts = []
        return jsonify(contacts)
    except Exception as e:
        return jsonify({'error': 'Error reading contacts'}), 500

@app.route('/api/admissions', methods=['GET'])
def get_admissions():
    try:
        if os.path.exists(ADMISSIONS_FILE):
            with open(ADMISSIONS_FILE, 'r') as f:
                admissions = json.load(f)
        else:
            admissions = []
        return jsonify(admissions)
    except Exception as e:
        return jsonify({'error': 'Error reading admissions'}), 500

@app.route('/api/stats', methods=['GET'])
def get_stats():
    try:
        contact_count = 0
        admission_count = 0
        
        if os.path.exists(CONTACTS_FILE):
            with open(CONTACTS_FILE, 'r') as f:
                contacts = json.load(f)
                contact_count = len(contacts)
        
        if os.path.exists(ADMISSIONS_FILE):
            with open(ADMISSIONS_FILE, 'r') as f:
                admissions = json.load(f)
                admission_count = len(admissions)
        
        return jsonify({
            'contacts': contact_count,
            'admissions': admission_count,
            'total_submissions': contact_count + admission_count
        })
    except Exception as e:
        return jsonify({'error': 'Error reading stats'}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000) 