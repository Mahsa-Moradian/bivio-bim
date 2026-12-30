# The pictures of the tool list (At work, Tools and plugins): one small scene per tool, all with the same camera, light and colours.
# Own 3D geometry, rendered with Blender: no logos, no screenshots, no AI images, so no licence to credit.
# Each scene shows: object the user works on -> what the tool does -> visible result. Blue = data or result, orange = only what the tool changes or finds.
# Run: pip install bpy pillow numpy; python3 scripts/tool-pictures.py NAME   (NAME = `pic` in radar.json) writes tool-pictures/NAME.webp. Nothing else rebuilds them.
# Q=16,376,282 before the command makes a quick small preview (samples, width, height).
import bpy,numpy as np,math,sys
from mathutils import Vector
AZ,EL=math.radians(-45),math.radians(35.264)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
def srgb(h):
    c=[int(h[i:i+2],16)/255 for i in(1,3,5)];return [x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in c]+[1]
def mat(n,h,rough=.55,metal=0,alpha=1,emit=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value=srgb(h);b.inputs["Roughness"].default_value=rough;b.inputs["Metallic"].default_value=metal;b.inputs["Alpha"].default_value=alpha
    if emit:b.inputs["Emission Color"].default_value=srgb(h);b.inputs["Emission Strength"].default_value=emit
    return m
M=dict(white=mat("w","#e6e9eb"),light=mat("l","#c3c9ce"),mid=mat("m","#8f989f",.42),dark=mat("d","#59636b",.4),ghost=mat("gh","#dfe4e8",.6,0,.38),blue=mat("b","#1a56a8",.35),orange=mat("o","#e8641b",.4),glass=mat("g","#1a56a8",.15,0,.16),lamp=mat("lamp","#ffffff",emit=3))
def obj(v,f,m,name="x",bev=0,smooth=35):
    me=bpy.data.meshes.new(name);me.from_pydata([tuple(p) for p in v],[],[tuple(map(int,t)) for t in f]);me.update()
    o=bpy.data.objects.new(name,me);sc.collection.objects.link(o);me.materials.append(M[m])
    bpy.context.view_layer.objects.active=o;o.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.remove_doubles(threshold=1e-4);bpy.ops.mesh.normals_make_consistent()
    bpy.ops.mesh.tris_convert_to_quads(face_threshold=.02,shape_threshold=.02);bpy.ops.object.mode_set(mode='OBJECT')
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(smooth))
    if bev:
        b=o.modifiers.new("b","BEVEL");b.width=bev;b.segments=2;b.limit_method='ANGLE';b.angle_limit=math.radians(40);b.harden_normals=True
    o.select_set(False);return o
def clip(o,lo,hi):
    import bmesh
    bm=bmesh.new();bm.from_mesh(o.data)
    for a in range(3):
        for s,p in((-1,lo[a]),(1,hi[a])):
            if abs(p)>900:continue
            n=[0,0,0];n[a]=s;c=[0,0,0];c[a]=p
            r=bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=c,plane_no=n,clear_outer=True)
            e=[g for g in r['geom_cut'] if isinstance(g,bmesh.types.BMEdge)]
            if e:bmesh.ops.holes_fill(bm,edges=e,sides=0)
    bm.to_mesh(o.data);bm.free()
def box(lo,hi,m,**k):
    v=[(x,y,z) for x in(lo[0],hi[0]) for y in(lo[1],hi[1]) for z in(lo[2],hi[2])]
    return obj(v,[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],m,**k)
def clean(out):
    from PIL import Image
    i=Image.open(out).convert("RGBA");q=np.array(i).astype(float);q[...,3]=np.where(q[...,3]<250,q[...,3]*(.5+.5*np.clip(q[...,:3].max(-1)/110,0,1)),q[...,3]);H_,W_=q.shape[:2];X=np.minimum(np.arange(W_),W_-1-np.arange(W_))/W_;Y=np.minimum(np.arange(H_),H_-1-np.arange(H_))/H_;F=np.clip((X-.01)/.13,0,1)[None,:]*np.clip((Y-.01)/.1,0,1)[:,None];F=F*F*(3-2*F);dk=1-np.clip(q[...,:3].max(-1)/110,0,1);q[...,3]=np.where(q[...,3]<250,q[...,3]*(1-dk*(1-F)),q[...,3]);i=Image.fromarray(q.astype('uint8'));b=Image.new("RGBA",i.size,"white");b.alpha_composite(i);b=b.convert("RGB");b.save(out);return b
def finish(out,ctr,scale,ground,w=940,h=704,spp=64,key=2.3,amb=.62):
    d=Vector((math.cos(EL)*math.sin(AZ),-math.cos(EL)*math.cos(AZ),math.sin(EL)))
    cam=bpy.data.cameras.new("c");cam.type='ORTHO';cam.ortho_scale=scale;cam.clip_end=500
    c=bpy.data.objects.new("c",cam);sc.collection.objects.link(c);c.location=Vector(ctr)+d*120;c.rotation_euler=d.to_track_quat('Z','Y').to_euler();sc.camera=c
    s=bpy.data.lights.new("s","SUN");s.energy=key;s.angle=math.radians(25);so=bpy.data.objects.new("s",s);sc.collection.objects.link(so)
    sd=Vector((math.sin(AZ-1.05)*.75,-math.cos(AZ-1.05)*.75,1.0));so.rotation_euler=sd.to_track_quat('Z','Y').to_euler()
    W=bpy.data.worlds.new("w");sc.world=W;W.use_nodes=True;W.node_tree.nodes["Background"].inputs[0].default_value=(1,1,1,1);W.node_tree.nodes["Background"].inputs[1].default_value=amb
    if ground is not None:
        g=box((ctr[0]-200,ctr[1]-200,ground-.1),(ctr[0]+200,ctr[1]+200,ground),"white");g.is_shadow_catcher=True
    sc.render.engine='CYCLES';sc.cycles.samples=spp;sc.cycles.use_denoising=True;sc.cycles.max_bounces=6
    sc.render.film_transparent=True;sc.view_settings.view_transform='Standard';sc.render.resolution_x=w;sc.render.resolution_y=h
    sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA';sc.render.filepath=out;bpy.ops.render.render(write_still=True)
    clean(out)

import os
SPP,WW,HH=map(int,os.environ.get("Q","48,600,450").split(","))
D=Vector((math.cos(EL)*math.sin(AZ),-math.cos(EL)*math.cos(AZ),math.sin(EL)))      # towards the camera
RT=Vector((0,0,1)).cross(D).normalized();UP=D.cross(RT)
def flat(n,h):
    m=bpy.data.materials.new(n);m.use_nodes=True;t=m.node_tree;t.nodes.clear();e=t.nodes.new("ShaderNodeEmission");e.inputs[0].default_value=srgb(h);o=t.nodes.new("ShaderNodeOutputMaterial");t.links.new(e.outputs[0],o.inputs[0]);M[n]=m
flat("f_orange","#d9560f");flat("f_white","#ffffff");flat("f_navy","#0b1f2a");flat("f_blue","#1a56a8")
def raw(v,f,m,shadow=False):
    me=bpy.data.meshes.new("x");me.from_pydata([tuple(p) for p in v],[],f);o=bpy.data.objects.new("x",me);sc.collection.objects.link(o);me.materials.append(M[m]);o.visible_shadow=shadow;o.visible_diffuse=o.visible_glossy=False;return o
def bill(p,pts,m,off=0):            # flat shape facing the camera
    p=Vector(p)+D*(6+off);v=[p+RT*x+UP*y for x,y in pts];return raw(v,[list(range(len(v)))],m)
