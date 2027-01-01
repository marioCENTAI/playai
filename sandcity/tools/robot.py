# takes the robot's parts out of the shared 3D prop file and writes them as a small script
import gzip,struct,json,sys,base64
from array import array
b=gzip.decompress(open(sys.argv[1],'rb').read()); n=struct.unpack('<I',b[:4])[0]; h=json.loads(b[4:4+n]); o=4+n; out={}
def inter(t,off,v,c):
    a=array(t); s=a.itemsize; a.frombytes(b[o+off:o+off+v*c*s]); r=array(t,[0])*(v*c)
    for k in range(c): r[k::c]=a[k*v:(k+1)*v]
    return base64.b64encode(r.tobytes()).decode()
for k in ['torso','head','face','uarm','farm','thigh','shin']:
    m=h[k]; v=m['v']
    out[k]=dict(k=m['k'],p=inter('h',m['p'],v,3),n=inter('b',m['n'],v,3),u=inter('H',m['u'],v,2),c=inter('B',m['c'],v,4),m=inter('B',m['m'],v,4),i=base64.b64encode(b[o+m['x']:o+m['x']+m['i']*2]).decode())
open(sys.argv[2],'w').write('export default '+json.dumps(out))
