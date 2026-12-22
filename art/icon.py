import bpy,bmesh,math,random,sys
from mathutils import Vector,noise,Matrix
WHICH=sys.argv[1];RES=int(sys.argv[2]);SMP=int(sys.argv[3])
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;random.seed(5)
def mat(name,build):
    m=bpy.data.materials.new(name);m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;b=n.get('Principled BSDF');build(n,l,b);return m
def nz(n,l,scale,detail=6,rough=.6,obj=True):
    t=n.new('ShaderNodeTexCoord');x=n.new('ShaderNodeTexNoise');x.inputs['Scale'].default_value=scale;x.inputs['Detail'].default_value=detail;x.inputs['Roughness'].default_value=rough;l.new(t.outputs['Object'],x.inputs['Vector']);return x.outputs['Fac'] if 'Fac' in x.outputs else x.outputs[0]
def ramp(n,l,f,st):
    r=n.new('ShaderNodeValToRGB');e=r.color_ramp.elements
    while len(e)<len(st):e.new(.5)
    for q,(p,c) in zip(e,st):q.position=p;q.color=(*c,1)
    l.new(f,r.inputs[0]);return r.outputs[0]
def mix(n,l,f,a,b,mode='MIX'):
    m=n.new('ShaderNodeMix');m.data_type='RGBA';m.blend_type=mode
    i=[s for s in m.inputs if s.type=='RGBA'];fi=m.inputs[0]
    (l.new(f,fi) if hasattr(f,'links') else setattr(fi,'default_value',f))
    for s,v in zip(i,(a,b)):(l.new(v,s) if hasattr(v,'links') else setattr(s,'default_value',(*v,1)))
    return [o for o in m.outputs if o.type=='RGBA'][0]
def bump(n,l,b,f,st,dist=.02):
    u=n.new('ShaderNodeBump');u.inputs['Strength'].default_value=st;u.inputs['Distance'].default_value=dist;l.new(f,u.inputs['Height']);l.new(u.outputs[0],b.inputs['Normal'])
def P(b,**k):
    for a,v in k.items():b.inputs[a.replace('_',' ')].default_value=v
def meat(n,l,b):
    c=ramp(n,l,nz(n,l,3.2,8),[(.30,(.030,.009,.004)),(.43,(.13,.036,.012)),(.56,(.30,.095,.028)),(.72,(.47,.19,.065))])
    ch=ramp(n,l,nz(n,l,7,9,.7),[(.52,(0,0,0)),(.62,(1,1,1))]);c=mix(n,l,ch,c,(.018,.008,.005))
    he=ramp(n,l,nz(n,l,34,2),[(.70,(0,0,0)),(.725,(1,1,1))]);c=mix(n,l,he,c,(.07,.11,.02))
    l.new(c,b.inputs['Base Color']);P(b,Roughness=.36,Subsurface_Weight=.12,Subsurface_Scale=.08,Coat_Weight=.35,Coat_Roughness=.22);b.inputs['Subsurface Radius'].default_value=(1,.3,.15);bump(n,l,b,nz(n,l,16,9,.72),.6,.05)
def pita(n,l,b):
    c=ramp(n,l,nz(n,l,1.6,4),[(.3,(.66,.38,.15)),(.7,(.82,.57,.29))])
    s=ramp(n,l,nz(n,l,3.1,5,.55),[(.50,(0,0,0)),(.64,(1,1,1))]);c=mix(n,l,s,c,(.50,.22,.07));s=ramp(n,l,nz(n,l,4.6,6,.6),[(.63,(0,0,0)),(.70,(1,1,1))]);c=mix(n,l,s,c,(.17,.065,.02))
    l.new(c,b.inputs['Base Color']);P(b,Roughness=.62,Subsurface_Weight=.15,Subsurface_Scale=.06);bump(n,l,b,nz(n,l,5,8,.6),.55,.06)
def paper(n,l,b):
    t=n.new('ShaderNodeTexCoord');x=n.new('ShaderNodeSeparateXYZ');l.new(t.outputs['Object'],x.inputs[0]);w=n.new('ShaderNodeMath');w.operation='MULTIPLY_ADD';l.new(x.outputs['Z'],w.inputs[0]);w.inputs[1].default_value=.25;w.inputs[2].default_value=.75
    a,c=(.85,.86,.87),(.02,.13,.50);l.new(ramp(n,l,w.outputs[0],[(.30,a),(.305,c),(.36,c),(.365,a),(.405,a),(.41,c),(.465,c),(.47,a)]),b.inputs['Base Color']);P(b,Roughness=.5,Subsurface_Weight=.1,Subsurface_Scale=.06);bump(n,l,b,nz(n,l,4,5),.3,.04)