circ=lambda r,cx=0,cy=0,n=64:[(cx+r*math.cos(i*2*math.pi/n),cy+r*math.sin(i*2*math.pi/n)) for i in range(n)]
FONT=bpy.data.fonts.load("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf")
def tag(p,t,r=.36,m="f_orange"):    # number tag
    bill(p,circ(r),m)
    c=bpy.data.curves.new("t","FONT");c.body=t;c.font=FONT;c.size=r*(1.55 if len(t)<3 else 1.12);c.align_x="CENTER";c.align_y="CENTER";c.materials.append(M["f_white"])
    o=bpy.data.objects.new("t",c);sc.collection.objects.link(o);o.location=Vector(p)+D*6.05;o.rotation_euler=D.to_track_quat("Z","Y").to_euler();o.visible_shadow=False
def rod(a,b,r,m,shadow=False):
    a,b=Vector(a),Vector(b);d=b-a;bpy.ops.mesh.primitive_cylinder_add(vertices=48,radius=r,depth=d.length,location=(a+b)/2,rotation=d.to_track_quat("Z","Y").to_euler());o=bpy.context.object;o.data.materials.append(M[m]);bpy.ops.object.shade_smooth_by_angle();o.visible_shadow=shadow;return o
def dashed(a,b,r,m,dash=.26,gap=.17):
    a,b=Vector(a),Vector(b);L_=(b-a).length;n=max(1,round((L_+gap)/(dash+gap)));k=(L_+gap)/n;u=(b-a)/L_
    for i in range(n):rod(a+u*(i*k),a+u*(i*k+k-gap),r,m)
def ghost(lo,hi,r=.045,m="f_orange"):   # missing element: the 9 edges seen from the camera
    x0,y0,z0=lo;x1,y1,z1=hi
    for a,b in(((x0,y0,z0),(x1,y0,z0)),((x0,y0,z0),(x0,y1,z0)),((x0,y0,z1),(x1,y0,z1)),((x0,y0,z1),(x0,y1,z1)),((x1,y0,z1),(x1,y1,z1)),((x0,y1,z1),(x1,y1,z1)),((x0,y0,z0),(x0,y0,z1)),((x1,y0,z0),(x1,y0,z1)),((x0,y1,z0),(x0,y1,z1))):dashed(a,b,r,m)
def arrow(a,b,w=.05,h=.2,m="f_navy"):   # flat arrow between two points, seen from the camera
    a,b=Vector(a),Vector(b);d=b-a;x,y=d.dot(RT),d.dot(UP);l=math.hypot(x,y);x/=l;y/=l
    P=lambda s,t:(x*s-y*t,y*s+x*t)
    bill(a,[P(0,-w),P(l-h*1.3,-w),P(l-h*1.3,-h),P(l,0),P(l-h*1.3,h),P(l-h*1.3,w),P(0,w)],m)
def eye(p,s=.6,m="f_navy"):
    n=24;al=lambda k:[(s*k*math.cos(math.pi*i/n),s*k*.62*math.sin(math.pi*i/n)**1.25) for i in range(n+1)]+[(-s*k*math.cos(math.pi*i/n),-s*k*.62*math.sin(math.pi*i/n)**1.25) for i in range(1,n)]
    bill(p,al(1),m);bill(p,[(x*.76,y*.70) for x,y in al(1)],"f_white",.02);bill(p,circ(s*.34),m,.04);bill(p,circ(s*.10,s*.09,s*.10),"f_white",.06)
def room(x,y,h,t=.14):                  # floor and the two back walls
    box((0,0,-t),(x+t,y+t,0),"light",bev=.015);box((x,0,0),(x+t,y+t,h),"white",bev=.015);box((0,y,0),(x,y+t,h),"white",bev=.015)

# ---------- parts
V=Vector
for n,h in(("b0","#123f7d"),("b1","#1a56a8"),("b2","#4a80c6"),("b3","#82abdc"),("b4","#b9d2ee"),("pale","#dde2e6")):M[n]=mat(n,h,.5)
M["concrete"]=mat("concrete","#7f8991",.8)
M["orange"]=mat("orange2","#e2600f",.45,emit=.18);M["blue"]=mat("blue2","#1a56a8",.4,emit=.12)
flat("f_pale","#b9d2ee");flat("f_grey","#8f989f");flat("f_lg","#c3c9ce")
def at(h,z=0,d=0):return V((h/2**.5+d,-h/2**.5+d,z))      # h = left/right on the picture, d = away from the camera
def bx(p,s,m,bev=.02,**k):                                  # box: lower corner, size
    return box(tuple(p),tuple(p[i]+s[i] for i in range(3)),m,bev=bev,**k)
def cb(c,s,m,bev=.02):return bx((c[0]-s[0]/2,c[1]-s[1]/2,c[2]),s,m,bev)   # centred on plan
def ball(p,r,m,sh=True):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=40,ring_count=20,radius=r,location=p);o=bpy.context.object;o.data.materials.append(M[m]);bpy.ops.object.shade_smooth();o.visible_shadow=sh;return o
def fillet(P,r,n=8):
    P=[V(p) for p in P];o=[P[0]]
    for a,b,c in zip(P,P[1:],P[2:]):
        u=(a-b).normalized();w=(c-b).normalized();k=min(r,(a-b).length*.49,(c-b).length*.49);s,e=b+u*k,b+w*k
        for i in range(n+1):
            t=i/n;o.append(s*(1-t)**2+b*2*t*(1-t)+e*t*t)
    return o+[P[-1]]
def tube(P,r,m,fr=0,sh=True):
    P=fillet(P,fr) if fr else [V(p) for p in P];c=bpy.data.curves.new("c","CURVE");c.dimensions="3D";c.bevel_depth=r;c.bevel_resolution=8;c.use_fill_caps=True
    s=c.splines.new("POLY");s.points.add(len(P)-1)
    for q,p in zip(s.points,P):q.co=(*p,1)
    s.use_smooth=True;c.materials.append(M[m]);o=bpy.data.objects.new("c",c);sc.collection.objects.link(o);o.visible_shadow=sh;return o
def ext(pr,a,b,up,m,bev=0):                                 # extrude a 2D profile from a to b
    a,b,up=V(a),V(b),V(up);d=(b-a).normalized();s=d.cross(up).normalized();n=len(pr)
    v=[p+s*x+up*y for p in(a,b) for x,y in pr];f=[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]
    import bmesh
    me=bpy.data.meshes.new("e");me.from_pydata([tuple(q) for q in v],[],f+[tuple(range(n))[::-1],tuple(range(n,2*n))]);o=bpy.data.objects.new("e",me);sc.collection.objects.link(o);me.materials.append(M[m])
    bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free()
    if bev:q=o.modifiers.new("b","BEVEL");q.width=bev;q.segments=2;q.limit_method="ANGLE"
    return o
def ib(a,b,m="mid",h=.5,w=.34,up=(0,0,1),t=.06):            # I section
    H,W,T=h/2,w/2,t/2
    return ext([(-W,-H),(W,-H),(W,-H+t),(T,-H+t),(T,H-t),(W,H-t),(W,H),(-W,H),(-W,H-t),(-T,H-t),(-T,-H+t),(-W,-H+t)],a,b,up,m,.008)
