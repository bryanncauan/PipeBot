from flask import Flask, request, jsonify
from textblob import TextBlob

app = Flask(__name__)

@app.route('/sentiment', methods=['POST'])
def sentiment():
    data = request.json
    text = data.get('text', '')
    blob = TextBlob(text)
    polarity = blob.sentiment.polarity
    if polarity > 0:
        mood = 'positivo'
    elif polarity < 0:
        mood = 'negativo'
    else:
        mood = 'neutro'
    return jsonify({'mood': mood, 'polarity': polarity})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001)
