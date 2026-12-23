import os; HERE=os.path.dirname(os.path.abspath(__file__))
import sys,time; from lib import *
def ring_pts(R,n=360): a=np.linspace(0,2*np.pi,n,endpoint=False); return a,np.stack([R*np.cos(a),R*np.sin(a),0*a],1)
MOP=lambda: mop()
def mop():
    m=mat('mop',(.90,.86,.80),0,.16,Coat_Weight=.8,Coat_Roughness=.05,Subsurface_Weight=.25,Subsurface_Radius=(.3,.22,.16),Subsurface_Scale=.15)
    t=m.node_tree;p=t.nodes['Principled BSDF'];n=t.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=2.2;n.inputs['Distortion'].default_value=1.8;r=t.nodes.new('ShaderNodeValToRGB');r.color_ramp.elements[0].color=(.80,.74,.70,1);r.color_ramp.elements[0].position=.3;r.color_ramp.elements[1].color=(.95,.92,.86,1);r.color_ramp.elements[1].position=.7
    t.links.new(n.outputs[0],r.inputs[0]);t.links.new(r.outputs[0],p.inputs['Base Color']);return m
def vring(m,R=.92):
    a,P=ring_pts(R,720); d=np.abs((a-1.5*np.pi+np.pi)%(2*np.pi)-np.pi); w=1.25; k=np.clip(1-d/w,0,1); k=k**1.75; P[:,2]=-.46*k
    f=np.array([1,1,0]); pr=circ(1,28,.058,.082,2.5); pr[:,0]+=np.where(pr[:,0]>0,.012*(1-(pr[:,1]/.082)**2),0)
    o=sweep('v',P,pr,N=P*f,m=m); t=math.atan2(.46,2*R); o.matrix_world=Matrix.Rotation(-t,4,'X'); drop(o); return o
def drop(*os,z=0):
    bpy.context.view_layer.update(); lo=min((o.matrix_world@v.co).z for o in os for v in o.data.vertices)
    for o in os: o.matrix_world=Matrix.Translation((0,0,z-lo))@o.matrix_world
def setting(w,h,m,stone,depth=.16,wall=.045):  # bezel + cabochon, facing +z
    o=pear(w+wall,h+wall); n=outline_n(o); P=np.c_[o,np.zeros(len(o))]; pr=np.array([(-wall/2,-depth),(wall/2,-depth),(wall*.62,-depth*.3),(wall*.5,depth*.25),(wall*.15,depth*.42),(-wall*.35,depth*.38),(-wall/2,0)])
    b=sweep('bez',P,pr,N=np.c_[n,np.zeros(len(n))],m=m); back=obj('bk',[(*q,-depth*.9) for q in o],[tuple(range(len(o)))],m)
    c=cab(w,h,min(w,h)*.36,stone); c.matrix_world=Matrix.Translation((0,0,depth*.12)); bpy.context.view_layer.update(); return [b,back,c]
def pearring(m,st,R=.9):
    a,P=ring_pts(R,480); d=np.abs((a-1.5*np.pi+np.pi)%(2*np.pi)-np.pi); sc=1+.25*np.clip(1-d/.8,0,1)
    band=sweep('band',P,circ(1,24,.062,.085,2.3),N=P,scale=sc,m=m); s=setting(.62,.90,m,st,.13,.042)
    group(s,Matrix.Translation((0,-R-.12,0))@Matrix.Rotation(math.pi/2,4,'X')); return [band]+s
def bangle(m,R=3.0):
    a,P=ring_pts(R,720); w=.5; y=np.linspace(-1,1,61); prof=[]
    for t in y: u=(t*1.5+1.5)%1 if t<1 else 1; prof.append((.05+.035*(1-(2*u-1)**6),t*w))
    prof=np.array(prof+[(-.03,w),(-.03,-w)]); b=sweep('b',P,prof,N=P,m=m); os=[b]
    # hinge barrel on top (at +x before standing up)
    for z0,z1,r in ((-.62,-.2,.12),(-.19,.19,.128),(.2,.62,.12)):
        L=np.linspace(z0,z1,40); e=np.minimum(L-z0,z1-L); s=r*np.clip(.75+e/.05*.25,.75,1); os.append(sweep('h',np.stack([0*L+R+.1,0*L,L],1),circ(1,28),N=np.tile([1.,0,0],(40,1)),closed=False,scale=s,m=m))
    os.append(ball((R+.1,0,-.70),.135,m)); return os
