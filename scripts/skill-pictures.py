# The pictures of the skills in My plan: one small scene per skill, showing what the visitor has made at the end.
# Same parts, camera, light and colours as the tool pictures (scripts/tool-pictures.py, rules in docs/tool-pictures.md).
# Run: python3 scripts/skill-pictures.py NAME [NAME ...]   writes skill-pictures/NAME.webp. Q=16,376,282 before it makes a quick preview.
import os,sys,subprocess
HERE=os.path.dirname(os.path.abspath(__file__))
if len(sys.argv)>2:
    sys.exit(max(subprocess.call([sys.executable,__file__,n]) for n in sys.argv[1:]))
exec(open(os.path.join(HERE,"tool-pictures.py")).read().split("\nn=sys.argv[1]")[0])
F={}
def pawn(x,y,m,k=1):                                        # a person in a role
    ext([(-.34*k,0),(.34*k,0),(.2*k,1.0*k),(-.2*k,1.0*k)],(x,y-.16*k,0),(x,y+.16*k,0),(0,0,1),m,.05);ball((x,y,1.28*k),.25*k,m)
def doc(o,w=1.9,h=2.5,head="f_navy",n=5,m="f_lg",face="y"):  # a page with a heading and lines
    p=sheet(o,w,h,face);p.rect(.16,h-.55,w-.32,.34,head)
    for i in range(n):p.rect(.16,h-.95-i*.36,(w-.32)*(.95 if i%3 else .7),.13,m)
    return p
def house(x,y,m="light",k=1,win="b3"):
    wx(x,x+3.2,y,.16,0,1.6,m,[(x+.35,x+1.0,0,1.25),(x+1.6,x+2.7,.55,1.25)]);wy(y+.16,y+2.4,x,.16,0,1.6,m,[(y+.8,y+1.7,.55,1.25)]);wx(x,x+3.2,y+2.4,.16,0,1.6,m);wy(y+.16,y+2.4,x+3.04,.16,0,1.6,m)
    bx((x+1.6,y+.06,.55),(1.1,.05,.7),win,0);bx((x+.06,y+.8,.55),(.05,.9,.7),win,0)
def plan(p,a,b,k=1,m="f_blue",t=.1):                        # a small floor plan
    c,d=2.2*k,1.6*k
    for l in([(a,b),(a+.35*k,b)],[(a+.9*k,b),(a+c,b),(a+c,b+d),(a,b+d),(a,b)],[(a+1.2*k,b+d),(a+1.2*k,b+.7*k)]):p.path(l,t,m)
    p.path([(a+.35*k+.55*k*math.sin(u),b+.55*k*math.cos(u)) for u in np.linspace(0,math.pi/2,10)],t*.4,m);p.path([(a+.35*k,b),(a+.35*k,b+.55*k)],t*.5,m)
def diff(p,x,y,s,m="f_blue"):                               # air terminal on a drawing
    p.frame(x-s/2,y-s/2,s,s,.05,m);p.path([(x-s/2,y-s/2),(x+s/2,y+s/2)],.04,m);p.path([(x-s/2,y+s/2),(x+s/2,y-s/2)],.04,m)
def route(p,x0,y0,k=1,m="f_orange",t=.24):
    p.path([(x0,y0),(x0+3.0*k,y0)],t*k,m)
    for a,b in((.9,.85),(2.2,.85),(1.55,-.85)):p.path([(x0+a*k,y0),(x0+a*k,y0+b*k)],t*.6*k,m);diff(p,x0+a*k,y0+(b+.22*(1 if b>0 else -1))*k,.42*k,m)
# ---------- modelling
@s
def revit_arc():
    bx((-.3,-.3,-.16),(3.9,3.2,.16),"white");house(0,0);bx((.35,.05,0),(.65,.08,1.25),"blue",.01);bx((1.45,1.1,0),(.12,1.3,1.6),"light",0);bx((1.57,1.1,0),(1.47,.12,1.6),"light",0)
@s
def revit_str():
    bx((-.35,-.35,-.1),(4.1,3.3,.1),"white")
    for x in(.15,1.7,3.25):
        for y in(.15,2.45):cb((x,y,0),(.62,.62,.22),"mid");cb((x,y,.22),(.26,.26,1.5),"concrete")
    for y in(.15,2.45):bx((.02,y-.13,1.72),(3.36,.26,.36),"blue" if y<1 else "concrete")
    for x in(.15,1.7,3.25):bx((x-.13,.28,1.72),(.26,2.04,.36),"concrete")
