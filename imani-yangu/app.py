from flask import Flask, jsonify
import json
import random
import os

app = Flask(__name__)

# --- Helper Functions ---
def load_data(filename):
    filepath = os.path.join(app.root_path, 'data', filename)
    with open(filepath, 'r', encoding='utf-8') as f:
        return json.load(f)

# --- API Routes ---
@app.route('/api/saints')
def api_saints():
    saints_data = load_data('saints.json')
    return jsonify(saints_data)

@app.route('/api/saints/<int:saint_id>')
def api_saint(saint_id):
    saints_data = load_data('saints.json')
    saint = next((s for s in saints_data if s['id'] == saint_id), None)
    if saint:
        return jsonify(saint)
    return jsonify({'error': 'Saint not found'}), 404

@app.route('/api/miracles')
def api_miracles():
    return jsonify(load_data('miracles.json'))

@app.route('/api/intentions', methods=['GET', 'POST'])
def api_intentions():
    intentions = load_data('intentions.json')
    if request.method == 'POST':
        data = request.json
        new_intention = {
            'id': len(intentions) + 1,
            'text': data.get('text'),
            'author': data.get('author', 'Anonymous'),
            'amen_count': 0,
            'timestamp': datetime.datetime.now().isoformat()
        }
        intentions.insert(0, new_intention)
        with open(os.path.join(DATA_DIR, 'intentions.json'), 'w') as f:
            json.dump(intentions, f, indent=4)
        return jsonify(new_intention), 201
    return jsonify(intentions)

@app.route('/api/intentions/<int:intent_id>/amen', methods=['POST'])
def api_amen(intent_id):
    intentions = load_data('intentions.json')
    for intent in intentions:
        if intent['id'] == intent_id:
            intent['amen_count'] = intent.get('amen_count', 0) + 1
            with open(os.path.join(DATA_DIR, 'intentions.json'), 'w') as f:
                json.dump(intentions, f, indent=4)
            return jsonify(intent)
    return jsonify({'error': 'Not found'}), 404

@app.route('/api/saint-of-the-day')
def api_saint_of_the_day():
    saints_data = load_data('saints.json')
    if not saints_data:
        return jsonify({'error': 'No saints available'}), 404

    import datetime
    now = datetime.datetime.now()
    # Format today as "Month Day" (e.g., "October 4")
    # %-d for day without leading zero (platform dependent, using manual strip if needed)
    month = now.strftime("%B")
    day = str(int(now.strftime("%d")))
    today_str = f"{month} {day}"

    # Try to find a saint whose feast day matches today
    feast_matches = [s for s in saints_data if s.get('feast_day') == today_str]
    
    if feast_matches:
        return jsonify(feast_matches[0])

    # Fallback: Use day of the year to rotate through all saints
    day_of_year = now.timetuple().tm_yday
    index = day_of_year % len(saints_data)
    return jsonify(saints_data[index])

@app.route('/api/rosary')
def api_rosary():
    rosary_data = load_data('rosary.json')
    return jsonify(rosary_data)


if __name__ == '__main__':
    app.run(debug=True)