def rock(seed=3,R=3.6,h=3.2):
    rng=np.random.default_rng(seed); bm=bmesh.new()
    for i in range(26):
        a=rng.uniform(0,2*np.pi); z=rng.uniform(-h,0); r=R*(1+.10*rng.normal())*(1-.10*(-z/h)); bm.verts.new((r*math.cos(a)*1.08,r*math.sin(a)*.95,z))
    for i in range(13): a=i/13*2*np.pi; r=R*(.93+.07*rng.normal()); bm.verts.new((r*math.cos(a)*1.05,r*math.sin(a)*.92,0))
    r=bmesh.ops.convex_hull(bm,input=bm.verts[:]); bmesh.ops.delete(bm,geom=[g for g in r['geom_interior'] if isinstance(g,bmesh.types.BMVert)],context='VERTS'); bmesh.ops.dissolve_limit(bm,angle_limit=.03,verts=bm.verts,edges=bm.edges); bmesh.ops.bevel(bm,geom=bm.edges[:],offset=.05,segments=2,affect='EDGES'); bmesh.ops.triangulate(bm,faces=bm.faces[:]); 
    for _ in range(5): bmesh.ops.subdivide_edges(bm,edges=[e for e in bm.edges if e.calc_length()>.11],cuts=1); bmesh.ops.triangulate(bm,faces=bm.faces[:])
    bm.normal_update(); mv=[]
    for v in bm.verts:
        p=v.co; side=min(1,max(0,-p.z/.25)); q=noise.fractal(p*1.3,1,2.1,6)*.16+noise.fractal(p*5,1,2,4)*.035; mv.append(v.normal*q*(side*.95+.05)*(1 if side>0 else .4))
    for v,d in zip(bm.verts,mv): v.co+=d
    me=bpy.data.meshes.new('rock'); bm.to_mesh(me); bm.free(); m=bump(mat('rock',(.86,.80,.73),0,.9),14,.35,.03,8); me.materials.append(m); me.polygons.foreach_set('use_smooth',[True]*len(me.polygons)); o=bpy.data.objects.new('rock',me); bpy.context.collection.objects.link(o); return o
def loop(rx,ry,z,n=600,wob=.05):
    a=np.linspace(0,2*np.pi,n); r=1+wob*np.sin(2*a+.6)+wob*.6*np.sin(3*a); return np.stack([rx*r*np.cos(a),ry*r*np.sin(a),0*a+z],1)
def lobster(m,p,ang,s=1):
    a=np.linspace(-2.6,2.6,60); P=np.stack([.52*np.cos(a)*1.0,.2*np.sin(a)*(1-.15*np.cos(a)),0*a],1); w=.075*(1+.55*np.exp(-((a-0)/.8)**2)); o=sweep('lob',P,circ(1,20,1,1.15),N=np.stack([np.cos(a),np.sin(a),0*a],1),closed=False,scale=w,m=m)
    b=ball((-.5,0,0),.085,m); M=Matrix.Translation(p)@Matrix.Rotation(ang,4,'Z')@Matrix.Scale(s,4); group([o,b],M); return [o,b]
def hoop(m,R=.86):
    a=np.linspace(-.04*np.pi,1.86*np.pi,300)+np.pi/2+.12; P=np.stack([R*np.cos(a),0*a,R*np.sin(a)],1); t=np.linspace(0,1,300); s=.06+.115*np.sin(np.pi*np.clip(t,0,1))**1.5
    h=sweep('hoop',P-np.stack([np.cos(a)*(s-.06)*.55,0*a,np.sin(a)*(s-.06)*.55],1)*1,circ(1,36,1,1.25,2.2),N=np.stack([np.cos(a),0*a,np.sin(a)],1),closed=False,scale=s,m=m)
    p=np.array([[R*math.cos(a[0]),0,R*math.sin(a[0])],[R*math.cos(a[-1]),0,R*math.sin(a[-1])]]); post=sweep('post',np.linspace(p[0],p[1],12),circ(.028,12),N=np.tile([0.,1,0],(12,1)),closed=False,m=m); return [h,post]
def drops(m,st):  # one lever-back pear earring, lying face up, hanging along -y
    s=setting(.95,1.45,m,st,.14,.07); r=.05
    e=sweep('eye',np.stack([.1*np.cos(np.linspace(0,2*np.pi,40,endpoint=False)),.88+.1*np.sin(np.linspace(0,2*np.pi,40,endpoint=False)),0*np.arange(40.)],1),circ(.032,12),m=m)
    a=np.linspace(-.42*np.pi,1.32*np.pi,120); w=sweep('wire',np.stack([.36*np.cos(a)*.92+.02,1.62+.47*np.sin(a),0*a+.02],1),circ(1,16),N=np.stack([np.cos(a),np.sin(a),0*a],1),closed=False,scale=.036+.028*np.exp(-((a-a[0])/.7)**2),m=m)
    k=np.linspace(0,1,40); lv=sweep('lever',np.stack([-.20-.13*np.sin(k*np.pi)+.27*k,1.20+0*k+.02-.19*k,0*k+.03],1),circ(.034,14),closed=False,m=m); b=ball((.03,1.02,.0),.075,m); return s+[e,w,lv,b]
