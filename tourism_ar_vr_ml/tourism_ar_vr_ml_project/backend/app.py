from flask import Flask, request, jsonify
import json, math, os

app = Flask(__name__, static_folder='../frontend/build', static_url_path='/')

# Load model weights (simple linear model saved as JSON)
MODEL_PATH = os.path.join(os.path.dirname(__file__), 'model_weights.json')
if os.path.exists(MODEL_PATH):
    with open(MODEL_PATH,'r') as f:
        model = json.load(f)
else:
    # defaults if missing
    model = {"w": [ -0.5, -1.2, 0.02 ], "b": 5.0}

def sigmoid(x):
    return 1.0 / (1.0 + math.exp(-x))

@app.route('/api/predict', methods=['POST'])
def predict():
    data = request.get_json() or {}
    # expected features: traffic_density (0-10), crime_rate (0-10), time_of_day (0-23)
    try:
        traffic = float(data.get('traffic_density', 5.0))
        crime = float(data.get('crime_rate', 3.0))
        time = float(data.get('time_of_day', 12.0))
    except Exception as e:
        return jsonify({"error":"invalid input, numbers required"}), 400

    # Normalize features roughly
    x1 = traffic / 10.0
    x2 = crime / 10.0
    x3 = time / 24.0

    w = model.get('w', [-0.5, -1.2, 0.02])
    b = model.get('b', 0.0)

    linear = w[0]*x1 + w[1]*x2 + w[2]*x3 + b
    safety_score = sigmoid(linear)  # between 0 and 1

    # map to recommendation
    if safety_score > 0.75:
        rec = "Route A (safe, fast)"
    elif safety_score > 0.45:
        rec = "Route B (moderate safety)"
    else:
        rec = "Avoid — high risk"

    return jsonify({"safety_score": safety_score, "recommendation": rec})

# serve frontend build files if present
@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    if path != "" and os.path.exists(os.path.join(app.static_folder, path)):
        return app.send_static_file(path)
    else:
        index_file = os.path.join(app.static_folder, 'index.html')
        if os.path.exists(index_file):
            return app.send_static_file('index.html')
        return "API running. Frontend not built. Run frontend build to serve files.", 200

if __name__ == '__main__':
    app.run(debug=True, port=5000)
