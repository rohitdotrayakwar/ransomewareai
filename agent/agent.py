import math
import time
import requests
import json
import psutil
import threading

API_URL = "http://localhost:8000/api/v1/agent/telemetry"
ENDPOINT_ID = "win-endpoint-001"

def calculate_entropy(filepath):
    """ Calculate Shannon Entropy of a file to detect encryption """
    try:
        with open(filepath, 'rb') as f:
            data = f.read()
            if not data: return 0
            entropy = sum([- (count / len(data)) * math.log2(count / len(data)) 
                           for count in [data.count(bytes([i])) for i in range(256)] if count > 0])
        return entropy
    except Exception:
        return 0.0

def monitor_vssadmin():
    """ Monitor for Shadow Copy deletion (LotL technique) """
    while True:
        try:
            for proc in psutil.process_iter(['name', 'cmdline']):
                name = proc.info.get('name')
                cmdline = proc.info.get('cmdline')
                if name and name.lower() == 'vssadmin.exe' and cmdline:
                    cmd_str = ' '.join(cmdline).lower()
                    if 'delete shadows' in cmd_str:
                        print(f"CRITICAL: Shadow Copies Deletion Attempt by PID {proc.pid}")
        except Exception:
            pass
        time.sleep(2)

def run_agent():
    print(f"[*] Starting Ransomware Agent on {ENDPOINT_ID}...")
    
    # Start background monitors
    threading.Thread(target=monitor_vssadmin, daemon=True).start()
    
    # Cycle through different states to show the AI dynamic scoring
    states = [
        {
            "desc": "Benign User Activity",
            "entropy_score": 4.1,
            "process_name": "chrome.exe",
            "api_calls": ["OpenProcess", "ReadFile", "CloseHandle"],
            "files_modified_per_sec": 0.5,
            "network_bytes_sent": 15000,
            "shadow_copies_deleted": False
        },
        {
            "desc": "Suspicious LotL Setup",
            "entropy_score": 5.8,
            "process_name": "powershell.exe",
            "api_calls": ["OpenProcess", "VirtualAllocEx"],
            "files_modified_per_sec": 12.0,
            "network_bytes_sent": 2048,
            "shadow_copies_deleted": False
        },
        {
            "desc": "Critical Encryption Loop",
            "entropy_score": 7.9,
            "process_name": "unknown_encryptor.exe",
            "api_calls": ["OpenProcess", "VirtualAllocEx", "WriteProcessMemory", "CreateRemoteThread"],
            "files_modified_per_sec": 450.0,
            "network_bytes_sent": 500,
            "shadow_copies_deleted": True
        }
    ]
    
    cycle = 0
    while True:
        state = states[cycle % len(states)]
        
        payload = {
            "endpoint_id": ENDPOINT_ID,
            "entropy_score": state["entropy_score"],
            "process_name": state["process_name"],
            "api_calls": state["api_calls"],
            "files_modified_per_sec": state["files_modified_per_sec"],
            "network_bytes_sent": state["network_bytes_sent"],
            "shadow_copies_deleted": state["shadow_copies_deleted"]
        }
        try:
            print(f"\n[*] STATE: {state['desc']}")
            print(f"[*] Sending telemetry... Entropy: {payload['entropy_score']} - Velocity: {payload['files_modified_per_sec']} files/s")
            res = requests.post(API_URL, json=payload, timeout=3)
            print(f"[+] Server Response: {res.json()}")
        except requests.exceptions.ConnectionError:
            print("[-] Connection failed. Is the Cloud Backend running?")
        except Exception as e:
            print(f"[-] Error: {e}")
            
        cycle += 1
        time.sleep(10)

if __name__ == "__main__":
    run_agent()
