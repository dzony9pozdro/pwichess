# pwichess v.0
multiplayer chess in the browser (to be)


to run:
git clone https://github.com/dzony9pozdro/pwichess
```
cd pwichess
python -m venv .venv
source .venv/bin/activate
pip install fastapi 'uvicorn[standard]'

uvicorn pwichess_demo:app --host 0.0.0.0 --port 8000 --reload
```

if u get:
```

ERROR:    [Errno 98] Address already in use
```

use any free port
(8001 should usually be free)


```
uvicorn pwichess_demo:app --host 0.0.0.0 --port 8000 --reload
```
