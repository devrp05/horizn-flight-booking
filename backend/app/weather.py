from datetime import datetime, timedelta
import math
from typing import Optional, Dict, Any

def generate_point_weather(
    airport_code: str,
    city_name: str,
    target_dt: datetime,
    is_origin: bool,
    seed_offset: int,
    is_approaching: bool
) -> Dict[str, Any]:
    seed_hash = sum(ord(c) for c in target_dt.isoformat()) + seed_offset
    hour = target_dt.hour

    if airport_code == "ATL":
        if not is_approaching:
            temp_f = 86 + (seed_hash % 5) - 2
            condition = "Clear Skies"
            icon = "sun"
        else:
            if 12 <= hour <= 18:
                temp_f = 88 + (seed_hash % 4)
                condition = "Sunny & Warm"
                icon = "sun"
            elif 18 < hour <= 22:
                temp_f = 82 + (seed_hash % 3)
                condition = "Clear Twilight"
                icon = "cloud-sun"
            else:
                temp_f = 76 + (seed_hash % 3)
                condition = "Fair Skies"
                icon = "cloud"
        temp_c = round((temp_f - 32) * 5 / 9)

    else:  # AMS
        if not is_approaching:
            temp_f = 66 + (seed_hash % 4) - 2
            condition = "Mild Breezes"
            icon = "cloud-sun"
        else:
            if 5 <= hour <= 10:
                temp_f = 64 + (seed_hash % 3)
                condition = "Crisp Morning"
                icon = "cloud-sun"
            elif 10 < hour <= 16:
                temp_f = 70 + (seed_hash % 4)
                condition = "Partly Cloudy"
                icon = "cloud-sun"
            else:
                temp_f = 62 + (seed_hash % 3)
                condition = "Light Drizzle"
                icon = "cloud-rain"
        temp_c = round((temp_f - 32) * 5 / 9)

    action_label = "Takeoff" if is_origin else "Touchdown"

    return {
        "airport_code": airport_code,
        "city_name": city_name,
        "action_label": action_label,
        "temp_f": temp_f,
        "temp_c": temp_c,
        "condition": condition,
        "condition_icon": icon,
        "local_time_label": target_dt.strftime("%b %d at %I:%M %p")
    }

def get_weather_forecast(
    departure_time_iso: str,
    arrival_time_iso: str,
    return_date_iso: Optional[str] = None,
    force_mode: Optional[str] = None
) -> Dict[str, Any]:
    """
    Generates essential departure and arrival weather for outbound and return legs.
    """
    try:
        dep_dt = datetime.fromisoformat(departure_time_iso)
    except Exception:
        dep_dt = datetime.now() + timedelta(days=10)

    try:
        arr_dt = datetime.fromisoformat(arrival_time_iso)
    except Exception:
        arr_dt = dep_dt + timedelta(hours=8, minutes=35)

    if return_date_iso:
        try:
            ret_dep_dt = datetime.fromisoformat(return_date_iso)
            if ret_dep_dt.hour == 0 and ret_dep_dt.minute == 0:
                ret_dep_dt = ret_dep_dt.replace(hour=11, minute=20)
        except Exception:
            ret_dep_dt = arr_dt + timedelta(days=7)
    else:
        ret_dep_dt = arr_dt + timedelta(days=7)

    ret_arr_dt = ret_dep_dt + timedelta(hours=9, minutes=10)

    now = datetime.now()
    days_until_flight = (dep_dt.date() - now.date()).days

    if force_mode == "seasonal":
        is_approaching = False
    elif force_mode == "live":
        is_approaching = True
    else:
        is_approaching = (days_until_flight <= 14)

    mode_label = "Live Hourly Forecast" if is_approaching else "Historical Seasonal Averages"

    # Outbound leg (ATL -> AMS)
    outbound_dep = generate_point_weather("ATL", "Atlanta", dep_dt, True, 10, is_approaching)
    outbound_arr = generate_point_weather("AMS", "Amsterdam", arr_dt, False, 20, is_approaching)

    # Return leg (AMS -> ATL)
    return_dep = generate_point_weather("AMS", "Amsterdam", ret_dep_dt, True, 30, is_approaching)
    return_arr = generate_point_weather("ATL", "Atlanta", ret_arr_dt, False, 40, is_approaching)

    return {
        "is_simulated_approaching": is_approaching,
        "mode_label": mode_label,
        "outbound": {
            "origin": outbound_dep,
            "destination": outbound_arr
        },
        "return_leg": {
            "origin": return_dep,
            "destination": return_arr
        }
    }
