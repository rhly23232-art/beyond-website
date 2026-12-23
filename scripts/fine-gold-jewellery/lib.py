import bpy, bmesh, math, numpy as np
from mathutils import Matrix, Vector, noise
def reset(w,h,spp,dark=False):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene; s.render.engine='CYCLES'; c=s.cycles; c.device='CPU'; c.samples=spp; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'
    c.use_adaptive_sampling=True; c.adaptive_threshold=0.02; c.max_bounces=10; c.transmission_bounces=10; c.glossy_bounces=6; c.caustics_refractive=True; c.sample_clamp_indirect=6
    s.render.resolution_x=w; s.render.resolution_y=h; s.render.image_settings.file_format='PNG'
    s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'; s.view_settings.exposure=.55 if dark else .42
    W=bpy.data.worlds.new('w'); s.world=W; W.use_nodes=True; b=W.node_tree.nodes.get('Background') or W.node_tree.nodes.new('ShaderNodeBackground')
    b.inputs[0].default_value=(.045,.035,.03,1) if dark else (.86,.80,.74,1); b.inputs[1].default_value=.5 if dark else .55
    return s
def mat(name,color,metal=0,rough=.4,**k):
    m=bpy.data.materials.new(name); m.use_nodes=True; p=m.node_tree.nodes['Principled BSDF']; p.inputs['Base Color'].default_value=(*color,1); p.inputs['Metallic'].default_value=metal; p.inputs['Roughness'].default_value=rough
    for a,v in k.items(): p.inputs[a.replace('_',' ')].default_value=v
    return m
def bump(m,scale,strength,dist=.02,detail=4,stretch=(1,1,1)):
    t=m.node_tree; p=t.nodes['Principled BSDF']; tc=t.nodes.new('ShaderNodeTexCoord'); mp=t.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=stretch
    n=t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=scale; n.inputs['Detail'].default_value=detail; b=t.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value=strength; b.inputs['Distance'].default_value=dist
    t.links.new(tc.outputs['Object'],mp.inputs[0]); t.links.new(mp.outputs[0],n.inputs['Vector']); t.links.new(n.outputs[0],b.inputs['Height']); t.links.new(b.outputs[0],p.inputs['Normal']); return m
GOLD=(.93,.66,.33)
def gold(rough=.13): return mat('gold',GOLD,1,rough)
def obj(name,v,f,m=None,smooth=True):
    me=bpy.data.meshes.new(name); me.from_pydata([tuple(map(float,x)) for x in v],[],[tuple(map(int,x)) for x in f]); me.update()
    o=bpy.data.objects.new(name,me); bpy.context.collection.objects.link(o)
    if m: me.materials.append(m)
    if smooth: me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
    return o
def circ(r,n=20,sx=1,sy=1,pw=2):
    a=np.linspace(0,2*np.pi,n,endpoint=False); c,s=np.cos(a),np.sin(a); q=2/pw
    return np.stack([np.sign(c)*abs(c)**q*r*sx,np.sign(s)*abs(s)**q*r*sy],1)
def sweep(name,P,prof,N=None,closed=True,scale=None,m=None):
    P=np.asarray(P,float); n=len(P)
    T=(np.roll(P,-1,0)-np.roll(P,1,0)) if closed else np.gradient(P,axis=0)
    T/=np.linalg.norm(T,axis=1)[:,None]
    if N is None:
        N=np.zeros_like(P); u=np.array([0,0,1.]) if abs(T[0][2])<.9 else np.array([1.,0,0])
        for i in range(n): u=u-T[i]*u.dot(T[i]); u/=np.linalg.norm(u); N[i]=u
    else:
        N=np.asarray(N,float); N=N-T*(N*T).sum(1)[:,None]; N/=np.linalg.norm(N,axis=1)[:,None]
    B=np.cross(T,N); k=len(prof); sc=np.ones(n) if scale is None else np.asarray(scale)
    V=(P[:,None]+N[:,None]*(prof[None,:,0,None]*sc[:,None,None])+B[:,None]*(prof[None,:,1,None]*sc[:,None,None])).reshape(-1,3)
    F=[(i*k+j,i*k+(j+1)%k,((i+1)%n)*k+(j+1)%k,((i+1)%n)*k+j) for i in range(n if closed else n-1) for j in range(k)]
    if not closed: F+=[tuple(range(k)),tuple(range((n-1)*k,n*k))]
    return obj(name,V,F,m)
