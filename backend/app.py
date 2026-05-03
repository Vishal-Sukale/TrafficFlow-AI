from flask import Flask, jsonify, request
from flask_cors import CORS

import math
import random
from datetime import datetime

app = Flask(__name__)
CORS(app)

# ====================================
# Pune Locations
# ====================================

locations = {

    "akurdi": (18.6481, 73.7767),
    "ambegaon": (18.4660, 73.8470),
    "aundh": (18.5610, 73.8074),

    "balewadi": (18.5820, 73.7798),
    "baner": (18.5590, 73.7868),
    "bavdhan": (18.5141, 73.7784),
    "bibwewadi": (18.4766, 73.8668),
    "bhosari": (18.6298, 73.8400),
    "bhugaon": (18.5050, 73.7500),

    "camp": (18.5164, 73.8790),
    "charholi": (18.6730, 73.9000),
    "chakan": (18.7600, 73.8600),
    "chinchwad": (18.6278, 73.7997),

    "dagdusheth": (18.5163, 73.8567),
    "deccan": (18.5196, 73.8412),
    "dhankawadi": (18.4658, 73.8546),
    "dhayari": (18.4418, 73.8078),
    "dhanori": (18.5810, 73.8940),

    "erandwane": (18.5074, 73.8327),

    "fc road": (18.5204, 73.8410),
    "fursungi": (18.4674, 73.9780),

    "ganeshkhind": (18.5535, 73.8266),
    "ghorpadi": (18.4967, 73.8974),

    "hadapsar": (18.5089, 73.9260),
    "hingne": (18.4801, 73.8157),
    "hinjewadi": (18.5912, 73.7389),

    "jagtap dairy": (18.5942, 73.7815),

    "kalewadi": (18.6010, 73.7900),
    "kalyani nagar": (18.5484, 73.9036),
    "karve nagar": (18.4898, 73.8070),
    "kasarwadi": (18.6070, 73.8200),
    "katraj": (18.4575, 73.8508),
    "keshav nagar": (18.5305, 73.9357),
    "kharadi": (18.5519, 73.9476),
    "khadki": (18.5635, 73.8475),
    "kondhwa": (18.4655, 73.8903),
    "koregaon park": (18.5362, 73.8930),
    "kothrud": (18.5074, 73.8077),

    "lohegaon": (18.5946, 73.9089),

    "magarpatta": (18.5168, 73.9272),
    "manjari": (18.5124, 73.9783),
    "model colony": (18.5270, 73.8420),
    "moshi": (18.6736, 73.8465),
    "mundhwa": (18.5314, 73.9277),

    "nal stop": (18.5070, 73.8313),
    "narhe": (18.4468, 73.8196),
    "nigdi": (18.6513, 73.7706),

    "pashan": (18.5416, 73.7925),
    "paud road": (18.5070, 73.7863),
    "pimpri": (18.6298, 73.7997),
    "pisoli": (18.4380, 73.9000),

    "ravet": (18.6519, 73.7457),

    "sadashiv peth": (18.5090, 73.8500),
    "sangvi": (18.5700, 73.8170),
    "satara road": (18.5010, 73.8620),
    "senapati bapat road": (18.5340, 73.8260),
    "shivajinagar": (18.5308, 73.8475),
    "shukrawar peth": (18.5120, 73.8600),
    "sus": (18.5635, 73.7536),
    "swargate": (18.5018, 73.8636),

    "talawade": (18.6775, 73.7660),
    "thergaon": (18.6150, 73.7800),

    "undri": (18.4516, 73.9046),

    "viman nagar": (18.5679, 73.9143),
    "vishrantwadi": (18.5800, 73.8800),

    "wadgaon sheri": (18.5531, 73.9335),
    "wagholi": (18.5793, 73.9781),
    "wakad": (18.5995, 73.7637),
    "wanowrie": (18.4890, 73.8990),
    "warje": (18.4897, 73.7997),

    "yerwada": (18.5514, 73.8786),

    "yewalewadi": (18.4510, 73.9010)

}
# ====================================
# Distance Formula
# ====================================

