# Example client to call the Flask API
import requests
data = {'traffic_density':6, 'crime_rate':2.5, 'time_of_day':14}
r = requests.post('http://localhost:5000/api/predict', json=data)
print(r.json())