def simple(col,r=.5,sss=0,coat=0,bs=0,bn=.2,tr=0,var=None):
    def f(n,l,b):
        if var:l.new(ramp(n,l,nz(n,l,var[0]),[(.3,col),(.7,var[1])]),b.inputs['Base Color'])
        else:b.inputs['Base Color'].default_value=(*col,1)
        P(b,Roughness=r,Subsurface_Weight=sss,Subsurface_Scale=.1,Coat_Weight=coat,Coat_Roughness=.1,Transmission_Weight=tr)
        if bs:bump(n,l,b,nz(n,l,bs,6),bn,.03)
    return f
M={'meat':mat('meat',meat),'pita':mat('pita',pita),'fry':mat('fry',simple((.86,.50,.10),.42,.2,.2,14,.35,var=(3,(.95,.68,.24)))),
'tom':mat('tom',simple((.62,.018,.008),.16,.35,.7,9,.12,var=(4,(.80,.07,.02)))),'tomin':mat('tomin',simple((.80,.12,.05),.2,.4,.6,8,.5,var=(5,(.90,.28,.12)))),
'on':mat('on',simple((.93,.90,.92),.22,.3,.5,tr=.25)),'onr':mat('onr',simple((.42,.05,.20),.25,.3,.5)),'tz':mat('tz',simple((.93,.93,.88),.28,.3,.4,10,.25)),
'wood':mat('wood',simple((.62,.40,.20),.6,0,0,26,.3,var=(5,(.78,.57,.33)))),'par':mat('par',simple((.05,.20,.02),.45,.2,.1)),'paper':mat('paper',paper)}
def obj(me,m,loc=(0,0,0),rot=(0,0,0),sc=1,sub=0,smooth=1):
    o=bpy.data.objects.new('o',me);S.collection.objects.link(o);o.location=loc;o.rotation_euler=rot;o.scale=(sc,)*3 if not hasattr(sc,'__len__') else sc;me.materials.append(M[m])
    if smooth:
        for p in me.polygons:p.use_smooth=True
    if sub:q=o.modifiers.new('s','SUBSURF');q.levels=q.render_levels=sub
    return o
