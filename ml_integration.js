// ML Integration for AeroMesh Communication Switching
class MLCommunicationSwitcher {
    constructor() {
        this.model = null;
        this.isModelLoaded = false;
        this.currentMode = 'tower_wifi'; // Default mode
        this.modelUrl = 'https://your-model-serving-url/model'; // Replace with actual model serving URL
        this.loadModel();
    }

    async loadModel() {
        try {
            // In a real implementation, this would load the model using TensorFlow.js
            console.log('Loading communication model...');
            
            // For demo purposes, we'll simulate model loading
            // In production, you would use something like:
            // this.model = await tf.loadLayersModel(this.modelUrl);
            
            // Simulate model loading delay
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            this.isModelLoaded = true;
            console.log('Communication model loaded successfully');
            this.updateUIBasedOnMode(this.currentMode);
        } catch (error) {
            console.error('Error loading model:', error);
            this.isModelLoaded = false;
        }
    }

    async predictCommunicationMode(telemetryData) {
        if (!this.isModelLoaded) {
            console.warn('Model not loaded, using default mode');
            return 'tower_wifi';
        }

        try {
            // In a real implementation, you would preprocess the data and make a prediction
            // For now, we'll simulate a prediction based on some rules
            
            // Example prediction logic (replace with actual model inference)
            const { altitude, speed, battery_level, obstacle_detected } = telemetryData;
            
            // Simple rule-based prediction (this would be replaced with actual model inference)
            let predictedMode;
            
            if (altitude > 1000) {
                predictedMode = 'satellite';
            } else if (altitude < 200 && speed < 100 && !obstacle_detected) {
                predictedMode = 'aero_mesh';
            } else {
                predictedMode = 'tower_wifi';
            }
            
            // Update current mode if it has changed
            if (predictedMode !== this.currentMode) {
                console.log(`Communication mode switching from ${this.currentMode} to ${predictedMode}`);
                this.currentMode = predictedMode;
                this.onModeChanged(predictedMode);
            }
            
            return predictedMode;
            
        } catch (error) {
            console.error('Error predicting communication mode:', error);
            return this.currentMode; // Return current mode as fallback
        }
    }
    
    onModeChanged(newMode) {
        // Update UI to reflect the new communication mode
        this.updateUIBasedOnMode(newMode);
        
        // Log the mode change
        this.logCommunicationEvent({
            timestamp: new Date().toISOString(),
            event: 'communication_mode_changed',
            from: this.currentMode,
            to: newMode
        });
    }
    
    updateUIBasedOnMode(mode) {
        // Update UI elements based on the current communication mode
        const modeElements = document.querySelectorAll('.communication-mode');
        
        modeElements.forEach(element => {
            element.classList.remove('active-mode');
            if (element.dataset.mode === mode) {
                element.classList.add('active-mode');
            }
            
            // Update status indicators
            const indicator = element.querySelector('.status-indicator');
            if (indicator) {
                indicator.className = 'status-indicator';
                indicator.classList.add(mode === element.dataset.mode ? 'active' : 'inactive');
            }
        });
        
        // Update the main status display
        const statusDisplay = document.getElementById('communication-status');
        if (statusDisplay) {
            statusDisplay.textContent = this.formatModeName(mode);
            statusDisplay.className = `status-${mode.replace('_', '-')}`;
        }
    }
    
    formatModeName(mode) {
        // Convert snake_case to Title Case
        return mode.split('_')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    }
    
    logCommunicationEvent(eventData) {
        // In a real implementation, this would send the event to your backend
        console.log('Communication event:', eventData);
        
        // Update the communication log in the UI
        this.updateCommunicationLog(eventData);
    }
    
    updateCommunicationLog(event) {
        const logContainer = document.getElementById('communication-log');
        if (!logContainer) return;
        
        const logEntry = document.createElement('div');
        logEntry.className = 'log-entry';
        
        const timestamp = new Date(event.timestamp).toLocaleTimeString();
        let logText = '';
        
        if (event.event === 'communication_mode_changed') {
            logText = `[${timestamp}] Switched from ${this.formatModeName(event.from)} to ${this.formatModeName(event.to)}`;
            logEntry.classList.add('mode-change');
        } else {
            logText = `[${timestamp}] ${JSON.stringify(event)}`;
        }
        
        logEntry.textContent = logText;
        logContainer.prepend(logEntry);
        
        // Keep only the last 50 log entries
        while (logContainer.children.length > 50) {
            logContainer.removeChild(logContainer.lastChild);
        }
    }
}

// Initialize the communication switcher when the page loads
let communicationSwitcher;

document.addEventListener('DOMContentLoaded', () => {
    communicationSwitcher = new MLCommunicationSwitcher();
    
    // Example: Simulate receiving telemetry data
    setInterval(() => {
        // In a real implementation, this would come from your telemetry system
        const mockTelemetry = {
            timestamp: new Date().toISOString(),
            altitude: Math.random() * 2000, // 0-2000 meters
            speed: 30 + Math.random() * 120, // 30-150 km/h
            battery_level: 20 + Math.random() * 80, // 20-100%
            obstacle_detected: Math.random() > 0.9, // 10% chance of obstacle
            // Add more telemetry fields as needed
        };
        
        communicationSwitcher.predictCommunicationMode(mockTelemetry);
    }, 5000); // Update every 5 seconds
});
