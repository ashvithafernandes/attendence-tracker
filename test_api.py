import urllib.request
import urllib.parse
import json

url = 'https://attendence-tracker-2hfk.onrender.com/api/auth/login'
data = urllib.parse.urlencode({'username': 'ashvithafernandes84@gmail.com', 'password': '12345'}).encode('utf-8')
req = urllib.request.Request(url, data=data)
req.add_header('accept', 'application/json')
req.add_header('Content-Type', 'application/x-www-form-urlencoded')

try:
    with urllib.request.urlopen(req) as response:
        print(response.status)
        print(response.read().decode())
except urllib.error.HTTPError as e:
    print(f'HTTP Error: {e.code}')
    print(e.read().decode())
except Exception as e:
    print(f'Error: {e}')