@s
def revitmep():
    bx((0,0,.1),(1.5,1.3,1.5),"mid",.03);bx((.15,-.03,.3),(.55,.04,1.1),"light",.01);bx((.8,-.03,.3),(.55,.04,1.1),"light",.01)
    duct(1.55,5.6,.65,1.15,.8,.6,"blue")
    for x in(2.6,4.5):bx((x-.25,-1.0,.95),(.5,1.25,.4),"blue",.01);bx((x-.42,-1.42,.55),(.84,.84,.1),"light",.01);bx((x-.25,-1.25,.65),(.5,.5,.7),"blue",.01)
@s
def hvacread():
    p=sheet((0,0,0),4.8,3.5);p.frame(.14,.14,4.52,3.22,.04,"f_grey");p.frame(.45,.45,3.9,2.6,.07,"f_grey");p.path([(1.9,.45),(1.9,1.1)],.06,"f_grey");p.path([(3.1,3.05),(3.1,2.4)],.06,"f_grey");route(p,.75,1.72)
    for x,y,t in((.95,1.72,"1"),(2.3,.35,"2"),(3.95,2.3,"3")):tag(p.P(x,y),t,.3,"f_navy")
@s
def mepread():                                              # the drawing of any other system: one thin line with its branches, and the legend
    p=sheet((0,0,0),4.8,3.5);p.frame(.14,.14,4.52,3.22,.04,"f_grey");p.frame(.45,.45,2.8,2.6,.07,"f_grey");p.path([(1.5,.45),(1.5,1.0)],.06,"f_grey");p.path([(2.3,3.05),(2.3,2.45)],.06,"f_grey")
    p.path([(.45,1.72),(3.0,1.72)],.1,"f_orange")
    for x,y in((.95,2.6),(1.75,.9),(2.65,2.6)):p.path([(x,1.72),(x,y)],.08,"f_orange");p.disc(x,y,.17,"f_orange");p.disc(x,y,.09,"f_white")
    for i in range(4):p.disc(3.62,2.75-i*.5,.1,"f_orange" if i<2 else "f_navy");p.rect(3.85,2.69-i*.5,.62 if i%2 else .5,.12,"f_lg")
    for x,y,t in((.8,1.72,"1"),(1.75,1.3,"2"),(3.62,2.75,"3")):tag(p.P(x,y),t,.28,"f_navy")
@s
def mepdocs():
    o=at(-2.1);x=o.x-1.3;duct(x,x+2.5,o.y,.9,.8,.6,"blue")
    for a in(.7,1.8):bx((x+a-.2,o.y-1.1,.75),(.4,.75,.3),"blue",.01)
    flow(-.55,.5,.75);q=at(2.3);p=sheet((q.x-1.75,q.y,0),3.6,2.7);p.frame(.1,.1,3.4,2.5,.04,"f_grey");route(p,.4,1.65,.62,"f_blue",.3)
    for r in range(4):
        for c in range(3):p.rect(2.5+c*.3,1.95-r*.2,.24,.1,"f_navy" if r==0 else "f_lg")
    p.rect(2.5,.25,.85,.4,"f_lg");p.path([(.4,.55),(2.25,.55)],.035,"f_navy");[p.path([(u,.45),(u,.65)],.035,"f_navy") for u in(.4,2.25)]
@s
def share():
    W,DD=3.6,2.6
    for k,z in enumerate((0,1.75,3.5)):
        bx((0,0,z-.08),(W,DD,.08),"white",.01)
        for a,b in((0.06,.06),(W-.06,.06),(.06,DD-.06)):
            if k<2:dashed((a,b,z),(a,b,z+1.66),.028,"f_navy",.16,.12)
    for x in(.4,1.8,3.2):
        for y in(.4,2.2):cb((x,y,0),(.22,.22,.75),"mid")
    for y in(.4,2.2):bx((.29,y-.11,.75),(3.02,.22,.2),"mid",.01)
    z=1.75;wx(.3,3.3,.3,.12,z,.8,"light",[(.7,1.2,z,z+.65)]);wy(.42,2.3,.3,.12,z,.8,"light");wx(.3,3.3,2.2,.12,z,.8,"light");wy(.42,2.2,3.18,.12,z,.8,"light");bx((1.8,.42,z),(.1,1.78,.8),"light",0)
    z=3.5;bx((.4,1.05,z+.2),(2.9,.45,.35),"blue",.01);[bx((x,.45,z+.25),(.25,.6,.25),"blue",.01) for x in(.9,2.3)]