def blob(w,h,d,seed,am=.16,cut=5,rnd=.55):
    bm=bmesh.new();bmesh.ops.create_cube(bm,size=2);bmesh.ops.subdivide_edges(bm,edges=bm.edges[:],cuts=2**cut//2-1,use_grid_fill=True);o=Vector((seed*7.3,seed*3.1,seed*1.7))
    for v in bm.verts:
        p=v.co.copy();s=p.normalized()*1.18;p=p.lerp(s,rnd);k=1+am*noise.noise(p*1.25+o)*1.5+am*.45*noise.noise(p*3.4+o)+am*.2*noise.noise(p*8+o);v.co=Vector((p.x*w,p.y*d,p.z*h))*k
    me=bpy.data.meshes.new('b');bm.to_mesh(me);bm.free();return me
def cyl(r,h,seg=48,r2=None,m='wood',cap=1,**k):
    bm=bmesh.new();bmesh.ops.create_cone(bm,segments=seg,radius1=r,radius2=r if r2 is None else r2,depth=h,cap_ends=True);me=bpy.data.meshes.new('c');bm.to_mesh(me);bm.free();return obj(me,m,**k)
def shell(f,nu,nv,m,th,sub=1,disp=None):
    bm=bmesh.new();g=[[bm.verts.new(f(i/nu,j/nv)) for j in range(nv+1)] for i in range(nu+1)]
    for i in range(nu):
        for j in range(nv):bm.faces.new((g[i][j],g[i+1][j],g[i+1][j+1],g[i][j+1]))
    me=bpy.data.meshes.new('s');bm.to_mesh(me);bm.free();o=obj(me,m);q=o.modifiers.new('t','SOLIDIFY');q.thickness=th;q.offset=0;b=o.modifiers.new('b','BEVEL');b.width=th*.35;b.segments=3;b.limit_method='ANGLE';b.angle_limit=.9
    q=o.modifiers.new('s','SUBSURF');q.levels=q.render_levels=sub;return o
def tomato(loc,rot,r=.52):
    cyl(r,.13,64,m='tom',loc=loc,rot=rot).modifiers.new('b','BEVEL').width=.035
    R=Matrix.Translation(loc)@__import__('mathutils').Euler(rot).to_matrix().to_4x4()
    for s in(1,-1):
        o=cyl(r*.86,.012,64,m='tomin',loc=(R@Vector((0,0,.066*s))),rot=rot)
        for a in range(5):
            A=a*1.2566;e=obj(blob(.13*r/.5,.03,.17*r/.5,a+3,.2,3,.9),'tom');e.matrix_world=R@Matrix.Rotation(A,4,'Z')@Matrix.Translation((0,r*.52,.07*s))
def ring(loc,rot,r,m2='on',arc=5.2):
    f=lambda u,v:Vector(((r+.035*math.cos(v*6.283))*math.cos(u*arc),(r+.035*math.cos(v*6.283))*math.sin(u*arc),.085*math.sin(v*6.283)))
    bm=bmesh.new();g=[[bm.verts.new(f(i/40,j/10)) for j in range(10)] for i in range(41)]
    for i in range(40):
        for j in range(10):bm.faces.new((g[i][j],g[i+1][j],g[i+1][(j+1)%10],g[i][(j+1)%10]))
    me=bpy.data.meshes.new('r');bm.to_mesh(me);bm.free();obj(me,m2,loc=loc,rot=rot)
def fry(loc,rot,L=.95):
    me=blob(.105,L/2,.105,random.random()*9,.05,4,.12);obj(me,'fry',loc=loc,rot=rot)
def slab(loc,rot,w=.42,h=.36,seed=1):                       # a shaving of gyros, thin and curled
    me=blob(w,h,.075,seed,.32,5,.35)
    for v in me.vertices:v.co.y+=.55*v.co.x**2-.25*v.co.z**2+.07*noise.noise(v.co*4+Vector((seed,0,0)))
    obj(me,'meat',loc=loc,rot=rot)
R=random.uniform
if WHICH=='skewer':
    cyl(.085,6.9,m='wood',loc=(0,0,-.20));cyl(.085,.45,r2=.008,loc=(0,0,3.47))
    z=-1.75
    for i in range(5):
        h=R(.43,.50);z+=h;obj(blob(R(.95,1.10),h,R(.85,.95),i+1,.2),'meat',loc=(R(-.05,.05),R(-.05,.05),z),rot=(R(-.09,.09),R(-.09,.09),R(-.6,.6)));z+=h-.045
    tilt=.72;cam=(0,-12,0);orth=6.35
else:
    H=5.2
    def cone(r0,r1,wob,seed,z0,z1,turn,over=.0,lip=0):
        def f(u,v):
            a=turn+u*(6.283+over);r=(r0+(r1-r0)*v**.85)*(1+.05*u)+wob*noise.noise(Vector((math.cos(a)*1.3,math.sin(a)*1.3,v*3+seed)));z=z0+(z1-z0)*v+(lip*(.5+.5*math.cos(a-1.57))+.10*noise.noise(Vector((math.cos(a),math.sin(a),seed*3))) )*v**3
            return Vector((r*math.cos(a),r*math.sin(a)*.86,z))
        return f
    shell(cone(.42,1.28,.10,2,-2.55,1.0,-2.3,1.1,.75),72,30,'pita',.16)
    def pf(u,v):
        q=cone(.40,1.24,.05,7,-2.75,-.15,-1.0,.7,0)(u,v);a=-1+u*7;k=.085*noise.noise(Vector((math.cos(a)*3.1,math.sin(a)*3.1,v*2.2)))+.05*abs(math.sin(a*6+v*3))*(1-v*.5);r=1.13+k
        return Vector((q.x*r,q.y*r,q.z+(.16*math.sin(a*2+.4)+.05*math.sin(a*9))*v**4))
    shell(pf,160,44,'paper',.022)
    obj(blob(.74,.62,.62,31,.3),'meat',loc=(0,0,.72))
    for i in range(17):
        a=R(0,6.28);q=R(.05,.62);slab((q*math.cos(a),q*math.sin(a)*.85-.06,R(1.30,1.74)-q*.22),(R(-.5,.5),R(-.7,.7),a+R(-.8,.8)),R(.30,.46),R(.26,.38),i)
    for x,y,z,rx,ry in((-.72,.30,1.75,.1,-.42),(-.42,.42,1.95,.15,-.16),(.02,.48,1.98,.12,.07),(.42,.40,1.90,.1,.24),(.80,.22,1.68,.05,.46),(-.95,-.05,1.52,-.1,-.62),(-.2,.1,1.86,-.18,-.32)):fry((x,y,z),(rx,ry,R(0,1)),R(.95,1.2))
    tomato((-.46,-.62,1.36),(1.25,.30,-.35),.50);tomato((.60,-.50,1.42),(1.22,-.42,.42),.47)
    for l,r,q,m in(((.08,-.78,1.40),(1.3,.2,.3),.30,'on'),((.12,-.80,1.38),(1.25,.1,.5),.20,'on'),((-.10,-.35,1.86),(.8,.5,.2),.27,'onr'),((.92,-.18,1.52),(1.0,-.7,.8),.24,'on'),((-.90,-.42,1.56),(1.1,.6,-.4),.23,'onr')):ring(l,r,q,m)
    obj(blob(.40,.13,.26,44,.35,5,.95),'tz',loc=(.10,-.52,1.70),rot=(.6,0,.1));obj(blob(.16,.22,.10,46,.3,4,.95),'tz',loc=(.20,-.98,1.12),rot=(.1,.1,0))
    for i in range(22):
        a=R(-3.1,0);obj(blob(.045,.012,.03,i,.5,2,.5),'par',loc=(R(.1,.8)*math.cos(a),R(.4,.95)*math.sin(a)*.8,R(1.5,1.95)),rot=(R(0,3),R(0,3),R(0,3)))
    tilt=.30;cam=(0,-11.4,3.5);orth=5.75
piv=bpy.data.objects.new('p',None);S.collection.objects.link(piv)
for o in list(S.objects):
    if o!=piv and o.parent is None:o.parent=piv
piv.rotation_euler=(0,tilt,0)
if WHICH!='skewer':piv.location=(-.02,0,.02)
c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);S.collection.objects.link(co);co.location=cam;co.rotation_euler=(-Vector(cam)).to_track_quat('-Z','Y').to_euler();c.type='ORTHO';c.ortho_scale=orth;S.camera=co
if len(sys.argv)>4:                                     # the Earth behind (NASA Blue Marble, public domain), Greece towards us
    ER=2.42;fw=Vector(cam).normalized();la,lo=math.radians(22),math.radians(62+180)
    d=Vector((-math.cos(lo)*math.cos(la),-math.sin(lo)*math.cos(la),math.sin(la)))
    def basis(f):u=(Vector((0,0,1))-f*f.z).normalized();return Matrix((f,u,f.cross(u))).transposed()
    rot=basis(fw)@basis(d).transposed()
    def earth(n,l,b):
        t=n.new('ShaderNodeTexCoord');m=n.new('ShaderNodeMapping');m.inputs['Scale'].default_value=(1,-1,1);l.new(t.outputs['Object'],m.inputs[0])
        e=n.new('ShaderNodeTexEnvironment');e.image=bpy.data.images.load('/home/claude/gyros/apk/earth.jpg');l.new(m.outputs[0],e.inputs[0])
        h=n.new('ShaderNodeHueSaturation');h.inputs['Saturation'].default_value=1.3;h.inputs['Value'].default_value=1.35;gm=n.new('ShaderNodeGamma');gm.inputs['Gamma'].default_value=.66;l.new(e.outputs[0],gm.inputs[0]);l.new(gm.outputs[0],h.inputs['Color'])
        w=n.new('ShaderNodeLayerWeight');w.inputs[0].default_value=.32;c=mix(n,l,ramp(n,l,w.outputs['Facing'],[(.35,(0,0,0)),(1,(.85,.85,.85))]),h.outputs[0],(.30,.62,1));l.new(c,b.inputs['Base Color']);P(b,Roughness=.55,Specular_IOR_Level=.25)
        l.new(c,b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=.22
    M['earth']=mat('earth',earth);bpy.ops.mesh.primitive_uv_sphere_add(segments=128,ring_count=64,radius=ER);o=bpy.context.object;o.data.materials.append(M['earth'])
    for p in o.data.polygons:p.use_smooth=True
    o.matrix_world=Matrix.Translation(-fw*4.4+Vector((-.10,0,-.02)))@rot.to_4x4()
def area(loc,e,size,col):
    L=bpy.data.lights.new('l','AREA');L.energy=e;L.size=size;L.color=col;o=bpy.data.objects.new('l',L);S.collection.objects.link(o);o.location=loc;o.rotation_euler=(-Vector(loc)).to_track_quat('-Z','Y').to_euler()
area((-5,-7,7),1250,3.2,(1,.95,.87));area((6,-5,2),330,5,(.92,.95,1));area((3,6,6),1050 if WHICH=='wrap' else 260,3,(1,.86,.7));area((-6,3,1),300,3,(1,.9,.8))
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(1,.97,.93,1);w.node_tree.nodes['Background'].inputs[1].default_value=.42
S.render.engine='CYCLES';S.cycles.samples=SMP;S.cycles.use_denoising=True;S.cycles.max_bounces=6;S.render.film_transparent=True;S.render.resolution_x=S.render.resolution_y=RES;S.view_settings.view_transform='Khronos PBR Neutral'
S.view_settings.exposure=-.25 if WHICH=='wrap' else -.05;S.render.image_settings.color_mode='RGBA';S.render.filepath=f'/home/claude/gyros/apk/r_{WHICH}{'_earth' if len(sys.argv)>4 else ''}.png';bpy.ops.render.render(write_still=True)
