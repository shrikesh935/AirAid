import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
import joblib
import json

class CommunicationPredictor:
    def __init__(self):
        self.model = RandomForestClassifier(n_estimators=100, random_state=42)
        self.feature_columns = [
            'altitude', 'speed', 'wind_speed', 'battery_level', 'obstacle_detected',
            'imu_acc_x', 'imu_acc_y', 'imu_acc_z', 'imu_gyro_x', 'imu_gyro_y', 'imu_gyro_z',
            'lidar_distance'
        ]
        self.communication_modes = ['aero_mesh', 'satellite', 'tower_wifi']
        self.model_path = 'communication_model.joblib'
        self.feature_importances_path = 'feature_importances.json'

    def preprocess_data(self, data):
        """Preprocess the input data for training."""
        # Convert timestamp to datetime and extract useful features
        data['timestamp'] = pd.to_datetime(data['timestamp'])
        data['hour'] = data['timestamp'].dt.hour
        data['minute'] = data['timestamp'].dt.minute
        
        # Remove timestamp as we've extracted what we need
        data = data.drop('timestamp', axis=1)
        
        # Add any additional feature engineering here
        data['total_acceleration'] = np.sqrt(
            data['imu_acc_x']**2 + 
            data['imu_acc_y']**2 + 
            data['imu_acc_z']**2
        )
        
        data['total_rotation'] = np.sqrt(
            data['imu_gyro_x']**2 + 
            data['imu_gyro_y']**2 + 
            data['imu_gyro_z']**2
        )
        
        return data

    def generate_labels(self, data):
        """Generate labels based on the data characteristics."""
        # Initialize labels array with default value (tower_wifi)
        labels = np.full(len(data), 2)  # Default to tower_wifi (2)
        
        # AeroMesh: Best for short-range, high-bandwidth, low-latency
        aero_mesh_mask = (
            (data['altitude'] < 200) & 
            (data['lidar_distance'] < 50) & 
            (data['speed'] < 100)
        )
        labels[aero_mesh_mask] = 0
        
        # Satellite: Best for long-range, remote areas
        satellite_mask = (
            (data['altitude'] > 1000) | 
            (data['lidar_distance'] > 500)
        )
        labels[satellite_mask] = 1
        
        # Ensure we have at least some samples of each class in the training data
        # by forcing some samples to be in each class if needed
        if not np.any(labels == 0):  # If no aero_mesh samples
            idx = data['altitude'].idxmin()
            labels[idx] = 0
            
        if not np.any(labels == 1):  # If no satellite samples
            idx = data['altitude'].idxmax()
            labels[idx] = 1
        
        return labels

    def train(self, data_path):
        """Train the communication mode predictor."""
        # Load and preprocess data
        data = pd.read_csv(data_path)
        data = self.preprocess_data(data)
        
        # Generate labels
        X = data[self.feature_columns]
        y = self.generate_labels(data)
        
        # Split data
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        # Train model
        self.model.fit(X_train, y_train)
        
        # Evaluate
        y_pred = self.model.predict(X_test)
        accuracy = accuracy_score(y_test, y_pred)
        print(f"Model accuracy: {accuracy:.2f}")
        
        # Get unique classes in test data
        unique_classes = np.unique(np.concatenate((y_test, y_pred)))
        
        # Filter communication modes to only include those present in the data
        present_modes = [self.communication_modes[i] for i in unique_classes if i < len(self.communication_modes)]
        
        print("\nClassification Report:")
        print(classification_report(
            y_test, 
            y_pred, 
            labels=unique_classes,
            target_names=present_modes if len(present_modes) > 0 else None
        ))
        
        # Save feature importances
        feature_importances = dict(zip(self.feature_columns, self.model.feature_importances_))
        with open(self.feature_importances_path, 'w') as f:
            json.dump(feature_importances, f, indent=2)
        
        return self.model
    
    def predict_mode(self, features):
        """Predict the best communication mode for given features."""
        # Ensure all required features are present
        missing_features = set(self.feature_columns) - set(features.keys())
        if missing_features:
            raise ValueError(f"Missing required features: {missing_features}")
        
        # Create DataFrame with correct feature order
        input_data = pd.DataFrame([features])[self.feature_columns]
        
        # Make prediction
        prediction = self.model.predict(input_data)[0]
        return self.communication_modes[prediction]
    
    def save_model(self, path=None):
        """Save the trained model to disk."""
        if path is None:
            path = self.model_path
        joblib.dump(self.model, path)
    
    def load_model(self, path=None):
        """Load a trained model from disk."""
        if path is None:
            path = self.model_path
        self.model = joblib.load(path)
        return self

if __name__ == "__main__":
    # Example usage
    predictor = CommunicationPredictor()
    
    # Train the model
    print("Training communication mode predictor...")
    predictor.train('uav_navigation_dataset.csv')
    
    # Save the trained model
    predictor.save_model()
    print("Model saved to communication_model.joblib")
    
    # Example prediction
    example_features = {
        'altitude': 150,
        'speed': 80,
        'wind_speed': 10,
        'battery_level': 75,
        'obstacle_detected': 0,
        'imu_acc_x': -0.5,
        'imu_acc_y': 0.2,
        'imu_acc_z': -9.8,
        'imu_gyro_x': 1.2,
        'imu_gyro_y': -0.8,
        'imu_gyro_z': 0.3,
        'lidar_distance': 45.5
    }
    
    predicted_mode = predictor.predict_mode(example_features)
    print(f"\nPredicted communication mode: {predicted_mode}")
