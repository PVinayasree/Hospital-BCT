import random
import hashlib
import time

def generate_vitals():
    data = {
        "HR": random.randint(60,110),
        "SpO2": random.randint(90,99),
        "BP": f"{random.randint(110,140)}/{random.randint(70,90)}",
        "time": time.time()
    }
    h = hashlib.sha256(str(data).encode()).hexdigest()
    return h