@s
def arcdocs():
    for i in range(3):
        o=V(((2-i)*1.5,(2-i)*.9,0));p=sheet(o,3.3,2.4);p.frame(.1,.1,3.1,2.2,.04,"f_grey");p.rect(2.3,.18,.8,.35,"f_navy")
        if i==2:plan(p,.4,.5,.82)
        else:p.path([(.4,.6),(2.1,.6)],.07,"f_blue");p.path([(.5,.6),(.5,1.6),(1.2,2.0),(1.95,1.6),(1.95,.6)],.07,"f_blue")
@s
def arcfam():
    bx((-.3,-.6,-.08),(7.0,1.4,.08),"white");x=.1
    for w,t in((.8,"80"),(1.2,"120"),(1.9,"190")):
        bx((x,0,0),(.1,.24,2.15),"orange",0);bx((x+w+.1,0,0),(.1,.24,2.15),"orange",0);bx((x,0,2.15),(w+.2,.24,.1),"orange",0);n=2 if w>1.5 else 1
        for i in range(n):bx((x+.1+i*w/n+.01,.06,0),(w/n-.02,.1,2.13),"b3",.01);ball((x+.1+(w/n-.14 if i==0 else w/n+.14),.02,1.0),.06,"dark")
        tag((x+w/2+.1,0,1.45),t,.36,"f_blue");x+=w+1.0
@s
def strdocs():
    o=at(-2.2);x=o.x-1.35;y=o.y-.45;gl(bx((x,y,0),(2.6,.9,1.1),"concrete"));cage(x+.14,x+2.46,y+.08,.08,.74,.94,6,r=.05)
    flow(-.6,.45,.6);q=at(2.3);p=sheet((q.x-1.7,q.y,0),3.5,2.6);p.frame(.1,.1,3.3,2.4,.04,"f_grey");p.frame(.4,1.45,2.7,.6,.06,"f_navy")
    for y_ in(1.56,1.94):p.path([(.5,y_),(3.0,y_)],.05,"f_orange")
    for k in range(9):p.path([(.55+k*.3,1.56),(.55+k*.3,1.94)],.035,"f_orange")
    for r in range(4):p.rect(.4,1.05-r*.2,1.5,.09,"f_navy" if r==0 else "f_lg")
    p.rect(2.3,.3,.85,.6,"f_lg")
@s
def tekla():
    ib((0,0,0),(0,0,3.5),"mid",1.0,.9,(1,0,0),.1);ib((.58,0,1.9),(3.4,0,1.9),"blue",1.05,.65,(0,0,1),.1);bx((.5,-.42,1.15),(.09,.84,1.5),"dark",.01)
    for z in(1.3,1.62,2.18,2.5):
        for y in(-.3,.3):rod((.58,y,z),(.68,y,z),.07,"orange",True)
    bx((1.5,-.06,1.55),(.02,.02,.02),"dark",0)
@s
def mepparams():
    o=at(-2.1);bx((o.x-.9,o.y-.6,.05),(1.8,1.3,1.6),"mid",.03);bx((o.x-.75,o.y-.64,.25),(.7,.05,1.2),"light",.01);bx((o.x+.05,o.y-.64,.25),(.7,.05,1.2),"light",.01);rod((o.x+.3,o.y,1.65),(o.x+.3,o.y,2.2),.3,"blue",True)
    flow(-.65,.4,.75);q=at(2.1);p=table((q.x-1.6,q.y,0),3.4,2.8,5,3,None,"f_lg")
    for r,c in((1,2),(3,1)):
        y=2.8-.62-(r+1)*.424+.12;p.frame(.12+c*1.053+.06,y-.02,.82,.24,.05,"f_orange");p.rect(.12+c*1.053+.11,y+.03,.72,.14,"f_white")
@s
def mepopenings():
    wx(0,4.2,0,.45,0,3.0,"light",[(1.0,3.0,1.15,2.35)]);bx((-.3,-1.6,-.1),(4.8,3.4,.1),"white")
    for z in(1.15,2.27):bx((1.0,-.02,z),(2.0,.49,.08),"orange",0)
    for x in(1.0,2.92):bx((x,-.02,1.15),(.08,.49,1.2),"orange",0)
    bx((1.25,-1.5,1.38),(1.5,3.0,.74),"blue",.012);raw([(1.33,-1.505,1.46),(2.67,-1.505,1.46),(2.67,-1.505,2.04),(1.33,-1.505,2.04)],[(0,1,2,3)],"dark")
