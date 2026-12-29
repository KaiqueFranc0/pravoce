"""Run with Blender 4.5 from project root. Arguments after --: stairs|roof|gift [preview]."""
import bpy as b, math, sys, os
from mathutils import Vector
from math import pi,sin,cos
args=sys.argv[sys.argv.index('--')+1:]
preview='preview' in args
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.world=b.data.worlds.new('Dusk')
s.world.color=(.06,.095,.21)
s.render.engine='BLENDER_EEVEE_NEXT'
s.eevee.taa_render_samples=4 if preview else 32
s.eevee.use_raytracing=False
s.render.resolution_percentage=42 if preview else 100
s.render.resolution_x=1536
s.render.resolution_y=1152
s.render.fps=30
s.render.image_settings.file_format='JPEG'
s.render.image_settings.quality=96
s.view_settings.look='AgX - Medium High Contrast'
s.view_settings.exposure=-1.1
out=os.path.abspath('.local/render')+os.sep
def material(name,color,rough=.65,metal=0,noise=0,emit=0):
    m=b.data.materials.new(name)
    m.use_nodes=True
    n=m.node_tree.nodes
    link=m.node_tree.links.new
    p=n.get('Principled BSDF')
    p.inputs['Base Color'].default_value=(*color,1)
    p.inputs['Roughness'].default_value=rough
    p.inputs['Metallic'].default_value=metal
    if emit:
        p.inputs['Emission Color'].default_value=(*color,1)
        p.inputs['Emission Strength'].default_value=emit
    if noise:
        coord=n.new('ShaderNodeTexCoord')
        tex=n.new('ShaderNodeTexNoise')
        tex.inputs['Scale'].default_value=noise
        tex.inputs['Detail'].default_value=7
        tex.inputs['Roughness'].default_value=.76
        link(coord.outputs['Object'],tex.inputs[0])
        ramp=n.new('ShaderNodeValToRGB')
        for e,t,k in zip(ramp.color_ramp.elements,[.31,.69],[.62,1.23]):
            e.position=t
            e.color=(*(v*k for v in color),1)
        link(tex.outputs[0],ramp.inputs[0])
        link(ramp.outputs[0],p.inputs['Base Color'])
        bump=n.new('ShaderNodeBump')
        bump.inputs['Strength'].default_value=.28
        bump.inputs['Distance'].default_value=.012
        link(tex.outputs[0],bump.inputs['Height'])
        link(bump.outputs[0],p.inputs['Normal'])
    return m

def finish(obj,m,bevel=0):
    obj.data.materials.append(m)
    if bevel:
        mod=obj.modifiers.new('Roundover','BEVEL')
        mod.width=bevel
        mod.segments=3
        mod.harden_normals=True
    return obj
def box(pos,size,m,rad=.006):
    b.ops.mesh.primitive_cube_add(size=1,location=pos)
    o=b.context.object
    o.dimensions=size
    b.ops.object.transform_apply(location=False,rotation=False,scale=True)
    return finish(o,m,rad)
def bar(a,z,m,r=.025):
    d=Vector(z)-Vector(a)
    b.ops.mesh.primitive_cylinder_add(vertices=32,radius=r,depth=d.length,location=Vector(a)+d/2)
    o=b.context.object
    o.rotation_euler=d.to_track_quat('Z','Y').to_euler()
    for f in o.data.polygons:
        f.use_smooth=len(f.vertices)==4
    return finish(o,m,.002)
def light(pos,target,color,energy,size,width=None):
    b.ops.object.light_add(type='AREA',location=pos)
    o=b.context.object
    o.rotation_euler=(Vector(target)-Vector(pos)).to_track_quat('-Z','Y').to_euler()
    o.data.energy=energy
    o.data.color=color
    o.data.shape='RECTANGLE'
    o.data.size=size
    o.data.size_y=width or size
    return o
def skyline(pos,w,h,uv):
    m=material('Vista',(.1,.1,.1))
    n=m.node_tree.nodes
    photo=n.new('ShaderNodeTexImage')
    photo.image=b.data.images.load(os.path.abspath('docs/conceito-a/terraco.png'))
    e=n.new('ShaderNodeEmission')
    e.inputs[1].default_value=1.35
    m.node_tree.links.new(photo.outputs[0],e.inputs[0])
    m.node_tree.links.new(e.outputs[0],n.get('Material Output').inputs[0])
    b.ops.mesh.primitive_plane_add(size=1,location=pos,rotation=(pi/2,0,0))
    o=finish(b.context.object,m)
    o.scale=(w,h,1)
    x,y,X,Y=uv
    for item in o.data.uv_layers.active.data:
        u,v=item.uv
        item.uv=((x+(X-x)*u)/1877,1-(Y+(y-Y)*v)/838)
concrete=material('Concreto',(.46,.4,.33),noise=4)
stone=material('Granilite',(.46,.43,.41),.36,noise=105)
steel=material('Inox',(.55,.54,.51),.27,.76)
dark=material('Grafite',(.035,.038,.044),.46,.45)
joint=material('Junta',(.12,.105,.095),noise=20)
warm=(1,.39,.12)
cool=(.23,.43,1)
bulb=material('Luz',warm,emit=10)
b.ops.object.camera_add()
cam=s.camera=b.context.object
cam.data.lens=19
cam.data.sensor_fit='HORIZONTAL'
def view(x,y,z,yaw,pitch):
    cam.location=(x,y,z)
    cam.rotation_euler=(math.radians(90+pitch),0,-math.radians(yaw))
