"""Build the GLB and render both accessible fallback states."""
from mathutils.geometry import interpolate_bezier
wine=material('Papel vinho',(.26,.006,.014),.49)
ribbon=material('Cetim',(.94,.55,.245),.29,.39)
brass=material('Latão',(.94,.52,.105),.24,.72)
velvet=material('Veludo',(.048,.004,.01),.95)
def group(name,location):
    obj=b.data.objects.new(name,None)
    s.collection.objects.link(obj)
    obj.location=location
    return obj
lid=group('Lid',(0,0,1.42))
key=group('Key',(0,0,.81))
box((0,0,.05),(2,2,.10),wine,.02)
box((0,0,1.11),(1.89,1.89,.17),velvet,.055)
for d in [-1,1]:
    box((0,d*.968,.72),(2,.064,1.44),wine,.015)
    box((d*.968,0,.72),(.064,1.88,1.44),wine,.012)
    box((0,d*1.004,.72),(.36,.012,1.44),ribbon,.005)
    box((d*1.004,0,.72),(.012,.36,1.44),ribbon,.005)
    box((0,d*1.047,.19),(.36,.012,.38),ribbon,.005).parent=lid
    box((d*1.047,0,.19),(.012,.36,.38),ribbon,.005).parent=lid
box((0,0,.19),(2.08,2.08,.38),wine,.023).parent=lid
box((0,0,.384),(.36,2.09,.012),ribbon,.005).parent=lid
box((0,0,.39),(2.09,.36,.012),ribbon,.005).parent=lid
box((0,0,.55),(.31,.37,.29),ribbon,.11).parent=lid

def satin(points,side,tail=False):
    # A curved strip with variable width, rolled edges and a pinched knot.
    curve=[]
    for i in range(0,len(points)-1,3):
        curve+=interpolate_bezier(*[Vector(p) for p in points[i:i+4]],19)[:-1]
    curve.append(Vector(points[-1]))
    vertices,faces=[],[]
    for i,p in enumerate(curve):
        t=i/(len(curve)-1)
        tangent=(curve[min(i+1,len(curve)-1)]-curve[max(i-1,0)]).normalized()
        axis=Vector((.88,.45,.045)) if tail else Vector((0,1,.32*cos(pi*t)))
        normal=tangent.cross(axis).normalized()
        across=normal.cross(tangent)
        for j in range(9):
            u=j/4-1
            width=.15 if tail else .08+.118*sin(pi*t)
            v=p+across*u*width+normal*(.017*u*u+.012*cos(2*pi*u)*(1-sin(pi*t)))
            if tail and t>.9:
                v+=tangent*(t-.9)*abs(u)*.79
            vertices.append((v.x*side,v.y,v.z))
            k=len(vertices)-1
            if i and j: faces.append((k-10,k-9,k,k-1))
    mesh=b.data.meshes.new('Fita')
    mesh.from_pydata(vertices,[],faces)
    for poly in mesh.polygons: poly.use_smooth=True
    o=b.data.objects.new('Fita',mesh)
    s.collection.objects.link(o)
    o.parent=lid
    o.modifiers.new('Espessura','SOLIDIFY').thickness=.012
    finish(o,ribbon,.003)
for d in [-1,1]:
    satin([(.04,0,.57),(.34,.08,.87),(.75,.12,1.23 if d<0 else 1.14),(.94,.04,.85),
           (1.14,-.06,.42),(.56,-.12,.38),(.06,-.04,.52)],d)
    satin([(.03,-.08,.58),(.33,-.26,.64),(.56,-.54,.46),(.64,-.86,.45),
           (.68,-1.16,.45),(.42,-1.14,.26),(.53,-1.22,.11 if d>0 else .24)],d,True)
def ring(x,z,r,t):
    b.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=t,major_segments=40,minor_segments=10,
        location=(x,0,z),rotation=(pi/2,0,0))
    o=finish(b.context.object,brass)
    o.parent=key
    for poly in o.data.polygons: poly.use_smooth=True
ring(0,.405,.22,.047)
ring(0,.405,.15,.014)
for x in [-.17,.17]: ring(x,.267,.078,.024)
bar((0,0,-.67),(0,0,.213),brass,.055).parent=key
for z,r in [(.12,.095),(.055,.082),(-.37,.07),(-.62,.069)]:
    bar((0,0,z-.024),(0,0,z+.024),brass,r).parent=key
for z,w in [(-.42,.205),(-.49,.124),(-.56,.24)]:
    box((w/2,0,z),(w,.09,.075),brass,.009).parent=key

b.ops.export_scene.gltf(filepath=os.path.abspath('public/models/gift.glb'),export_apply=True,
    export_format='GLB',export_animations=False,export_cameras=False)
cam.data.type='ORTHO'
cam.data.ortho_scale=5
cam.location=(2.3,-8,4.35)
cam.rotation_euler=(Vector((0,0,2))-cam.location).to_track_quat('-Z','Y').to_euler()
s.render.resolution_x=s.render.resolution_y=860
s.render.film_transparent=True
s.render.image_settings.file_format='PNG'
s.render.image_settings.color_mode='RGBA'
s.view_settings.exposure=.25
light((3,-3,5),(0,0,1),(1,.67,.42),520,3)
light((-3,-1,3),(0,0,1),(.62,.74,1),250,2)
light((-1,3,4),(0,0,1),warm,690,2)
b.ops.wm.save_as_mainfile(filepath=out+'gift.blend')
for state in ['closed','open']:
    if state=='open':
        for o in lid.children: o.hide_render=True
        key.location.z=2.56
        key.rotation_euler.y=.42
    s.render.filepath=out+state+'.png'
    b.ops.render.render(write_still=True)