# ---------- checking and sharing
@s
def qaqc():
    bx((-.3,-.9,-.1),(6.2,1.9,.1),"white")
    for i in range(3):
        x=i*2.05;wx(x,x+1.5,0,.25,0,2.2,"light",[(x+.35,x+1.15,0,1.6)])
        if i<2:bx((x+.35,.06,0),(.8,.1,1.58),"b3",.01)
        else:ghost((x+.35,-.02,0),(x+1.15,.1,1.6),.04)
        (ok if i<2 else no)((x+.75,0,2.1),.38)
@s
def clash():
    ib((-.2,0,1.0),(4.4,0,1.0),"mid",1.0,.8,t=.1);bx((1.35,-2.2,.75),(1.5,1.8,.8),"blue",.012);bx((1.35,.4,.75),(1.5,1.8,.8),"blue",.012);bx((1.33,-.42,.73),(1.54,.84,.84),"orange",.01)
    raw([(1.43,-2.206,.83),(2.77,-2.206,.83),(2.77,-2.206,1.47),(1.43,-2.206,1.47)],[(0,1,2,3)],"dark");no((2.1,0,1.9),.42,"f_navy")
@s
def ifc43():
    for h,a,b in((-2.15,"light","mid"),(2.15,"b3","b1")):
        o=at(h);frame3(o.x-1.2,o.y-.95,2.4,1.9,2,1.05,a,b)
    flow(-.6,.6,1.35);flow(.6,-.6,.75)
@s
def scan2bim():
    rng=np.random.default_rng(3);o=at(-2.15);x,y=o.x-1.2,o.y-1.0
    for a in np.linspace(0,2.4,11):
        for z in np.linspace(.05,2.1,10):
            if not(.9<a<1.6 and .7<z<1.6):ball((x+a,y+2.0+rng.normal(0,.03),z),.05,"blue",False)
    for b in np.linspace(.2,1.8,8):
        for z in np.linspace(.05,2.1,10):ball((x+2.4+rng.normal(0,.03),y+b,z),.05,"blue",False)
    flow(-.5,.6,.55);q=at(2.35);x,y=q.x-1.2,q.y-1.0;bx((x-.1,y-.1,-.1),(2.75,2.35,.1),"light");wx(x,x+2.6,y+2.0,.2,0,2.1,"light",[(x+.9,x+1.6,.7,1.6)]);wy(y,y+2.0,x+2.4,.2,0,2.1,"light");bx((x+.9,y+2.06,.7),(.7,.06,.9),"b3",0)
@s
def dynamo():
    q=at(-1.5);p=Pl((q.x-1.7,q.y,0),(1,0,0),(0,0,1))
    def nd(x,z):
        o=p.P(x,z);bx((o.x,o.y,o.z),(1.05,.14,.75),"blue",.05);k=Pl(o,(1,0,0),(0,0,1));k.rect(.12,.47,.81,.13,"f_white");k.rect(.12,.2,.5,.11,"f_white")
    a=[(0,1.75),(0,.25),(1.75,1.0)]
    for i,j in((0,2),(1,2)):
        s0=p.P(a[i][0]+1.05,a[i][1]+.38)+V((0,.07,0));e0=p.P(a[j][0],a[j][1]+.38)+V((0,.07,0));mx=(s0.x+e0.x)/2;tube([s0,(mx,s0.y,s0.z),(mx,s0.y,e0.z),e0],.05,"f_navy",.2)
    [nd(*z) for z in a];flow(.55,1.4,.75);o=at(3.2)
    for i in range(3):
        y=o.y+.9-i*.95;x=o.x-.9+i*.15;wx(x,x+1.3,y,.18,0,1.5,"light",[(x+.35,x+.95,0,1.15)]);bx((x+.35,y+.04,0),(.6,.08,1.13),"mid",0);tag((x+.65,y,.75),str(i+1),.25)
@s
def solibri():
    frame3(0,0,3.4,2.5,2,1.2);bx((0,-.02,1.2),(3.4,.2,.14),"orange",0);R=.8;c=(1.7,0,1.35);n=64;v=[(q*math.cos(i*2*math.pi/n),q*math.sin(i*2*math.pi/n)) for q in(R,R*.84) for i in range(n)];P0=V(c)+D*6
    raw([P0+RT*x+UP*y for x,y in v],[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],"f_navy");bill(c,[(.55,-.68),(.68,-.55),(1.45,-1.32),(1.32,-1.45)],"f_navy")
    p=sheet((4.3,-1.2,0),1.7,2.4);[(p.disc(.35,1.95-i*.55,.16,"f_orange" if i==1 else "f_blue"),p.rect(.62,1.89-i*.55,.85,.13,"f_lg")) for i in range(4)]
