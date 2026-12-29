import http from 'node:http'
import {readFile} from 'node:fs/promises'
import path from 'node:path'
const root=path.resolve('dist')
const mime={'.html':'text/html; charset=utf-8','.xml':'application/xml','.css':'text/css','.js':'application/javascript','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8','.jpg':'image/jpeg'}
http.createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://localhost')
    const file=path.resolve(root,'.'+decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname))
    if(!file.startsWith(root+path.sep)) throw Error()
    const data=await readFile(file)
    res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'})
    res.end(data)
  }catch{
    res.writeHead(404,{'Content-Type':mime['.html']})
    res.end(await readFile(path.join(root,'404.html')))
  }
}).listen(4173,'127.0.0.1',()=>console.log('Duru Klinik http://127.0.0.1:4173'))
