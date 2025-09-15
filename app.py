from quart import Quart, request
from quart_cors import cors

app = Quart(__name__)
app = cors(app, allow_origin='http://localhost:5173')
@app.route('/<path:subpath>', methods=['GET'])
async def test(subpath):
  #request
  subpath #.split('/')
  
  return 'test from server'




app.run()