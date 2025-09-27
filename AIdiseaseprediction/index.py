import os
import numpy as np
import pandas as pd
from flask import Flask, request, jsonify
from flask_cors import CORS
from tensorflow.keras.models import Sequential, load_model
from tensorflow.keras.layers import Conv2D, MaxPooling2D, Flatten, Dense, Dropout
from tensorflow.keras.preprocessing.image import ImageDataGenerator, img_to_array, load_img
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder
from io import BytesIO  # Đảm bảo import io
from PIL import Image
# import threading
# import paho.mqtt.client as mqtt
# Khởi tạo ứng dụng Flask
app = Flask(__name__)
CORS(app)  # Cho phép CORS

# Tải mô hình đã lưu
cnn_model = load_model("shrimp_disease_model.h5")

# Load dữ liệu CSV và chuẩn bị cho mô hình AI
data = pd.read_csv('shrimp_disease_data.csv')
label_encoder = LabelEncoder()
data['disease_type'] = label_encoder.fit_transform(data['disease_type'])

X = data.drop('disease_type', axis=1)
y = data['disease_type']

scaler = StandardScaler()
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

# Khởi tạo mô hình dự đoán từ dữ liệu số
ml_model = Sequential([
    Dense(64, input_dim=X_train.shape[1], activation='relu'),
    Dense(32, activation='relu'),
    Dense(len(np.unique(y)), activation='softmax')
])
ml_model.compile(optimizer='adam', loss='sparse_categorical_crossentropy', metrics=['accuracy'])
ml_model.fit(X_train, y_train, epochs=100, batch_size=8, validation_split=0.2)

# Danh sách nhãn bệnh cho mô hình hình ảnh
disease_labels = ['healthy', 'Bệnh thân đỏ', 'Bệnh phân trắng', 'Bệnh đốm trắng']

@app.route('/predict', methods=['POST'])
def predict_from_data():
    try:
        # Nhận dữ liệu từ React Native
        data = request.json
        features = [
            data['temperature'],
            data['ph'],
            data['dissolved_oxygen'],
            data['salinity'],
            data['ammonia'],
            data['nitrite']
        ]
        
        # Chuẩn hóa dữ liệu
        new_data_scaled = scaler.transform([features])
        
        # Dự đoán
        predictions = ml_model.predict(new_data_scaled)[0]
        disease_names = label_encoder.inverse_transform(range(len(predictions)))
        
        # Tạo kết quả
        result = {disease: f"{prob * 100:.2f}" for disease, prob in zip(disease_names, predictions)}
       
        return jsonify(result )
    
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@app.route('/diagnose', methods=['POST'])
def diagnose():
    try:
        # Check if the 'image' file exists in the request
        if 'image' not in request.files:
            return jsonify({"error": "No image file provided"}), 400
        
        # Get the image file from the request
        file = request.files['image']
        
        # Ensure the file is non-empty
        if file.filename == '':
            return jsonify({"error": "No selected file"}), 400
        
        # Convert the file into a BytesIO object for compatibility
        img_bytes = BytesIO(file.read())
        
        # Load the image and resize it to the expected dimensions
        img = load_img(img_bytes, target_size=(150, 150))
        
        # Preprocess the image
        img_array = img_to_array(img) / 255.0  # Normalize pixel values to [0, 1]
        img_array = np.expand_dims(img_array, axis=0)  # Add batch dimension
        
        # Perform prediction with the CNN model
        predictions = cnn_model.predict(img_array)
        
        # Check if predictions match the number of disease_labels
        if len(predictions[0]) != len(disease_labels):
            raise ValueError("Mismatch between model output size and disease_labels length")
        
        # Get the predicted labels and their corresponding probabilities
        prediction_probabilities = predictions[0]
        predicted_labels_with_probabilities = [
            {"disease": disease_labels[i], "confidence": f"{prob * 100:.2f}%"}
            for i, prob in enumerate(prediction_probabilities)
        ]
        
        # Sort the results by confidence in descending order
        predicted_labels_with_probabilities.sort(key=lambda x: float(x["confidence"].strip('%')), reverse=True)
        
        # Get the most likely disease
        most_likely_disease = predicted_labels_with_probabilities[0]
        
        # Return prediction results
        return jsonify({
            "most_likely_disease": most_likely_disease,  # Top prediction
        })
        
    except Exception as e:
        # Handle exceptions and return an error response
        return jsonify({"error": str(e)}), 400
if __name__ == '__main__':
    app.run(host='0.0.0.0', port=3000)