def stadium(L,W,r,n=64):  # centre line of a link with outer size L×W, wire radius r
    a=(L-W)/2; R=W/2-r; t=np.linspace(-np.pi/2,np.pi/2,n//2)
    x=np.concatenate([a+R*np.cos(t),-a-R*np.cos(t)]); y=np.concatenate([R*np.sin(t),-R*np.sin(t)])
    # resample evenly
    p=np.stack([x,y],1); return resample(np.vstack([p,p[:1]]),n+1)[:-1]
def resample(p,n):
    p=np.asarray(p,float); d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))]; s=np.linspace(0,d[-1],n); return np.stack([np.interp(s,d,p[:,i]) for i in range(p.shape[1])],1)
def link(L,W,r,m,prof=None,n=64):
    p=stadium(L,W,r,n); P=np.c_[p,np.zeros(len(p))]; c=np.zeros_like(P); a=(L-W)/2; c[:,0]=np.clip(P[:,0],-a,a)
    o=sweep('link',P,circ(r,16) if prof is None else prof,N=P-c,m=m); o.hide_render=True; return o
def place(o,M):
    q=bpy.data.objects.new('i',o.data); bpy.context.collection.objects.link(q); q.matrix_world=M; return q
def frame(p,t,up,roll):
    t=Vector(t).normalized(); u=Vector(up); u=(u-t*u.dot(t)).normalized(); s=u.cross(t)
    M=Matrix((t,s,u)).transposed().to_4x4(); return Matrix.Translation(Vector(p))@M@Matrix.Rotation(roll,4,'X')
def chain(path,seq,gap2,up=(0,0,1),closed=False,rolls=(.8,-.77),upf=None):
    """seq: list of (linkobj, L) cycled; gap2 = 2*wire diameter"""
    path=np.asarray(path,float); d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(path,axis=0),axis=1))]; tot=d[-1]
    s=[];i=0;x=seq[0][1]/2-gap2/2; ls=[]
    while x+0<tot-(0 if closed else seq[i%len(seq)][1]/2):
        s.append(x); ls.append(i%len(seq)); L=seq[i%len(seq)][1]; L2=seq[(i+1)%len(seq)][1]; x+=(L+L2)/2-gap2; i+=1
    if closed:
        while len(s)%len(seq) or len(s)%len(rolls): s.pop(); ls.pop()
        end=s[-1]+(seq[ls[-1]][1]+seq[0][1])/2-gap2; k=tot/(end-s[0]); s=[(v-s[0])*k for v in s]
    at=lambda v:np.array([np.interp(v,d,path[:,j]) for j in range(3)])
    for j,v in enumerate(s):
        e=seq[ls[j]][1]*.4; a,b=((v-e)%tot,(v+e)%tot) if closed else (max(0,v-e),min(tot,v+e)); p=at(v); t=at(b)-at(a)
        if closed: p=(p+at(a)+at(b))/3*1.0
        place(seq[ls[j]][0],frame(p,t,upf(p) if upf else up,rolls[j%len(rolls)]))
    return s
def pear(w,h,n=96):  # tip at +y, round end at -y
    a=np.linspace(0,2*np.pi,n,endpoint=False)+np.pi/2
    y=np.sin(a); x=np.cos(a)*(((1-y)/2)**.62)*1.28
    p=np.stack([x*w/2/np.abs(x).max(),y*h/2],1); return resample(np.vstack([p,p[:1]]),n+1)[:-1]
def outline_n(p):
    t=np.roll(p,-1,0)-np.roll(p,1,0); q=np.stack([t[:,1],-t[:,0]],1); q/=np.linalg.norm(q,axis=1)[:,None]
    if (q*(p-p.mean(0))).sum()<0: q=-q
    return q
def cab(w,h,z,m,n=96,rings=18):  # smooth domed stone
    o=pear(w,h,n); c=np.array([0,-h*.1]); V=[];F=[]
    for i in range(rings):
        a=i/rings*np.pi/2; V+=[(*(c+(q-c)*np.cos(a)),z*np.sin(a)) for q in o]
    V.append((*c,z)); 
    F=[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(rings-1) for j in range(n)]+[((rings-1)*n+j,(rings-1)*n+(j+1)%n,rings*n) for j in range(n)]
    F.append(tuple(range(n))[::-1]); return obj('cab',V,F,m)