# ------------------------------------------------------------------ scenes
def S_vring():
    cyc(.33); studio(.33); vring(gold(.10)).matrix_world  # noqa
    o=bpy.data.objects['v']; o.matrix_world=Matrix.Rotation(-.32,4,'Z')@o.matrix_world
    cam((0,-8.0,3.9),(0,.02,.24),95,(0,-.75,.2),7)
def S_pearring():
    cyc(.33); studio(.33); g=pearring(gold(.10),mop()); group(g,Matrix.Rotation(-.38,4,'Z')@Matrix.Rotation(-.20,4,'X')); drop(*g); cam((0,-8.0,3.3),(.02,-.1,.40),95,(-.3,-1,.4),7)
def S_bangle():
    cyc(1); studio(1); m=gold(.24); m.node_tree.nodes['Principled BSDF'].inputs['Anisotropic'].default_value=.5
    g=bangle(m); M=Matrix.Rotation(math.radians(-58),4,'Z')@Matrix.Rotation(math.pi/2,4,'X')@Matrix.Rotation(math.radians(78),4,'Z'); group(g,M); drop(*g)
    bpy.context.view_layer.update(); top=np.array(g[-1].matrix_world.translation)+np.array([0,0,2.98+.085-2.98]); g2=gold(.12); L=link(.26,.17,.024,g2,n=36)
    p0=np.array(g[-1].matrix_world.translation); lift=np.array([0,0,0]); t=np.linspace(0,1,80); d=np.array(M.to_3x3()@Vector((-.35,.42,.55))); 
    p1=p0+d; P=np.stack([p0[i]+(p1[i]-p0[i])*t for i in range(3)],1); P[:,2]-=1.15*4*t*(1-t)*.9; chain(P,[(L,.26)],.096)
    cam((0,-27,7.5),(0,0,2.95),88,(0,-1,3),8)
def S_links():
    cyc(1); studio(1); g=gold(.11); a=link(1.32,.66,.09,g); b=link(.70,.52,.09,g); path=loop(2.45,2.85,.30); chain(path[:],[(a,1.32),(b,.70),(b,.70),(b,.70)],.36,closed=True,rolls=(.42,-1.05,.55,-1.05)); 
    near=min((o for o in bpy.data.objects if o.data is a.data and o.name.startswith('i')),key=lambda o:(o.matrix_world.translation-Vector((.2,-2.9,.3))).length)
    M=near.matrix_world.copy(); bpy.data.objects.remove(near); t=M.to_3x3()@Vector((1,0,0)); lobster(g,M.translation,math.atan2(t.y,t.x)+(math.pi if t.x<0 else 0),1.18); cam((0,-17,21),(0,-.02,.2),96,(0,-1,.2),11)
def S_figaro():
    cyc(1,back=22); studio(1); rk=rock(); g=gold(.13); a=link(.66,.50,.085,g); b=link(1.15,.50,.085,g); z=.24
    path=loop(2.2,2.15,z,wob=.035); chain(path,[(b,1.15),(a,.66),(a,.66),(a,.66)],.34,closed=True,rolls=(.45,-1.0,.65,-1.0))
    for o in bpy.data.objects:
        if o.name.startswith(('rock','i')): o.matrix_world=Matrix.Translation((0,0,2.9))@o.matrix_world
    cam((0,-17,19),(0,.0,2.05),86,(0,-1,3),9)
def S_pendant():
    satin(1,flat=1.5); studio(1,.92); g=gold(.10); am=mat('am',(.36,.12,.56),0,0,Transmission_Weight=1,IOR=1.6)
    o=pear(1.25,1.75,16); st=gem(o,.32,.72,am); out=pear(1.33,1.83); n=outline_n(out); bz=sweep('bz',np.c_[out,0*out[:,0]-.12],np.array([(-.03,-.10),(.045,-.10),(.045,.06),(.0,.10),(-.03,.06)]),N=np.c_[n,0*n[:,0]],m=g); os=[st,bz]
    for i in (0,14,33,48,63,82):
        p=out[i%96]; q=p*.90; os.append(sweep('claw',np.array([(*(p*1.03),-.2),(*(p*1.04),.02),(*(p*.99),.12),(*q,.165)]),circ(.055,14),N=np.tile([0.13,.2,.97],(4,1)),closed=False,m=g)); os.append(ball((*q,.165),.056,g))
    a=np.linspace(0,2*np.pi,60,endpoint=False); os.append(sweep('eye',np.stack([.11*np.cos(a),1.02+.11*np.sin(a),0*a-.02],1),circ(.035,12),m=g)); bl=sweep('bail',np.stack([0*a,1.33+.27*np.cos(a),.17*np.sin(a)+.02],1),circ(1,20,.03,.12,3),m=g); os.append(bl)
    C=Vector((-.35,-1.15,0)); rot=-.22; group(os,Matrix.Translation((C.x,C.y,float(H(C.x,C.y))+.62))@Matrix.Rotation(rot,4,'Z')@Matrix.Rotation(.14,4,'X'))
    c0=np.array(C)[:2]+np.array([-math.sin(rot)*1.42,math.cos(rot)*1.42]); l=link(.21,.15,.021,g,n=32)
    for sgn in (-1,1):
        t=np.linspace(0,1,500); x=c0[0]+(sgn*(.05+1.5*t**1.25)+ .25*np.sin(t*4)*t); y=c0[1]+7.5*t; z=H(x,y)+.10; z[:60]=np.maximum(z[:60],np.linspace(float(H(*c0))+.72,z[60],60)); chain(np.stack([x,y,z],1),[(l,.21)],.084)
    cam((0,-10.5,17),(-.1,.15,.2),85,(C.x,C.y,.7),9)
