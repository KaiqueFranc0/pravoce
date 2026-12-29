"""Estudo de enquadramento. Não salva nem altera a maquete da escada."""
from pathlib import Path
source = Path('tools/blender/build.py').read_text(encoding='utf8')
exec(compile(source.split("if args[0]=='gift':")[0], 'build.py','exec'))
steps()
cam.animation_data_clear()
box((1,-1.9,3.3),(4.2,.18,3.5),concrete)
light((.86,-.85,3.9),(.4,-1.85,2.8),warm,100,1.6)
s.view_settings.exposure=-1.45
for obj in s.objects:
    if obj.type=='FONT': obj.data.body='T'
    if obj.active_material and obj.active_material.name=='Vista':
        obj.scale.y=5.12
        obj.location.z=2.74
    if obj.type=='LIGHT' and obj.location.y>5: obj.data.energy=175

wood=material('Nogueira',(.18,.059,.018),.38,noise=12)
gold=material('Latão fosco',(.96,.53,.16),.29,.69)
paper=material('Marfim',(.98,.84,.61),noise=115)
flap=material('Dobra',(.98,.90,.72),noise=142)
wax=material('Lacre',(.29,.005,.009),.45)
box((1.69,3.99,.84),(.52,1.32,.07),wood,.012)
box((1.69,3.99,.798),(.49,1.29,.015),gold,.003)
for x in [1.5,1.88]:
    for y in [3.43,4.55]:
        box((x,y,.4),(.043,.043,.8),dark)

# Envelope dobrado em um expositor baixo, inclinado em direção à câmera.
b.ops.object.empty_add(type='PLAIN_AXES',location=(1.75,3.94,1.002))
env=b.context.object
env.rotation_euler=(0,-.34,.73)
def attach(o):
    o.parent=env
    return o
attach(box((0,0,0),(.012,.422,.264),paper,.004))
def fold(points,m):
    mesh=b.data.meshes.new('Papel')
    mesh.from_pydata(points,[],[list(range(len(points)))])
    o=b.data.objects.new('Aba',mesh)
    s.collection.objects.link(o)
    o.modifiers.new('Espessura','SOLIDIFY').thickness=.001
    attach(finish(o,m,.00035))
fold([(.007,-.21,-.131),(.007,.21,-.131),(.01,0,.018)],flap)
fold([(.008,-.21,.131),(.012,0,-.026),(.008,.21,.131)],flap)
attach(bar((.012,0,-.016),(.022,0,-.016),wax,.033))
b.ops.mesh.primitive_torus_add(major_radius=.029,minor_radius=.003,location=(.022,0,-.016),rotation=(0,pi/2,0))
attach(finish(b.context.object,wax))
for i in range(4):
    t=pi*i/4
    r=.017 if i%2==0 else .009
    attach(bar((.023,-r*cos(t),-.016-r*sin(t)),(.023,r*cos(t),-.016+r*sin(t)),gold,.0016))
light((2.18,4.38,1.84),(1.78,3.88,1),(1,.69,.41),31,.28)
light((1.8,3.35,2.6),(0,2,.4),(.48,.61,1),90,1.6)
s.render.resolution_percentage=100
s.eevee.taa_render_samples=8
# Articulação na dobra superior, com o lacre preso à aba.
b.ops.object.empty_add(type='PLAIN_AXES')
hinge=attach(b.context.object)
hinge.location=(.008,0,.131)
for obj in list(env.children):
    if obj==hinge or obj.type!='MESH': continue
    if obj.name.startswith('Aba') and obj.data.vertices[0].co.z<0: continue
    if obj.active_material==paper: continue
    obj.parent=hinge
    obj.location-=hinge.location
for side in [-1,1]:
    fold([(.007,side*.21,-.13),(.007,side*.21,.131),(.008,0,-.024)],paper)
note=attach(box((.00648,0,0),(.00065,.386,.232),flap,.0002))
for frame,angle,height in [(1,0,0),(8,0,0),(30,-2.74,0),(38,-2.82,.025),(65,-2.82,.30)]:
    hinge.rotation_euler.y=angle
    hinge.keyframe_insert(data_path='rotation_euler',frame=frame)
    note.location.z=height
    note.location.x=.00648+max(0,height-.16)*.52
    note.keyframe_insert(data_path='location',frame=frame)
s.frame_start=1
s.frame_end=65
s.render.fps=30
s.render.image_settings.quality=90
for name,w,h,lens,eye,target in [
 ('desktop',1366,768,31,(2.86,4.99,1.42),(1.7,3.74,1.20)),
 ('celular',540,1168,30,(2.86,4.99,1.42),(1.70,3.87,1.18))]:
    cam.data.lens=lens
    cam.data.sensor_fit='AUTO'
    cam.location=eye
    cam.rotation_euler=(Vector(target)-Vector(eye)).to_track_quat('-Z','Y').to_euler()
    s.render.resolution_x,s.render.resolution_y=w,h
    s.render.filepath=str(Path('.local/ground-motion',name+'-').resolve())
    b.ops.render.render(animation=True)