class Pl:                                                   # flat drawing on a surface
    def __init__(s,o,u,v):s.o,s.u,s.v=V(o),V(u).normalized(),V(v).normalized();s.n=s.u.cross(s.v);s.k=0
    def P(s,x,y):return s.o+s.u*x+s.v*y+s.n*(.012+.002*s.k)
    def poly(s,p,m):s.k+=1;return raw([s.P(*q) for q in p],[list(range(len(p)))],m)
    def rect(s,x,y,w,h,m):return s.poly([(x,y),(x+w,y),(x+w,y+h),(x,y+h)],m)
    def line(s,a,b,w,m):
        dx,dy=b[0]-a[0],b[1]-a[1];l=math.hypot(dx,dy);dx,dy=dx/l*w/2,dy/l*w/2
        return s.poly([(a[0]-dx-dy,a[1]-dy+dx),(a[0]-dx+dy,a[1]-dy-dx),(b[0]+dx+dy,b[1]+dy-dx),(b[0]+dx-dy,b[1]+dy+dx)],m)
    def path(s,p,w,m):
        for a,b in zip(p,p[1:]):s.line(a,b,w,m)
    def frame(s,x,y,w,h,t,m):s.path([(x,y),(x+w,y),(x+w,y+h),(x,y+h),(x,y)],t,m)
    def disc(s,x,y,r,m):s.poly(circ(r,x,y,40),m)
    def txt(s,x,y,t,sz,m):
        c=bpy.data.curves.new("t","FONT");c.body=t;c.font=FONT;c.size=sz;c.align_x="CENTER";c.align_y="CENTER";c.materials.append(M[m]);o=bpy.data.objects.new("t",c);sc.collection.objects.link(o)
        from mathutils import Matrix
        s.k+=1;R=Matrix((s.u,s.v,s.n)).transposed().to_4x4();R.translation=s.P(x,y);o.matrix_world=R;o.visible_shadow=False
def sheet(o,w,h,face="y",m="white"):                        # standing sheet; face y = looks to the lower right, x = to the lower left
    o=V(o)
    if face=="y":bx(o,(w,.07,h),m,.01);return Pl(o,(1,0,0),(0,0,1))
    bx(o,(.07,w,h),m,.01);return Pl(o+V((0,w,0)),(0,-1,0),(0,0,1))
def floor(o,w,d,m="white"):o=V(o);bx(o-V((0,0,.07)),(w,d,.07),m,.01);return Pl(o,(1,0,0),(0,1,0))
def wx(x0,x1,y,t,z0,h,m,op=()):                             # wall along x with openings (x, x, z, z)
    x=x0
    for a,b,c,d in sorted(op):
        if a>x:bx((x,y,z0),(a-x,t,h),m,0)
        if c>z0:bx((a,y,z0),(b-a,t,c-z0),m,0)
        if d<z0+h:bx((a,y,d),(b-a,t,z0+h-d),m,0)
        x=b
    if x1>x:bx((x,y,z0),(x1-x,t,h),m,0)
def wy(y0,y1,x,t,z0,h,m,op=()):
    y=y0
    for a,b,c,d in sorted(op):
        if a>y:bx((x,y,z0),(t,a-y,h),m,0)
        if c>z0:bx((x,a,z0),(t,b-a,c-z0),m,0)
        if d<z0+h:bx((x,a,d),(t,b-a,z0+h-d),m,0)
        y=b
    if y1>y:bx((x,y,z0),(t,y1-y,h),m,0)