def S_drops():
    satin(1,flat=1.7); studio(1,.92); g=gold(.10); st=mop()
    for x,y,r in ((-1.02,-.55,.20),(1.0,-.15,-.16)):
        os=drops(g,st); group(os,Matrix.Translation((x,y,float(H(x,y))+.36))@Matrix.Rotation(r,4,'Z')@Matrix.Rotation(-.05,4,'X')@Matrix.Scale(1.12,4))
    cam((0,-9,17),(0,.15,.2),86,(0,-.4,.4),9)
def S_hoops():
    cyc(.4); studio(.4); g=gold(.09); c=bump(mat('plinth',(.84,.76,.67),0,.85),20,.18,.01,8)
    bpy.ops.mesh.primitive_cylinder_add(vertices=160,radius=1.75,depth=.7,location=(0,.2,.35)); p=bpy.context.object; p.data.materials.append(c); b=p.modifiers.new('b','BEVEL'); b.width=.035; b.segments=4; b.limit_method='ANGLE'
    h=hoop(g); group(h,Matrix.Rotation(-.55,4,'Z')); drop(*h,z=.7); group(h,Matrix.Translation((-.66,.55,0)))
    k=hoop(g); group(k,Matrix.Rotation(.75,4,'Z')@Matrix.Rotation(math.radians(80),4,'X')); drop(*k,z=.7); group(k,Matrix.Translation((.55,-.55,0)))
    cam((0,-10.5,4.6),(0,0,1.0),84,(-.3,-.2,1.1),7)
def dark_set():
    c=cyc(.6,(.016,.010,.008),back=18); p=c.data.materials[0].node_tree.nodes['Principled BSDF']; p.inputs['Roughness'].default_value=.24; p.inputs['Specular IOR Level'].default_value=.6
    area((-3.2,3.2,4.2),(0,0,.2),2.6,230,(1,.86,.68)); area((4,-.5,3),(0,0,.4),.9,110,(1,.90,.78),sy=4.5); area((-3,-5.5,3.6),(0,0,.5),2.4,120,(1,.92,.84)); area((0,7,1.2),(0,10,3.2),3,60,(1,.62,.36))
def S_offer():
    dark_set(); g=gold(.09); r=pearring(g,mop()); group(r,Matrix.Rotation(.36,4,'Z')@Matrix.Rotation(-.20,4,'X')); drop(*r); group(r,Matrix.Translation((-.35,-.55,0)))
    h=hoop(g); group(h,Matrix.Rotation(.55,4,'Z')); drop(*h); group(h,Matrix.Translation((-1.85,.7,0))); cam((0,-9.5,3.5),(.25,0,.52),57,(-.4,-1.6,.5),5)
def S_visit():
    dark_set(); g=gold(.09); h=hoop(g); group(h,Matrix.Rotation(-.5,4,'Z')); drop(*h); group(h,Matrix.Translation((-.75,.85,0))); r=pearring(g,mop()); group(r,Matrix.Rotation(-.35,4,'Z')@Matrix.Rotation(-.20,4,'X')); drop(*r); group(r,Matrix.Translation((.5,-.65,0)))
    cam((0,-9.5,3.7),(-.1,0,.62),66,(.3,-1.6,.5),5)
SZ={'offer':(1800,984),'visit':(1300,1500)}
if __name__=='__main__':
    q=float(sys.argv[1]); spp=int(sys.argv[2])
    for n in sys.argv[3:]:
        t=time.time(); w,h=SZ.get(n,(1120,1400)); s=reset(int(w*q),int(h*q),spp,n in SZ); globals()['S_'+n](); s.render.filepath=f'{HERE}/out/{n}.png'; bpy.ops.render.render(write_still=True); print('##',n,round(time.time()-t,1),flush=True)