def steps():
    for i in range(10):
        y=i*.30
        z=1.53-i*.17
        box((.02,y+.15,z-.13),(2.04,.30,.26),stone)
        box((.02,y+.288,z+.001),(2.03,.023,.003),steel,.001)
        box((.02,y+.247,z+.001),(2.03,.028,.003),joint,.001)
        box((2.11,y+.15,z-.13),(2,.30,.26),stone)
    box((1,-1,1.57),(4,2,.26),stone)
    for i in range(5):
        for j in range(3):
            box((-.59+i*.82,3.4+j*.8,-.08),(.818,.798,.16),stone,.002)
    for k in range(2):
        for i in range(6):
            for j in range(3):
                y=-1.25+i*1.25
                z=.8+j*1.8
                x=-1.1+k*4.3
                box((x,y,z),(.2,1.249,1.799),concrete,.004)
                if not k:
                    for dy in [-.44,.44]:
                        for dz in [-.61,.61]:
                            bar((-1.001,y+dy,z+dz),(-.998,y+dy,z+dz),joint,.016)
    box((1,2,5.2),(5,8,.24),concrete)
    box((1,5.44,.39),(4.4,.12,.78),concrete)
    box((1,5.44,4.58),(4.4,.12,1.3),concrete)
    for x in [-.78,2.88]:
        box((x,5.45,2.35),(.465,.14,3.15),concrete)
    for x in [-.55,.51,1.57,2.63]:
        box((x,5.43,2.36),(.055,.14,3.2),dark)
    for z in [.8,3.92]:
        box((1.04,5.45,z),(3.25,.16,.06),dark)
    box((1.04,5.36,.77),(3.25,.3,.06),stone)
    skyline((1.1,5.86,2.26),5.35,4.08,(390,69,1020,394))
    for x in [-.89,1.07]:
        bar((x,-1,2.59),(x,0,2.59),steel,.042)
        bar((x,0,2.59),(x,3,.89),steel,.042)
        bar((x,3,.89),(x,3.24,.89),steel,.042)
        for i in range(4):
            y=.14+i*.96
            z=2.59-y*1.7/3
            if x<0:
                bar((-1,y,z-.12),(x,y,z-.12),steel,.017)
                bar((-1,y,z-.12),(-.98,y,z-.12),steel,.057)
                bar((x,y,z-.12),(x,y,z),steel,.017)
            else:
                bar((x,y,z-1.2),(x,y,z),steel,.032)
        if x>0:
            for dz in [.24,.5,.74]:
                bar((x,-.04,2.59-dz),(x,3.22,.89-dz-.12),steel,.016)
            bar((x,-.04,1.56),(x,-.04,2.59),steel,.035)
            bar((x,3.22,0),(x,3.22,.89),steel,.035)
    # Landing, fourth-floor door and dimensional floor marker
    box((3.07,4.27,1.24),(.1,1.63,2.48),dark)
    door=material('Porta',(.16,.068,.034),.45,noise=8)
    box((3,4.27,1.2),(.08,1.49,2.4),door)
    box((2.95,4.66,1.05),(.04,.08,.42),steel)
    bar((2.94,4.66,1.09),(2.84,4.66,1.09),steel)
    bar((2.84,4.66,1.09),(2.84,4.48,1.09),steel)
    box((2.95,4.27,.012),(.025,1.49,.024),bulb)
    b.ops.object.text_add(location=(2.93,4.27,1.71),rotation=(pi/2,0,-pi/2))
    o=finish(b.context.object,material('Latão',(.9,.56,.24),.28,.52))
    o.data.body='4'
    o.data.align_x=o.data.align_y='CENTER'
    o.data.size=.53
    o.data.extrude=.009
    for y,z in [(1.45,3.61),(4.23,3.15)]:
        box((-.92,y,z),(.16,1.84,.085),dark)
        box((-.92,y,z-.056),(.137,1.8,.037),bulb)
        light((-.89,y,z-.12),(-.74,y,z-2),warm,125,1.64,.12)
    light((1,5.27,2.32),(0,1,1),cool,295,3,2)
    light((.1,-.6,4.2),(.15,1.4,1.3),warm,135,2)
    light((2.35,4.25,3),(3,4.27,1.42),warm,78,1.1)
    def ease(a):
        u=min(1,max(0,a))
        return u*u*(3-2*u)
    for frame in range(1,91):
        t=(frame-1)/89
        y=-1.15+5.32*(1-(1-min(t/.855,1)**1.32)**1.48)
        ramp=lambda v: (v+math.sqrt(v*v+.055))*.5
        z=1.53+1.7*(1-(ramp(y)-ramp(y-3))/3)
        view(1.25*ease((t-.69)/.31),y,z,4+83*ease((t-.61)/.39),
             -20-11*ease(t/.37)+31*ease((t-.48)/.48))
        for prop in ['location','rotation_euler']:
            cam.keyframe_insert(data_path=prop,frame=frame)

if args[0]=='gift':
    exec(compile(open('tools/blender/gift.py',encoding='utf8').read(),'gift.py','exec'))
elif args[0]=='stairs':
    steps()
else:
    exec(compile(open('tools/blender/roof.py',encoding='utf8').read(),'roof.py','exec'))
if args[0]!='gift':
    s.frame_end=90
    s.render.filepath=out+args[0]
    b.ops.wm.save_as_mainfile(filepath=out+args[0]+'.blend')
if args[0]=='stairs' and not preview:
    b.ops.render.render(animation=True)
elif args[0]!='gift':
    for f in ([1,24,48,63,75,90] if args[0]=='stairs' else [1,2]):
        s.frame_set(f)
        if args[0]=="roof" and f==2:
            s.render.resolution_x,s.render.resolution_y=900,1920
            cam.data.sensor_fit="VERTICAL"
        s.render.filepath=out+args[0]+'-study'+str(f)+'.jpg'
        b.ops.render.render(write_still=True)