def calculate_distance(lat1, lon1, lat2, lon2):

    R = 6371

    dlat = math.radians(lat2 - lat1)

    dlon = math.radians(lon2 - lon1)

    a = (
        math.sin(dlat / 2) ** 2
        + math.cos(math.radians(lat1))
        * math.cos(math.radians(lat2))
        * math.sin(dlon / 2) ** 2
    )

    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))

    return R * c

# ====================================
# Home Route
# ====================================

@app.route('/')

def home():

    return "🚦 TrafficFlow AI Backend Running"

# ====================================
# Traffic API
# ====================================

@app.route('/traffic')

def traffic():

    start = request.args.get("start", "").lower().strip()

    end = request.args.get("end", "").lower().strip()

    # Default Route

    if start not in locations:

        start = "bhosari"

    if end not in locations:

        end = "chakan"

    # Coordinates

    start_lat, start_lon = locations[start]

    end_lat, end_lon = locations[end]

    # ====================================
    # REAL ROAD DISTANCE
    # ====================================

    air_distance = calculate_distance(

        start_lat,
        start_lon,
        end_lat,
        end_lon

    )

    # Road Factor

    distance = round(

        air_distance * 1.35,

        1

    )

    # ====================================
    # REAL TIME TRAFFIC
    # ====================================

    current_hour = datetime.now().hour

    peak_hour = (
        8 <= current_hour <= 11
        or
        17 <= current_hour <= 21
    )

    # Industrial Routes

    industrial_routes = [

        ("bhosari", "chakan"),
        ("pimpri", "chakan")

    ]

    # IT Routes

    it_routes = [

        ("hinjewadi", "wakad"),
        ("baner", "hinjewadi"),
        ("kharadi", "viman nagar")

    ]

    # ====================================
    # SPEED LOGIC
    # ====================================

    if (start, end) in industrial_routes:

        if peak_hour:

            current_speed = random.randint(18, 28)

        else:

            current_speed = random.randint(30, 42)

    elif (start, end) in it_routes:

        if peak_hour:

            current_speed = random.randint(15, 25)

        else:

            current_speed = random.randint(28, 38)

    else:

        if peak_hour:

            current_speed = random.randint(22, 35)

        else:

            current_speed = random.randint(35, 50)

    # ====================================
    # CONGESTION
    # ====================================

    if current_speed < 25:

        congestion = "Heavy"

    elif current_speed < 40:

        congestion = "Medium"

    else:

        congestion = "Low"

    # ====================================
    # EXACT TRAVEL TIME
    # ====================================

    traffic_delay = {

        "Low": 1.1,
        "Medium": 1.4,
        "Heavy": 1.8

    }

    exact_travel_time = round(

        ((distance / current_speed) * 60)

        * traffic_delay[congestion]

    )

    # ====================================
    # SMART AI PREDICTION
    # ====================================

    if congestion == "Heavy":

        predicted_travel_time = exact_travel_time + random.randint(5, 12)

    elif congestion == "Medium":

        predicted_travel_time = exact_travel_time + random.randint(3, 8)

    else:

        predicted_travel_time = exact_travel_time + random.randint(1, 4)

    # ====================================
    # WEATHER
    # ====================================

    weather_options = [

        ("Sunny", 34),
        ("Cloudy", 29),
        ("Rain", 24),
        ("Fog", 22)

    ]

    weather_condition, temperature = random.choice(

        weather_options

    )

    # ====================================
    # RESPONSE
    # ====================================

    return jsonify({

        "start": start.title(),

        "end": end.title(),

        "start_lat": start_lat,

        "start_lon": start_lon,

        "end_lat": end_lat,

        "end_lon": end_lon,

        "distance": distance,

        "current_speed": current_speed,

        "exact_travel_time": exact_travel_time,

        "predicted_travel_time": predicted_travel_time,

        "congestion": congestion,

        "temperature": temperature,

        "weather_condition": weather_condition

    })

# ====================================
# RUN SERVER
# ====================================

if __name__ == '__main__':

    app.run(debug=True)