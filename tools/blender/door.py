"""Cena da escada aprovada. Execute com Blender 4.5 na raiz do projeto."""
from pathlib import Path
src=Path('tools/blender/build.py').read_text(encoding='utf8')
exec(compile(src.split("if args[0]=='gift':")[0],'build.py','exec'))
steps()
original={}
for f in range(1,91):
    s.frame_set(f)
    original[f]=(cam.location.copy(),cam.rotation_euler.to_quaternion() @ Vector((0,0,-1)))
cam.animation_data_clear()
def group(name,location):
    obj=b.data.objects.new(name,None)
    s.collection.objects.link(obj)
    obj.location=location
    return obj
hinge=group('Dobradiça',(3,3.525,0))
lever=group('Maçaneta',(2.94,4.66,1.09))
def parent(o,p):
    o.parent=p
    o.location-=p.location
    return o
for o in list(s.objects):
    x,y,z=o.location
    if o.type=='MESH':
        if (abs(x-3.2)<.01 and y>2.5) or abs(x-3.07)<.001 or (abs(x-2.95)<.001 and z<.1):
            o.hide_render=True
        elif 2.825<x<2.945 and 4.49<y<4.7 and abs(z-1.09)<.01:
            parent(o,lever)
        elif abs(x-3)<.001 and y>4:
            parent(o,hinge)
        elif abs(x-2.95)<.001 and abs(y-4.66)<.001:
            parent(o,hinge)
    if o.type=='FONT': parent(o,hinge)
    if o.type=='LIGHT' and x>2:
        o.data.energy=70
        o.location.x=2.24
parent(lever,hinge)
brass=material('Latão da chave',(.94,.52,.105),.24,.72)
for y,w in [(2.68,1.64),(5.36,.67)]:box((3.2,y,2.6),(.20,w,5.4),concrete)
box((3.2,4.27,3.92),(.2,1.55,2.95),concrete)
for y in [3.47,5.07]:
    box((3.11,y,1.22),(.32,.10,2.44),dark)
    box((2.945,y,1.22),(.01,.012,2.44),brass)
box((3.11,4.27,2.46),(.32,1.70,.10),dark)
box((3.11,4.27,.008),(.34,1.5,.018),brass)
for z in [.23,1.16,2.19]:
    bar((2.96,3.524,z),(2.96,3.524,z+.13),steel,.017)
for z in [.89,1.21]:
    parent(bar((2.93,4.66,z),(2.927,4.66,z),steel,.006),hinge)
for r,x,col in [(.039,2.922,brass),(.031,2.919,dark),(.028,2.915,brass),(.012,2.913,dark)]:
    parent(bar((x+.006,4.66,.96),(x,4.66,.96),col,r),hinge)
parent(box((2.912,4.66,.944),(.002,.013,.024),dark),hinge)
lock=group('Miolo',(2.909,4.66,.96))
parent(lock,hinge)
key=group('Key',(0,0,0))
gift=Path('tools/blender/gift.py').read_text(encoding='utf8')
exec(gift[gift.index('def ring('):gift.index('b.ops.export_scene')])
key.parent=lock
key.rotation_euler.y=-pi/2
key.scale=(.148,)*3
# Vão sem luz. A passagem fica preta pela própria geometria.
void=material('Escuro',(0,0,0))
nodes=void.node_tree.nodes
black=nodes.new('ShaderNodeEmission')
black.inputs[1].default_value=0
void.node_tree.links.new(black.outputs[0],nodes.get('Material Output').inputs[0])
box((5.1,4.27,1.25),(.1,10,8),void)
for y in (3.43,5.11): box((4.17,y,1.25),(2.1,.12,3),void)
for z in (.004,2.49): box((4.17,4.27,z),(2.1,1.60,.04),void)
light((2.46,4.9,1.66),(2.9,4.66,.96),(1,.70,.36),9,.27)
def pose(eye,target,lens,angle,turn=0,insert=.03,down=0):
    cam.location=eye
    cam.data.lens=lens
    cam.data.dof.use_dof=True
    cam.data.dof.focus_distance=max(.28,(Vector(target)-Vector(eye)).length)
    cam.data.dof.aperture_fstop=.38
    cam.rotation_euler=(Vector(target)-Vector(eye)).to_track_quat('-Z','Y').to_euler()
    hinge.rotation_euler.z=math.radians(-angle)
    lever.rotation_euler.x=math.radians(down)
    lock.rotation_euler.x=math.radians(turn)
    key.location=(-insert,0,0)
def render_descent(prefix):
    s.render.resolution_x,s.render.resolution_y=1536,1152
    s.eevee.taa_render_samples=12
    def ease(a,b):
        u=max(0,min(1,(f-a)/(b-a)))
        return u*u*(3-2*u)
    for frame in range(1,151):
        f=frame*82/76 if frame<=76 else 82+(frame-76)*8/11
        if frame>87: f=90+(frame-87)*6/16
        if frame>103: f=96+(frame-103)*4/10
        if frame>113: f=100+(frame-113)*10/26
        if frame>139: f=110+(frame-139)*7/11
        a=min(int(f),89)
        t=min(1,f-a)
        eye,direction=(u.lerp(v,t) for u,v in zip(original[a],original[a+1]))
        approach= ease(71,91)
        walk= ease(104,117)
        eye=eye.lerp(Vector((2.24,4.28,1.30)),approach).lerp(Vector((4.53,4.27,1.54)),walk)
        direction=direction.lerp(Vector((.62,.36,-.30)).normalized(),approach).lerp(Vector((1,0,0)),ease(96,102))
        target=eye+direction*(4-3.26*approach+.62*walk)
        drop=1-ease(79,88)+ease(96,100)
        pose(eye,target,19+9*approach-14*walk,95*ease(98,113),
             -15+93*ease(90,95.6),.20-.17*ease(83,90)+.17*ease(96,99),
             26*(ease(96,100)-ease(101,111)))
        key.location.z=-.56*drop*math.cos(lock.rotation_euler.x)
        key.location.y=-.56*drop*math.sin(lock.rotation_euler.x)
        for part in key.children: part.hide_render=f<79 or f>=100
        cam.data.dof.use_dof=f>71
        cam.data.dof.aperture_fstop=3.5-3.25*ease(97,114)
        s.view_settings.exposure=-1.1-1.1*ease(89,105)-10*ease(109,116)
        s.render.filepath=str(Path(prefix,f'shot{frame:04d}.jpg').resolve())
        b.ops.render.render(write_still=True)


if args[0]=='movie':
    render_descent(Path('.local/door-film'))
