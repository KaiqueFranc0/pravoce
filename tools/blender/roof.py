# Test terrace, two camera positions. Reuses material definitions in build.py.
s.render.resolution_x=1920
s.render.resolution_y=1080
s.view_settings.exposure=-.48
s.eevee.use_raytracing=False
s.eevee.taa_render_samples=8 if preview else 80
s.world.color=(.085,.128,.25)
skyline((0,7.1,4.9),18,8.85,(391,0,1435,385))
box((-3.9,5.5,.61),(10.5,.3,1.22),concrete,.022)
box((-3.9,5.5,1.23),(10.5,.325,.04),steel)
box((5.9,5.5,.61),(5,.3,1.22),concrete,.022)
for i in range(-8,9):
    for j in range(-3,7):
        box((i,j,-.08),(.996,.996,.16),stone,.006)
before=set(b.context.scene.objects)
for x in [1.83,4.01]:
    box((x,4.94,1.55),(.36,3.66,3.1),concrete,.016)
box((2.92,4.82,3.18),(3,4.45,.25),concrete,.018)
box((2.92,5.82,1.55),(2, .2,3.1),concrete)
box((2.92,3.45,3.01),(1.52,.18,.08),dark)
box((2.92,3.45,2.95),(1.48,.15,.055),bulb)
for x in [2.02,3.82]:
    box((x,3.31,1.51),(.045,.06,3.02),dark)
    xx=x+(.106 if x<3 else -.106)
    bar((xx,3.42,1.03),(xx,3.88,1.03),steel,.038)
    bar((xx,3.88,1.03),(xx,5.6,.03),steel,.038)
    for y in [3.56,4.66]:
        z=1.03-max(0,y-3.88)*.58
        bar((x,y,z),(xx,y,z),steel,.02)
box((2.92,3.31,.014),(1.77,.14,.028),steel)
for obj in set(b.context.scene.objects)-before:
    obj.location.x-=.56
bench=box((0,-.1,.406),(3.75,1.14,.812),stone,.032)
light((2.35,3.45,2.86),(2.9,3.89,.1),warm,220,1.44,.26)
light((2.32,4.75,1.2),(2.25,2.62,.4),warm,94,1)
light((-1,2,6),(0,2,0),cool,350,6)
light((2,-1,2.66),(0,-.1,.7),warm,116,1.6)
light((-1,-2,2.3),(0,0,1),(.96,.71,.55),40,1)
for f,yaw,pitch,lens in [(1,0,-3,23),(2,14,-1,19)]:
    bench.location.z=.406 if f==1 else .12
    bench.keyframe_insert(data_path="location",frame=f)
    cam.data.lens=lens
    cam.data.keyframe_insert(data_path='lens',frame=f)
    view(-.5 if f==2 else 0,-2.52,1.56,yaw,pitch)
    for p in ['location','rotation_euler']:
        cam.keyframe_insert(data_path=p,frame=f)
