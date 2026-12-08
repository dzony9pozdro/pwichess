# pwichess v.0
multiplayer chess in the browser (to be)


to run:
```
cd pwichess
python -m venv .venv
source .venv/bin/activate
pip install fastapi 'uvicorn[standard]'

uvicorn pwichess_demo:app --host 0.0.0.0 --port 8000 --reload
```