# ---------- standards and information
@s
def cde():
    for i,m in enumerate(("light","b3","blue","mid")):
        x=i*1.75;bx((x,0,0),(1.25,1.3,.12),m,.02);[bx((x,0+j*1.24,.12),(1.25,.06,.45),m,.01) for j in(0,1)];bx((x+1.19,.06,.12),(.06,1.18,.45),m,.01)
        for k in range(1+(i%3)):bx((x+.14,.2+k*.28,.12),(.9,.05,1.15),"white",.01)
        if i<3:arrow((x+1.2,-.55,.1),(x+1.95,-.55,.1),.07,.22)
    ok((1.75+.6,0,1.55),.3);ok((3.5+.6,0,1.55),.3)
@s
def iso19650():
    bubble(at(-3.0,2.5),1.9,1.3);flow(-2.35,-1.45,.95)
    q=at(1.1);p=Pl((q.x-2.3,q.y-.9,.0),(1,0,0),(0,1,0));bx((q.x-1.9,q.y-.75,-.06),(5.2,.22,.06),"mid",0)
    for i in range(3):
        x=q.x-1.5+i*1.75;k=doc((x,q.y,0),1.25,1.7,"f_blue",3);tag((x+.6,q.y-.64,.05),str(i+1),.3,"f_navy")
@s
def infoplans():
    o=at(-1.9);doc((o.x-1.0,o.y,0),2.0,2.7,"f_navy",5);flow(-.55,.55,1.0);q=at(1.95);doc((q.x-.6,q.y+.55,0),2.0,2.7,"f_blue",5);p=doc((q.x-1.0,q.y,0),2.0,2.7,"f_blue",5,"f_pale");ok((q.x+.75,q.y,2.45),.4)
@s
def uni11337():
    bx((-.6,-.7,-.12),(5.6,1.4,.12),"white")
    for i in range(4):pawn(i*1.45,0,"blue" if i==1 else "mid",1.15)
    ok((1.45,0,2.25),.4)
@s
def art43():
    for k in range(3):bx((-.1-.18*(2-k),-.5-.25*(2-k),k*.13),(3.7+.36*(2-k),2.3+.25*(2-k),.13),"light",.01)
    for x in(.15,.9,1.65,2.4,3.15):rod((x+.1,-.2,.39),(x+.1,-.2,1.9),.14,"white",True)
    bx((.0,.35,.39),(3.5,1.4,1.5),"light");bx((-.1,-.45,1.9),(3.7,2.3,.2),"mid");ext([(-1.95,0),(0,.75),(1.95,0)],(1.75,-.4,2.1),(1.75,1.8,2.1),(0,0,1),"mid",.01)
    q=(5.0,-1.0,0);doc(q,1.7,2.3,"f_blue",4);ok((6.4,-1.0,2.1),.36)
@s
def bimorg():
    pts=[(0,0),(-1.9,-1.5),(0,-1.5),(1.9,-1.5)];bx((-2.7,-2.3,-.1),(5.4,3.1,.1),"white")
    for a in pts[1:]:rod((0,0,.04),(a[0],a[1],.04),.05,"dark")
    pawn(0,0,"blue",1.3);[pawn(*a,"mid",1.05) for a in pts[1:]]
@s
def ids():
    o=at(-2.0);x=o.x-.9;wx(x-.3,x+1.9,o.y,.25,0,2.6,"light",[(x+.3,x+1.3,0,2.0)]);bx((x+.3,o.y+.06,0),(1.0,.1,1.98),"blue",.01);ball((x+1.15,o.y+.02,.95),.06,"dark");flow(-.45,.5,.8)
    q=at(2.0);p=sheet((q.x-1.2,q.y,0),2.5,2.7);p.rect(.16,2.2,2.18,.32,"f_navy")
    for i in range(4):
        y=1.75-i*.45;p.rect(.16,y,.85,.17,"f_lg")
        if i==2:p.frame(1.2,y-.05,.75,.27,.05,"f_orange")
        else:p.rect(1.2,y,.75,.17,"f_blue")