def gem(out,crown,pav,m,table=.56):
    n=len(out); c=out.mean(0); mid=lambda k,s,z:[(*(c+((out[i]+out[(i+1)%n])/2-c)*s),z) for i in range(0,n)]
    pts=[(*q,.0) for q in out]+[(*q,-.02) for q in out]+mid(0,.82,crown*.62)+[(*(c+(out[i]-c)*table),crown) for i in range(0,n,2)]+mid(0,.72,-pav*.42)+[(*(c+(out[i]-c)*.36),-pav*.75) for i in range(0,n,2)]+[(*c,-pav)]
    bm=bmesh.new(); vs=[bm.verts.new(p) for p in pts]; r=bmesh.ops.convex_hull(bm,input=vs); bmesh.ops.delete(bm,geom=[g for g in r['geom_interior'] if isinstance(g,bmesh.types.BMVert)],context='VERTS')
    bmesh.ops.dissolve_limit(bm,angle_limit=.02,verts=bm.verts,edges=bm.edges); me=bpy.data.meshes.new('gem'); bm.to_mesh(me); bm.free(); me.materials.append(m); o=bpy.data.objects.new('gem',me); bpy.context.collection.objects.link(o); return o
def ball(p,r,m,sc=(1,1,1)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=16,radius=r,location=p); o=bpy.context.object; o.scale=sc; o.data.materials.append(m); o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons)); return o
def group(os,M):
    bpy.context.view_layer.update()
    for o in os: o.matrix_world=M@o.matrix_world
def area(loc,look,size,power,color=(1,.95,.89),sy=None):
    l=bpy.data.lights.new('a','AREA'); l.energy=power; l.size=size; l.color=color
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    o=bpy.data.objects.new('a',l); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(look)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
def flag(loc,look,sx,sy,c=(.015,.012,.01)):
    bpy.ops.mesh.primitive_plane_add(size=1,location=loc); o=bpy.context.object; o.scale=(sx,sy,1); o.rotation_euler=(Vector(look)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); o.data.materials.append(mat('flag',c,0,1)); o.visible_camera=False; o.visible_shadow=False; o.visible_diffuse=False; return o
def cam(loc,look,mm,focus=None,f=8):
    c=bpy.data.cameras.new('c'); c.lens=mm; o=bpy.data.objects.new('c',c); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(look)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); bpy.context.scene.camera=o
    if focus is not None: c.dof.use_dof=True; c.dof.focus_distance=(Vector(focus)-Vector(loc)).length; c.dof.aperture_fstop=f
    return o
CREAM=(.80,.70,.60)
def cyc(k=1,c=CREAM,back=14):  # seamless backdrop
    prof=[(-40,0),(back-3,0)]+[(back-3+3*math.sin(a),3-3*math.cos(a)) for a in np.linspace(.1,math.pi/2,16)]+[(back,60)]
    V=[(x*k,y*k,z*k) for y,z in prof for x in (-60,60)]; F=[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(prof)-1)]
    m=bump(mat('paper',c,0,.75),6/k,.05,.05*k); return obj('cyc',V,F,m)
def studio(k=1,power=1):
    area((-9*k,5*k,11*k),(0,0,0),9*k,1500*k*k*power,(1,.93,.85)); area((10*k,-5*k,8*k),(0,0,1*k),5*k,330*k*k*power,(1,.96,.92),sy=9*k)
    flag((7*k,8*k,5*k),(0,0,0),7*k,8*k); flag((-8*k,-8*k,3*k),(0,0,0),5*k,8*k)
def H(x,y,s=1,flat=1.6):
    """satin folds; calmer around the middle"""
    x=np.asarray(x,float)/s;y=np.asarray(y,float)/s
    u=x*.82+y*.57+.55*np.sin(y*.55+.4)+.25*np.sin(x*.9-1); v=-x*.57+y*.82
    f=.55*np.sin(u*1.05+.5)+.22*np.sin(u*2.3+v*.35+1.2)+.10*np.sin(u*4.1-v*.6)
    f=np.sign(f)*np.abs(f)**.9; r=np.hypot(x,y*.85); k=.22+.78*np.clip((r-flat)/2.6,0,1)**1.4
    return f*k*s*1.05
def satin(s=1,c=(.78,.60,.47),flat=1.6,ext=11,n=700):
    g=np.linspace(-ext*s,ext*s,n); X,Y=np.meshgrid(g,g); Z=H(X,Y,s,flat); V=np.stack([X,Y,Z],-1).reshape(-1,3); I=np.arange(n*n).reshape(n,n)
    F=np.stack([I[:-1,:-1],I[:-1,1:],I[1:,1:],I[1:,:-1]],-1).reshape(-1,4)
    m=mat('satin',c,0,.31,Specular_IOR_Level=.75,Sheen_Weight=.35,Sheen_Roughness=.4,Anisotropic=.6); bump(m,55/s,.05,.01*s,3,(1,9,1)); return obj('satin',V,F,m)
