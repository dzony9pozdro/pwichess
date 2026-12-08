# pwichess v.0
multiplayer chess in the browser (to be)


to run:
on first run:

```
git clone https://github.com/dzony9pozdro/pwichess
cd pwichess
python -m venv .venv
pip install fastapi 'uvicorn[standard]'
source .venv/bin/activate
```
every next time
```
cd pwichess
python -m venv .venv
source .venv/bin/activate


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

test: open 2 browser windows, input the same code in both, join, press the button, if "balls" appears in the other window everything is working fine. 