def flow(h0,h1,z=.5,m="f_navy",d=0,w=.1,hd=.3):arrow(at(h0,z,d),at(h1,z,d),w,hd,m)
def rr(w,h,r,n=8):
    p=[]
    for cx,cy,a in((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        p+=[(cx+r*math.cos(math.radians(a+90*i/n)),cy+r*math.sin(math.radians(a+90*i/n))) for i in range(n+1)]
    return p
def bubble(p,w=1.7,h=1.15,num=None,m="f_navy"):            # request in words: speech bubble
    bill(p,rr(w,h,.26),m);bill(p,[(-w*.28,-h/2+.05),(-w*.05,-h/2+.05),(-w*.32,-h/2-.38)],m)
    if num:
        c=bpy.data.curves.new("t","FONT");c.body=num;c.font=FONT;c.size=h*.95;c.align_x="CENTER";c.align_y="CENTER";c.materials.append(M["f_white"]);o=bpy.data.objects.new("t",c);sc.collection.objects.link(o);o.location=V(p)+D*6.05;o.rotation_euler=D.to_track_quat("Z","Y").to_euler();o.visible_shadow=False
    else:
        for y,l in((.2,.62),(-.14,.42)):bill(p,[(-w*.33,h*y-.07),(-w*.33+w*l,h*y-.07),(-w*.33+w*l,h*y+.07),(-w*.33,h*y+.07)],"f_white",.03)
def ok(p,r=.4,m="f_blue"):
    bill(p,circ(r),m);s=r/.4;bill(p,[(x*s,y*s) for x,y in((-.23,.0),(-.15,.09),(-.06,-.0),(.15,.2),(.23,.11),(-.06,-.18))],"f_white",.03)
def no(p,r=.4,m="f_orange"):
    bill(p,circ(r),m);s=r/.4
    for q in(1,-1):bill(p,[(x*s*q,y*s) for x,y in((-.2,-.13),(-.13,-.2),(.2,.13),(.13,.2))],"f_white",.03+.01*q)
def eyex(p,s=.78):
    eye(p,s);w=.055*s/.78;q=.62*s
    for k,m,o in((1.65,"f_white",.08),(1,"f_navy",.1)):bill(p,[(-q-w*k*.7,-q*.95+w*k*.7),(-q+w*k*.7,-q*.95-w*k*.7),(q+w*k*.7,q*.95-w*k*.7),(q-w*k*.7,q*.95+w*k*.7)],m,o)
def pin(p,s=.6,m="f_blue"):
    bill(p,[(s*.62*math.cos(math.radians(a)),s*1.35+s*.62*math.sin(math.radians(a))) for a in range(-25,206,7)]+[(0,0)],m);bill(p,circ(s*.25,0,s*1.35),"f_white",.03)
def bush(p,r,m="mid"):
    x,y,z=p
    for a,b,c,k in((0,0,.95,1),(.55,.1,.7,.7),(-.5,.2,.7,.72),(.05,-.55,.68,.7)):ball((x+a*r,y+b*r,z+c*r),r*k,m)
def tree(p,h,r,m="mid"):rod(p,V(p)+V((0,0,h)),.06,"dark",True);bush(V(p)+V((0,0,h-.2*r)),r,m)
def terrain(x0,x1,y0,y1,f,m="light",zb=None,th=None,side=None,n=60):
    X=np.linspace(x0,x1,n);Y=np.linspace(y0,y1,n);v=[(x,y,f(x,y)) for y in Y for x in X];F=[(j*n+i,j*n+i+1,(j+1)*n+i+1,(j+1)*n+i) for j in range(n-1) for i in range(n-1)]
    o=raw(v,F,m,True);[setattr(p,"use_smooth",True) for p in o.data.polygons];o.visible_diffuse=True
    for e in([(x,y0) for x in X],[(x0,y) for y in Y],[(x,y1) for x in X],[(x1,y) for y in Y]):
        q=[(x,y,f(x,y)) for x,y in e];b=[(x,y,zb if th is None else z-th) for x,y,z in q];k=len(q);raw(q+b,[(i,i+1,k+i+1,k+i) for i in range(k-1)],side or m,True)
GLASS=[]
def gl(o):GLASS.append(o);return o
def done(out,pad=1.05,ground=0):
    bpy.context.view_layer.update();xs=[];ys=[]
    dg=bpy.context.evaluated_depsgraph_get()
    for o in sc.objects:
        if o.type not in("MESH","CURVE","FONT"):continue
        e=o.evaluated_get(dg);me=e.to_mesh()
        for q in me.vertices:
            w=o.matrix_world@q.co;xs.append(w.dot(RT));ys.append(w.dot(UP))
        e.to_mesh_clear()
    ground=min((o.matrix_world@V(q)).z for o in sc.objects if o.type=='MESH' and o.visible_shadow for q in o.bound_box)-.006;a,b,c,d=min(xs),max(xs),min(ys),max(ys);S=max(b-a,(d-c)*WW/HH)*pad
    A_=None
    if GLASS:                                               # see-through concrete: mix of two clean renders, with and without it
        A_=out[:-4]+'_a.png'
        for o in GLASS:o.hide_render=True
    finish(A_ or out,tuple(RT*(a+b)/2+UP*(c+d)/2),S,ground,WW,HH,SPP)
    if GLASS:
        from PIL import Image
        for o in GLASS:o.hide_render=False
        sc.render.filepath=out;bpy.ops.render.render(write_still=True);b=clean(out);a=np.array(Image.open(A_).convert("RGB")).astype(float);k=np.full(a.shape[:2]+(1,),.62);k[(a[...,0]-a[...,2])>70]=.14          # bars stay clear inside the concrete
        Image.fromarray((np.array(b).astype(float)*k+a*(1-k)).round().astype("uint8")).save(out);os.remove(A_)

# ---------- scenes
F={}
def s(f):F[f.__name__]=f;return f
def nb(x,y,z):return V((x,y,z))
# ---------- approved samples, corrected
@s
def light():
    X,Y=4.8,3.6;room(X,Y,2.35);zc=.8;H=1.62;G=.42;L_=[(1.45,1.8),(3.35,1.8)]
    for a in(.55,2.5):
        cb((a+.87,.95,zc-.13),(1.75,.9,.06),"mid")
        for x in(a+.04,a+1.61):
            for y in(.52,1.28):bx((x,y,0),(.1,.1,zc-.12),"dark",0)
    nx,ny=480,360;gx=G+(np.arange(nx)+.5)/nx*(X-2*G);gy=G+(np.arange(ny)+.5)/ny*(Y-2*G);E=np.zeros((ny,nx))
    for a,b in L_:
        for o in np.linspace(-.7,.7,15):
            d2=(gx[None]-a)**2+(gy[:,None]-b-o)**2+(H-zc)**2;E+=(H-zc)**2/d2**2
    E=(E-E.min())/(E.max()-E.min());lv=np.minimum((E*6).astype(int),5)
    C=np.array([[int(c[i:i+2],16)/255 for i in(1,3,5)]+[1] for c in("#123f7d","#1a56a8","#4a80c6","#82abdc","#b9d2ee","#f3f8fe")])[lv]
    im=bpy.data.images.new("e",nx,ny);im.pixels=C.astype("f").ravel();m=bpy.data.materials.new("cal");m.use_nodes=True;t=m.node_tree;t.nodes.clear();i=t.nodes.new("ShaderNodeTexImage");i.image=im;e=t.nodes.new("ShaderNodeEmission");o=t.nodes.new("ShaderNodeOutputMaterial");t.links.new(i.outputs[0],e.inputs[0]);t.links.new(e.outputs[0],o.inputs[0]);M["cal"]=m
    box((G,G,zc-.06),(X-G,Y-G,zc),"mid");q=raw([(G,G,zc+.004),(X-G,G,zc+.004),(X-G,Y-G,zc+.004),(G,Y-G,zc+.004)],[(0,1,2,3)],"cal");uv=q.data.uv_layers.new()
    for k,c in enumerate(((0,0),(1,0),(1,1),(0,1))):uv.data[k].uv=c
    for a,b in L_:
        bx((a-.13,b-.8,H),(.26,1.6,.12),"mid")
        for y in(b-.6,b+.6):rod((a,y,H+.12),(a,y,2.6),.022,"dark")
@s
def pipe():
    R=.3;z=.45;L_,g=1.55,.5
    for i in range(4):
        a=i*(L_+g);b=a+L_;rod((0,-a,z),(0,-b,z),R,"mid",True);rod((0,-b,z),(0,-b-.008,z),R*.82,"dark",True);rod((0,-a,z),(0,-a-.26,z),R*1.2,"mid",True);c=(a+b)/2+.1
        if i==1:rod((0,-c,z),(0,-c,z+.85),R*.92,"mid",True);rod((0,-c,z+.64),(0,-c,z+.88),R*1.14,"mid",True);rod((0,-c,z+.88),(0,-c,z+.89),R*.86,"dark",True)
        tag((0,-c,z),str(i+1),.42)
@s
def find():
    room(4.5,3.6,2.3)
    for x in(.35,3.15):
        bx((x,2.75,0),(1,.83,1.9),"mid",.03);bx((x+.05,2.7,.08),(.435,.06,1.76),"light",.015);bx((x+.515,2.7,.08),(.435,.06,1.76),"light",.015)
    ghost((1.75,2.72,.03),(2.75,3.56,1.9),.05);e=V((1.1,-.2,.75));eyex(e,.82);v=V((2.1,2.7,.75))-e;arrow(e+v*.34,e+v*.98,.055,.2)
# ---------- architecture
@s
def walls():
    for h,y in((-1.95,1.75),(1.95,.35)):                       # before and after: core and finish move together
        o=at(h)+V((-.95,-1.25,0));floor(o,2.0,2.6,"light");bx(o+V((.05,y,0)),(1.9,.38,1.9),"mid");bx(o+V((.6,y-.17,0)),(1.35,.17,1.9),"orange",.01)
    flow(-.55,.6,.6)
@s
def storeys():
    for z in(0,2.1):bx((0,0,z-.18),(3.2,2.6,.18),"light")
    bx((.7,.1,0),(1.9,.3,3.9),"mid")
    for z in(0,2.1):bx((.67,.07,z),(1.96,.36,.14),"blue",0)
    for z in(0,2.1):
        p=floor((4.6,-2.4,z),2.6,2.1);p.frame(.18,.18,2.24,1.74,.05,"f_grey");p.rect(.75,1.25,1.4,.3,"f_blue");arrow((3.1,-.2,z+.05),(4.7,-1.45,z+.05),.08,.26)
@s
def houseplan():
    o=at(-2.3);x,y=o.x-1.1,o.y-.9;W,DD=2.4,1.9
    wx(x,x+W,y,.12,0,1.35,"light",[(.35+x,.95+x,0,1.0),(1.4+x,2.0+x,.5,1.0)]);wy(y+.12,y+DD-.12,x,.12,0,1.35,"light",[(y+.6,y+1.3,.5,1.0)]);wx(x,x+W,y+DD-.12,.12,0,1.35,"light");wy(y+.12,y+DD-.12,x+W-.12,.12,0,1.35,"light")
    ext([(-DD/2-.15,0),(0,.95),(DD/2+.15,0),(DD/2+.15,.1),(0,1.07),(-DD/2-.15,.1)],(x-.15,y+DD/2,1.33),(x+W+.15,y+DD/2,1.33),(0,0,1),"mid");raw([(x+.005,y,1.35),(x+.005,y+DD,1.35),(x+.005,y+DD/2,2.25)],[(0,1,2)],"light",True)
    flow(-.75,.55,.5);q=at(2.5);p=floor((q.x-1.45,q.y-1.2,.05),2.9,2.4);a,b,c,d=.35,.35,2.2,1.7
    for l in([(a,b),(a+.4,b)],[(a+1,b),(a+c,b)],[(a+c,b),(a+c,b+d)],[(a+c,b+d),(a,b+d)],[(a,b+d),(a,b+1.2)],[(a,b+.6),(a,b)],[(a+1.2,b+d),(a+1.2,b+.75)]):p.path(l,.13,"f_blue")
    p.path([(a,b+.6),(a,b+1.2)],.045,"f_blue");p.path([(a+.4,b),(a+.4,b+.6)],.045,"f_blue");p.path([(a+.4+.6*math.sin(t),b+.6*math.cos(t)) for t in np.linspace(0,math.pi/2,10)],.035,"f_blue")
def frame3(x,y,w,d,n,h,ms="light",mc="mid",z=0):
    for k in range(n+1):bx((x,y,z+k*h),(w,d,.14),ms)
    for k in range(n):
        for a in(.06,w/2-.09,w-.24):
            for b in(.06,d-.24):bx((x+a,y+b,z+k*h+.14),(.18,.18,h-.14),mc,.01)
@s
def agent():
    o=at(-2.1);cb((o.x,o.y,0),(2.5,2.0,2.99),"light",.03);flow(-.6,.6,1.1)
    q=at(2.2);frame3(q.x-1.3,q.y-1.0,2.6,2.1,3,.95,"b3","b1")
@s
def ifc():
    for h,w in((-1.8,.8),(1.8,1.9)):                           # before and after: same wall, the window gets wider by its handles
        o=at(h);x,y=o.x-1.4,o.y;a=x+.45;b=a+w;floor((x-.1,y-.75,0),3.0,1.3,"light");wx(x,x+2.8,y,.3,0,2.5,"light",[(a,b,.75,2.0)])
        for u in(a,b-.12):bx((u,y-.03,.75),(.12,.2,1.25),"orange",0)
        for z in(.75,1.88):bx((a,y-.03,z),(w,.2,.12),"orange",0)
        bx((a+.1,y+.12,.85),(w-.2,.05,1.05),"b3",0)
        for u in(a,b):
            for z in(.75,2.0):ball((u,y-.08,z),.13,"blue")
    flow(-.5,.5,.9)
@s
def finish_():
    X,Y=4.2,3.4;room(X,Y,2.3)
    for i in range(4):
        for j in range(3):
            if i+(2-j)<4 or i>=2:pass
            bx((.04+i*1.04,.04+j*1.12,.0),(1.0,1.08,.07),"orange",.01) if (i+j)>=2 else None
    bx((1.6,Y-.09,.1),(X-1.6-.02,.08,2.2),"orange",.01);bx((X-.09,1.4,.1),(.08,Y-1.4-.1,2.2),"orange",.01)
@s
def carbon():
    bx((-.2,-.2,-.35),(3.8,3.0,.35),"b0");wx(0,3.4,0,.2,0,1.7,"b3",[(.5,1.5,.55,1.3),(2.1,2.9,.55,1.3)]);wy(.2,2.4,0,.2,0,1.7,"b3",[(.8,1.8,.55,1.3)]);wx(0,3.4,2.4,.2,0,1.7,"b2");wy(.2,2.4,3.2,.2,0,1.7,"b2")
    for a,b in((.5,1.0),(2.1,.8)):bx((a,.08,.55),(b,.05,.75),"b4",0)
    bx((.08,.8,.55),(.05,1.0,.75),"b4",0);bx((-.12,-.12,1.7),(3.64,2.84,.24),"b1")
    for k,m in enumerate(("b4","b3","b1","b0")):bx((.35+k*.62,-1.25,-.35),(.5,.5,.3+.28*k),m,.015)
@s
def sun():
    im=0;floor((-1,-1.2,0),5.2,4.4)
    def grad(x,y,w,d,h):
        bx((x+.02,y+.02,0),(w-.04,d-.04,h),"light")
        n=4
        for k in range(5):
            for i in range(n):
                a=k*h/5;bx((x+i*w/n+.02,y,a+.02),(w/n-.04,.04,h/5-.04),["b0","b1","b2","b3","b4"][k],0);bx((x,y+i*d/n+.02,a+.02),(.04,d/n-.04,h/5-.04),["b0","b0","b1","b2","b3"][k],0)
    grad(1.2,.6,2,2,3.0);bx((-.7,-.8,0),(1.1,1.1,1.15),"light")
    p=V((-2.0,.5,3.7));bill(p,circ(.42),"f_grey")
    for i in range(8):
        t=i*math.pi/4;c,q=math.cos(t),math.sin(t);bill(p,[(c*.56-q*.05,q*.56+c*.05),(c*.56+q*.05,q*.56-c*.05),(c*.8+q*.05,q*.8-c*.05),(c*.8-q*.05,q*.8+c*.05)],"f_grey")
# ---------- site and infrastructure
hill=lambda x,y:.75+.42*math.sin(x*.9+.4)*math.cos(y*.8)+.12*x
@s
def site():
    f=lambda x,y:.5+.10*x+.12*math.sin(x*1.1);terrain(0,4.6,0,3.8,f,"light",0)
    n=40;X=np.linspace(0,4.6,n);c=lambda x:1.35+.35*math.sin(x*1.1);raw([(x,c(x)+k,f(x,0)+.025) for k in(-.28,.28) for x in X],[(i,i+1,n+i+1,n+i) for i in range(n-1)],"b1",True).visible_diffuse=True
    for x,y,w,d,h in((.5,2.5,.9,.8,.9),(2.2,2.6,1.2,.75,1.3),(1.6,.12,1.1,.6,.7)):bx((x,y,.3),(w,d,h+f(x,y)-.3),"b3")
    pin((1.75,2.05,f(1.75,2)+.05),.72,"f_navy")
@s
def topo():
    f=lambda x,y:1.0+.25*math.sin(x*1.5+y*.7)
    o=at(-2.15);g=lambda x,y:f(x-o.x,y-o.y);terrain(o.x-1.2,o.x+1.2,o.y-1.2,o.y+1.2,g,"light",None,.03,"dark");flow(-.55,.65,.75)
    q=at(2.4);h=lambda x,y:f(x-q.x,y-q.y);k=lambda x,y:h(x,y)-(.55 if(x-q.x<.15 and y-q.y<.0) else 0);terrain(q.x-1.2,q.x+1.2,q.y-1.2,q.y+1.2,k,"light",.0,None,"orange",161)
@s
def terrain_():
    f=lambda x,y:.9+.4*math.sin(x*1.0+.3)*math.cos(y*.9)+.1*x;terrain(1.9,4.6,0,3.4,lambda x,y:f(x,y),"mid",0)
    for i in range(9):
        for j in range(9):
            x,y=-1.1+i*.36,.12+j*.395
            if x<1.8:ball((x,y,f(x,y)),.075,"blue")
    arrow((-.2,-.75,.35),(1.7,-.75,.35),.1,.3)
@s
def plant():
    floor((-.25,-.25,0),4.9,3.5);bx((0,0,0),(4.4,3.0,.16),"light")
    k=0
    for j,y in enumerate((.65,2.2)):
        for i in range(3):
            x=.75+i*1.45;tree((x,y,.12),.55,.5,"mid");k+=1
            tag((x,y,1.0),"12"[j],.32)
@s
def regress():
    f=lambda x:1.75+1.2*math.sin(x*1.1-.9);floor((-.2,0,0),6.2,3.5,"light");n=70;X=np.linspace(.0,5.7,n)
    def strip(w,z,m):raw([(x,f(x)+k,z) for k in(-w,w) for x in X],[(i,i+1,n+i+1,n+i) for i in range(n-1)],m,False)
    strip(.10,.02,"f_blue")
    for i,x in enumerate(np.linspace(.15,5.5,11)):
        y=f(x)+[.16,-.2,.1,.18,-.15,-.12,.2,-.18,.14,.1,-.16][i];rod((x,y,0),(x,y,.42),.035,"dark",True);ball((x,y,.45),.11,"dark")
@s
def drain():
    ys=(0,-2.9,-5.8);HB=(.75,.45,.15);W_=(1.25,.95,.62)
    for y,h,wz in zip(ys,HB,W_):
        n=40;R,r_=.66,.54;ang=np.radians(np.linspace(-45,135,n));k=n          # back half only: cut open to the viewer
        v=[(q*math.cos(t),y+q*math.sin(t),z) for z in(h-.3,2.5) for q in(R,r_) for t in ang]
        raw(v,[(a+i_,a+i_+1,b+i_+1,b+i_) for a,b in((0,2*k),(k,3*k),(2*k,3*k)) for i_ in range(k-1)]+[(0,k,3*k,2*k),(k-1,2*k-1,4*k-1,3*k-1)],"light",True).visible_diffuse=True
        rod((0,y,h-.38),(0,y,h-.28),R,"light",True);rod((0,y,h-.28),(0,y,wz),r_*.97,"b2",True)
    for i in(0,1):
        a=V((0,ys[i]-.52,W_[i]));b=V((0,ys[i+1]+.52,W_[i+1]+.04));n=24;ang=np.radians(np.linspace(0,180,n))
        raw([(-.4*math.cos(t),p.y,p.z+.06-.42*math.sin(t)) for p in(a,b) for t in ang],[(j,j+1,n+j+1,n+j) for j in range(n-1)],"light",True).visible_diffuse=True
        raw([(-.38,a.y,a.z),(.38,a.y,a.z),(.38,b.y,b.z),(-.38,b.y,b.z)],[(0,1,2,3)],"b1",False)
        e=b-a;arrow(a+e*.2,a+e*.85,.07,.22,"f_white")
@s
def align():
    f=lambda x:1.9+.7*math.sin(x*.8-.4);p=floor((-.2,-.2,0),5.8,4.2,"light");n=60;X=np.linspace(-.1,5.5,n);raw([(x,f(x)+k,.02) for k in(-.42,.42) for x in X],[(i,i+1,n+i+1,n+i) for i in range(n-1)],"dark",True)
    p.k=4;p.path([(x+.2,f(x)+.2) for x in X],.05,"f_white")
    for x,y in((1.0,.35),(3.9,.9)):rod((x,y,0),(x,y,.2),.32,"mid",True);rod((x,y,.2),(x,y,.22),.24,"dark",True)
    tube([(1.0,.35,.08),(3.9,.9,.08)],.09,"mid");bx((3.9,3.1,0),(1.1,.7,.8),"mid");bx((.4,3.0,0),(1.1,.7,.8),"mid")
    for q,t in(((1.0,.35,.9),"1"),((3.9,.9,.9),"2"),((.95,3.3,1.5),"3"),((4.45,3.4,1.5),"4"),((2.6,f(2.6),.15),"5")):tag(q,t,.33)
# ---------- structure
@s
def analytic():
    H=1.9
    for h,c in((-2.05,1.35),(2.05,2.5)):                       # before and after: the column moves, its analytical line with it
        o=at(h)+V((-1.35,0,0));floor(o+V((-.4,-.5,0)),3.4,1.0,"light")
        for x in(0,c):ib(o+V((x,0,0)),o+V((x,0,H)),"mid",.46,.42,(1,0,0),.08)
        ib(o+V((-.24,0,H+.2)),o+V((c+.24,0,H+.2)),"mid",.4,.4,t=.08);P=[o+V(q) for q in((0,0,0),(0,0,H+.2),(c,0,H+.2),(c,0,0))]
        for p,q in zip(P,P[1:]):rod(p+D*3,q+D*3,.055,"f_blue")
        for p in P:bill(p,circ(.14),"f_blue")
    flow(-.62,.42,.45)
def cage(x0,x1,y,z,w,h,ns,m="orange",ml=None,r=.045,ext0=0,ext1=0):
    for yy in(y+.14,y+w-.14):
        for zz in(z+.14,z+h-.14):rod((x0-ext0,yy,zz),(x1+ext1,yy,zz),r*1.15,ml or m,True)
    for x in np.linspace(x0+.08,x1-.08,ns):tube([(x,y+.09,z+.09),(x,y+w-.09,z+.09),(x,y+w-.09,z+h-.09),(x,y+.09,z+h-.09),(x,y+.09,z+.09)],r,m)
@s
def rebar():
    w,h=.95,1.15
    for y,L_,n_,m in((1.35,1.9,4,"dark"),(-1.35,3.5,7,"orange")):   # before and after: a longer beam, the bars follow
        gl(bx((0,y-w/2,0),(L_,w,h),"concrete"));cage(.16,L_-.16,y-w/2+.08,.08,w-.16,h-.16,n_,m,r=.055)
    arrow((.95,.62,.55),(.95,-.72,.55),.11,.32)
@s
def stirrups():
    for k in range(3):
        y=k*1.55;gl(bx((0,y,0),(3.1,.95,1.15),"concrete"));cage(.16,2.94,y+.08,.08,.79,.99,5,r=.055)
@s
def exchange():
    for h in(-1.95,1.95):
        o=at(h);x,y=o.x-.95,o.y
        for a in(0,1.9):ib((x+a,y,0),(x+a,y,2.1),"mid",.34,.3,(1,0,0));cb((x+a,y,0),(.55,.55,.07),"mid")
        ib((x-.17,y,2.28),(x+2.07,y,2.28),"mid",.36,.28);tag((x+.95,y,2.28),"200",.42,"f_blue")
    flow(-.6,.6,1.3);flow(.6,-.6,.8)
@s
def steel():
    xs=(0,2.6,5.2)
    for x in xs:ib((x,0,0),(x,0,2.7),"mid",.42,.36,(1,0,0))
    for a,b in zip(xs,xs[1:]):ib((a+.21,0,2.1),(b-.21,0,2.1),"mid",.5,.3);[bx((q,-.18,1.78),(.05,.36,.64),"dark",0) for q in(a+.21,b-.26)]
    for x,g in zip(xs,(1,1,0)):(ok if g else no)((x,0,2.15),.43)
@s
def stiff():
    ib((0,0,0),(0,0,3.6),"mid",1.1,.95,(1,0,0),.11);ib((.62,0,1.85),(3.3,0,1.85),"mid",1.2,.7,(0,0,1),.11);bx((.55,-.42,1.05),(.09,.84,1.6),"dark",.01)
    for z in(1.25,2.34):bx((-.43,-.47,z),(.86,.41,.1),"orange",.008)
@s
def fabdraw():
    o=at(-2.0);a=V((o.x-1.35,o.y-.2,.55));b=a+V((2.7,0,0));ib(a,b,"mid",.85,.5,t=.08)
    for q in(a,b):bx((q.x-.05,q.y-.3,.02),(.09,.6,1.06),"dark",.01)
    flow(-.5,.5,.6);q=at(2.15);p=sheet((q.x-1.5,q.y,0),3.1,2.5);p.frame(.12,.12,2.86,2.26,.04,"f_grey");p.frame(.5,1.25,2.1,.62,.1,"f_blue");p.path([(.5,1.35),(2.6,1.35)],.07,"f_blue");p.path([(.5,1.77),(2.6,1.77)],.07,"f_blue")
    for x in(.75,2.35):
        for y in(1.48,1.64):p.disc(x,y,.05,"f_blue")
    p.path([(.5,.8),(2.6,.8)],.035,"f_navy");[p.path([(x,.68),(x,.95)],.035,"f_navy") for x in(.5,2.6)];p.rect(1.95,.22,.93,.3,"f_lg")
# ---------- MEP
def duct(x0,x1,y,z,w,h,m,f=True):
    bx((x0,y-w/2,z-h/2),(x1-x0,w,h),m,.012)
    if f:
        for x in(x0-.02,x1-.04):bx((x,y-w/2-.06,z-h/2-.06),(.06,w+.12,h+.12),m,.008)
    raw([(x0-.03,y-w/2+.05,z-h/2+.05),(x0-.03,y+w/2-.05,z-h/2+.05),(x0-.03,y+w/2-.05,z+h/2-.05),(x0-.03,y-w/2+.05,z+h/2-.05)],[(0,1,2,3)],'dark')
@s
def duct_():
    for h,a,t,m in((-1.95,1.25,"400","mid"),(1.95,.8,"250","orange")):   # before and after: the calculated size is applied
        o=at(h);duct(o.x-1.15,o.x+1.15,o.y,.7,a,a*.9,m);tag((o.x+.15,o.y-a/2,.7),t,.46,"f_blue")
    flow(-.5,.62,.55)
@s
def connector():
    floor((-.6,-1.9,0),4.6,3.7);bx((0,0,.12),(3.0,1.5,1.9),"mid",.03);bx((-.02,.1,.3),(.04,1.3,1.5),"light",.01)
    y=0;rod((.85,0,1.15),(.85,-.45,1.15),.42,"light",True);rod((.85,-.45,1.15),(.85,-.5,1.15),.5,"blue",True);rod((.85,-.5,1.15),(.85,-.505,1.15),.38,"dark",True)
    rod((2.3,0,.75),(2.3,-.45,.75),.2,"light",True);rod((2.3,-.45,.75),(2.3,-.5,.75),.27,"blue",True);rod((2.3,-.5,.75),(2.3,-.505,.75),.16,"dark",True)
    for a,b,t in(((.85,-.5,1.15),(.15,-1.25,.1),"250"),((2.3,-.5,.75),(2.6,-1.7,.75),"50")):rod(V(a)+D*3,V(b)+D*3,.035,"f_blue");tag(b,t,.46,"f_blue")
@s
def mepmix():
    bx((-.2,.62,0),(5.2,.16,3.6),"white");duct(0,4.8,.1,2.75,.9,.75,"mid")
    for z in(1.95,1.5):
        rod((0,.25,z),(4.8,.25,z),.16,"light",True);rod((0,.25,z),(-.006,.25,z),.12,"dark",True)
    bx((0,-.02,.75),(4.8,.62,.05),"dark",0);bx((0,-.02,.75),(4.8,.04,.25),"dark",0)
    for y in(.12,.27,.42):rod((-.12,y,.87),(4.8,y,.87),.06,"b1",True)
    tag((3.5,-.35,2.75),"400",.46,"f_blue");tag((1.1,.05,1.72),"50",.42,"f_blue")
@s
def hanger():
    bx((-.2,-.8,2.35),(5.4,1.6,.24),"light");rod((0,0,.85),(5.0,0,.85),.36,"mid",True);rod((0,0,.85),(-.008,0,.85),.28,"dark",True)
    for x in(.7,2.5,4.3):
        rod((x-.09,0,.85),(x+.09,0,.85),.42,"orange",True);rod((x,0,1.2),(x,0,2.35),.055,"orange",True);cb((x,0,2.27),(.34,.34,.08),"orange",0)
@s
def energy():
    c=[["b0","b2"],["b3","b1"],["b4","b3"]];floor((-.25,-.25,0),5.2,3.7)
    for i in range(3):
        for j in range(2):bx((.1+i*1.55,.1+j*1.55,0),(1.45,1.45,1.15),c[i][j],.02)
    t=.1;H=1.35
    for y in(1.55+.0,3.12):bx((0,y,0),(4.75,.1,H),"white",0)
    for x in(1.55,3.1,4.67):bx((x,.02,0),(.1,3.18,H+.012),"white",0)
@s
def bypass():
    r=.17;yr=-4.4
    rod((0,yr,-.35),(0,yr,3.0),.25,"mid",True)                                 # riser
    bx((.42,-1.0,-.35),(.16,2.0,3.1),"white")                                  # wall-hung toilet on its wall
    bx((-.05,-.3,1.15),(.47,.6,.75),"light",.08);ball((-.3,0,1.5),.4,"light");rod((-.3,0,1.6),(-.3,0,1.8),.44,"light",True);rod((-.3,0,1.8),(-.3,0,1.81),.31,"dark",True)
    ib((-.95,-2.7,1.15),(1.45,-2.7,1.15),"dark",.7,.5);ib((1.7,-2.7,-.35),(1.7,-2.7,1.5),"dark",.5,.5,(1,0,0))   # beam on its column
    tube([(.1,0,1.25),(.1,0,.42),(0,yr,.02)],r,"orange",.3)                    # one constant fall from the toilet to the riser
    dashed((-.1,-.5,1.2),(-.1,yr+.3,1.1),.04,"f_navy");no((-.35,-2.7,1.15),.34,"f_navy")
@s
def lightbridge():
    for h,m in((-2.35,"blue"),(2.35,"orange")):
        o=at(h);x,y=o.x-1.25,o.y-1.05;bx((x,y,-.1),(2.6,2.2,.1),"light");bx((x,y+2.1,0),(2.5,.1,1.75),"white");bx((x+2.5,y,0),(.1,2.2,1.75),"white")
        for a in(.4,1.45):
            bx((x+a,y+.45,1.25),(.32,1.2,.12),m,.015)
            for yy in(.65,1.45):rod((x+a+.16,y+yy,1.37),(x+a+.16,y+yy,1.95),.02,"dark")
    flow(-.65,.65,.55)
@s
def cable():
    for i,(r,n,t,k) in enumerate(((.3,1,"4",.15),(.45,3,"10",.155),(.62,3,"25",.215))):
        y=2.7-i*1.6;z=.64;rod((0+1.0,y,z),(3.2,y,z),r,"mid",True)
        for j in range(n):
            a=math.pi/2+j*2*math.pi/3;q=0 if n==1 else r*.5;yy,zz=y+q*math.cos(a),z+q*math.sin(a);rod((.35,yy,zz),(1.0,yy,zz),k,"light",True);rod((0,yy,zz),(.35,yy,zz),k*.62,"orange",True)
        tag((2.2,y,z+.1),t,.4)
@s
def tray():
    floor((-.4,-.9,0),5.6,2.6);bx((-.2,1.35,0),(5.3,.12,3.0),"white");bx((.0,.95,.5),(.95,.4,1.5),"mid",.02);bx((.08,.92,.6),(.79,.05,1.3),"light",.01)
    z=2.45
    bx((0,.55,z),(4.8,.7,.05),"dark",0)
    for y in(.55,1.21):bx((0,y,z),(4.8,.04,.26),"dark",0)
    bx((3.4,-.2,0),(1.3,1.0,.75),"mid",.03);rod((3.4,.3,1.05),(4.7,.3,1.05),.32,"mid",True)
    for k,x in enumerate((.35,.6)):
        yy=.75+k*.22;tube([(x,1.1,1.95),(x,1.1,z+.14),(x,yy,z+.14),(4.05+k*.22,yy,z+.14),(4.05+k*.22,.42,z+.14),(4.05+k*.22,.42,1.2)],.065,"orange",.12)
@s
def oneline():
    o=at(-2.35);frame3(o.x-1.2,o.y-.95,2.4,1.9,3,.95);[bx((o.x-1.0,o.y-1.0,.3+k*.95),(.42,.12,.55),"blue",.01) for k in range(3)]
    flow(-.6,.55,1.1);q=at(2.45);p=sheet((q.x-1.3,q.y,0),2.7,3.0);p.path([(.5,.35),(.5,2.7)],.09,"f_blue")
    for k in range(3):
        y=.6+k*.8;p.path([(.5,y),(1.15,y)],.07,"f_blue");p.path([(1.15,y),(1.45,y+.2)],.07,"f_blue");p.path([(1.5,y),(1.95,y)],.07,"f_blue");p.disc(2.12,y,.2,"f_blue");p.disc(2.12,y,.11,"f_white")
@s
def diagram():
    p=sheet((0,0,0),4.4,3.2);p.path([(.5,2.7),(3.9,2.7)],.07,"f_blue");p.path([(.5,.5),(3.9,.5)],.07,"f_blue")
    def lamp(x,y,m):p.disc(x,y,.34,m);p.disc(x,y,.26,"f_white");[p.path([(x-.18,y-.18*q),(x+.18,y+.18*q)],.06,m) for q in(1,-1)]
    for x in(1.0,2.2,3.4):
        p.path([(x,2.7),(x,2.3)],.07,"f_blue");p.path([(x,2.3),(x+.28,1.92)],.07,"f_blue");p.path([(x,1.85),(x,1.52)],.07,"f_blue");p.path([(x,.85),(x,.5)],.07,"f_blue")
    for x in(1.0,2.2):lamp(x,1.18,"f_blue")
    lamp(3.4,1.18,"f_orange")
# ---------- general
def table(o,w,h,rows,cols,hl=None,m="f_grey"):
    p=sheet(o,w,h);p.rect(.12,h-.5,w-.24,.36,"f_navy");rh=(h-.68)/rows;cw=(w-.24)/cols
    for r in range(rows):
        y=h-.62-(r+1)*rh+rh*.28
        for c in range(cols):p.rect(.12+c*cw+.06,y,cw*(.78 if hl!=c else .25+.62*(1-r/rows)),rh*.46,"f_orange" if hl==c else m)
    return p
@s
def assistant():
    o=at(1.7);table((o.x-1.5,o.y,0),3.3,2.9,5,3,1);bubble(at(-1.95,2.3),2.1,1.4);flow(-1.75,-.1,.75,w=.1)
@s
def mcp():
    o=at(1.35);x,y=o.x-1.5,o.y-1.0;h=2.2;op=[(x+.3+i*1.05,x+.95+i*1.05,0,1.5) for i in range(3)];wx(x,x+3.35,y,.2,0,h,"light",op);wy(y+.2,y+2.2,x,.2,0,h,"light");wx(x+.2,x+3.35,y+2.0,.2,0,h,"light");wy(y+.2,y+2.0,x+3.15,.2,0,h,"light");bx((x-.3,y-.6,-.08),(4,3.1,.08),"white")
    for a,b,c,d in op:bx((a,y+.04,c),(b-a,.1,d-c),"blue",.01)
    bubble(at(-2.25,2.5),1.7,1.35,"3","f_navy");arrow(at(-1.95,1.2),at(-.55,1.0),.1,.3)
@s
def nodes():
    bubble(at(-2.7,2.2),1.8,1.25);flow(-2.35,-1.2,.75)
    q=at(1.5);p=Pl((q.x-1.9,q.y,0),(1,0,0),(0,0,1))
    def nd(x,z,m="orange"):
        o=p.P(x,z);bx((o.x,o.y,o.z),(1.05,.14,.75),m,.05);k=Pl(o+V((0,-.0,0)),(1,0,0),(0,0,1));k.rect(.12,.47,.81,.13,"f_white");k.rect(.12,.2,.5,.11,"f_white")
    a=[(0,1.75),(0,.25),(1.75,1.0),(3.3,1.0)]
    for i,j in((0,2),(1,2),(2,3)):
        s0=p.P(a[i][0]+1.05,a[i][1]+.38)+V((0,.07,0));e0=p.P(a[j][0],a[j][1]+.38)+V((0,.07,0));mx=(s0.x+e0.x)/2;tube([s0,(mx,s0.y,s0.z),(mx,s0.y,e0.z),e0],.05,"f_navy",.2)
    [nd(*z) for z in a]
@s
def sheets():
    for i,t in enumerate(("103","102","101")):
        o=V(((2-i)*1.7,(2-i)*.5,0));p=sheet(o,3.1,2.2);p.frame(.1,.1,2.9,2.0,.04,"f_grey");p.frame(.4,.75,1.15,.95,.08,"f_grey");p.rect(1.95,.1,1.05,.6,"f_orange");p.txt(2.475,.4,t,.42,"f_white")
@s
def tags():
    M["mid"]=M["pale"];M["light"]=M["pale"];M["dark"]=M["pale"];M["white"]=mat("w2","#f1f3f5")
    X,Y=4.6,3.4;room(X,Y,2.3);rod((.2,2.6,1.6),(4.6,2.6,1.6),.24,"pale",True);rod((3.6,.2,.9),(3.6,3.4,.9),.24,"pale",True);bx((.6,.5,0),(1.4,.9,.8),"pale")
    for q,t in(((1.5,2.6,1.6),"1"),((3.6,1.3,.9),"2"),((1.3,.95,.8),"3")):tag(q,t,.5)
@s
def tagcopy():
    floor((-.3,-1.3,0),6.4,1.9);op=[(.4+i*2.0,1.5+i*2.0,0,1.75) for i in range(3)];wx(0,5.9,0,.25,0,2.6,"light",op)
    for a,b,c,d in op:bx((a,.06,c),(b-a,.1,d-c),"mid",.01)
    for i in range(3):tag((.95+i*2,0,1.0),str(i+1),.44,"f_navy" if i==0 else "f_orange")
    n=30
    for k in(1,2):
        a=V((.95,-.0,2.15));b=V((.95+2*k,0,1.7));P=[a.lerp(b,t)+V((0,0,(.75+.35*k)*4*t*(1-t))) for t in np.linspace(0,1,n)];tube([p+D*4 for p in P[:-2]],.05,"f_navy",sh=False);arrow(P[-4],P[-1],.05,.2)
@s
def ifcout():
    for h in(-2.3,2.3):
        o=at(h);x=o.x-1.35;y=o.y;duct(x,x+2.7,y,.55,.85,.65,"mid")
        if h<0:ghost((x+.0,y-.95,.75),(x+2.7,y-.1,1.4),.04)
    no(at(-2.3,2.3),.42);ok(at(2.3,2.0),.42);flow(-.6,.65,.55)
@s
def check():
    bx((0,0,-.16),(4.2,3.0,.16),"light");H=2.3
    for x in(.2,4.0):
        for y in(.2,2.8):cb((x,y,0),(.26,.26,H),"mid")
    for y in(.2,2.8):bx((.07,y-.13,H),(4.06,.26,.45),"mid")
    bx((1.95,.33,H),(.3,2.34,.45),"orange");bx((-.1,.95,H-.12),(4.4,.6,.42),"light")
    c=(2.1,1.2,H+.2)
    R=.85;n=64;v=[(q*math.cos(i*2*math.pi/n),q*math.sin(i*2*math.pi/n)) for q in(R,R*.84) for i in range(n)];P0=V(c)+D*6
    raw([P0+RT*x+UP*y for x,y in v],[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],"f_navy")
    bill(c,[(.55,-.68),(.68,-.55),(1.45,-1.32),(1.32,-1.45)],"f_navy");bill(c,[(.85,-1.02),(1.02,-.85),(1.55,-1.38),(1.38,-1.55)],"f_navy",.02)
def chair(x,y,m):
    for a in(0,.82):
        for b in(0,.82):bx((x+a,y+b,0),(.1,.1,.75),m,.01)
    bx((x-.03,y-.03,.75),(.98,.98,.13),m,.03);bx((x+.82,y-.03,.85),(.13,.98,1.15),m,.03)
@s
def photo():
    o=at(-2.0);p=sheet((o.x-1.1,o.y,0),2.3,2.6);p.rect(.16,.5,1.98,1.94,"f_lg")
    for q in((.62,.62,.13,.6),(1.55,.62,.13,.6),(.62,1.45,.13,.85),(1.55,1.45,.13,.85),(.62,1.62,1.06,.62),(.55,1.18,1.2,.26)):p.rect(*q,"f_navy")
    flow(-.6,.55,.8);q=at(1.6);chair(q.x-.5,q.y-.5,"blue")
n=sys.argv[1];o=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","tool-pictures",n);png=os.path.join(__import__("tempfile").gettempdir(),n+".png")
F[{"finish":"finish_","terrain":"terrain_","duct":"duct_"}.get(n,n)]();done(png)
from PIL import Image
Image.open(png).convert("RGB").resize((528,396),3).save(o+".webp",quality=84,method=6)