@s
def assetinfo():
    o=at(-2.1);rod((o.x-.9,o.y,.75),(o.x+.35,o.y,.75),.55,"mid",True);bx((o.x-1.0,o.y-.6,0),(2.3,1.2,.16),"dark",.02);rod((o.x+.35,o.y,.75),(o.x+1.05,o.y,.75),.38,"blue",True);rod((o.x-.5,o.y,1.2),(o.x-.5,o.y,1.9),.24,"mid",True);tag((o.x-.2,o.y-.5,.8),"7",.36)
    flow(-.55,.5,.75);q=at(2.1);p=table((q.x-1.6,q.y,0),3.4,2.7,4,3,None,"f_lg");p.rect(.18,1.16,3.04,.28,"f_pale");p.disc(.42,1.3,.15,"f_orange");p.rect(.75,1.24,.9,.12,"f_blue");p.rect(1.95,1.24,1.1,.12,"f_blue")
@s
def accadmin():
    def folder(x,y,m):bx((x,y+.1,0),(1.7,.08,1.2),m,.02);bx((x,y+.1,1.2),(.7,.08,.16),m,.02);bx((x,y,0),(1.7,.06,1.05),m,.02)
    for i,m in enumerate(("blue","b3","light")):folder(i*2.15,0,m)
    for i,n in enumerate((3,2,1)):
        for k in range(n):pawn(i*2.15+.35+k*.52,-1.3,"mid",.55)
        arrow((i*2.15+.85,-.95,.1),(i*2.15+.85,-.15,.1),.06,.2)
# ---------- data and automation
@s
def powerbi():
    p=sheet((0,0,0),4.8,3.2);p.rect(.15,2.72,4.5,.32,"f_navy")
    for i,h in enumerate((.9,1.5,1.15,1.9)):p.rect(.4+i*.5,.4,.36,h,"f_blue" if i!=2 else "f_orange")
    p.disc(3.5,1.75,.66,"f_blue");p.poly([(3.5,1.75)]+[(3.5+.68*math.cos(a),1.75+.68*math.sin(a)) for a in np.linspace(.3,1.9,20)],"f_orange");p.disc(3.5,1.75,.36,"f_white")
    for i in range(2):p.rect(2.75,.72-i*.28,1.5-.5*i,.12,"f_lg")
@s
def sql():
    o=at(-2.1);a=table((o.x-1.2,o.y,0),2.5,2.5,4,2,None,"f_lg");q=at(2.1);b=table((q.x-1.2,q.y,0),2.5,2.5,4,2,None,"f_lg")
    a.rect(.18,.98,2.14,.3,"f_orange");b.rect(.18,.53,2.14,.3,"f_orange");s0=a.P(2.5,1.13);e0=b.P(0,.68);s1=V((s0.x,s0.y,s0.z));mx=(s1.x+e0.x)/2;my=(s1.y+e0.y)/2;tube([s1+D*4,V((mx,my,s1.z))+D*4,V((mx,my,e0.z))+D*4,e0+D*4],.055,"f_navy",.25,sh=False)
def code(o,w=2.5,h=2.6):
    p=sheet(o,w,h,m="dark");p.rect(.0,.0,w,h,"f_navy")
    for i,(a,l,m) in enumerate(((0,1.1,"f_orange"),(0,.8,"f_pale"),(.3,1.3,"f_white"),(.6,.9,"f_pale"),(.6,1.1,"f_white"),(0,.7,"f_orange"))):p.rect(.22+a,h-.45-i*.37,l,.14,m)
    return p
@s
def python():
    o=at(-2.0);code((o.x-1.3,o.y,0));flow(-.5,.5,.9);q=at(2.1);table((q.x-1.4,q.y,0),2.9,2.6,4,3,2,"f_lg")
@s
def ifcopenshell():
    o=at(-2.1);code((o.x-1.3,o.y,0));flow(-.55,.55,.95);q=at(2.2);x,y=q.x-1.3,q.y-1.0;frame3(x,y,2.6,2.0,2,1.1)
    for a,k in((.06,0),(2.36,1)):bx((x+a-.03,y+.03,k*1.1+.14),(.24,.24,.96),"orange",.01)
n=sys.argv[1];out=os.path.join(HERE,"..","skill-pictures");os.makedirs(out,exist_ok=True);png=os.path.join(__import__("tempfile").gettempdir(),"sk-"+n+".png")
F[n]();done(png)
from PIL import Image
Image.open(png).convert("RGB").resize((528,396),3).save(os.path.join(out,n+".webp"),quality=84,method=6)
