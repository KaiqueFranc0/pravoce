"""Render the non-WebGL opening from the closed gift.blend."""
import bpy, os
from math import pi, sin

s = bpy.context.scene
lid, key = (s.objects[name] for name in ('Lid', 'Key'))
s.eevee.taa_render_samples = 12
s.render.resolution_percentage = 80

def ease(t, a, b):
    u = min(1, max(0, (t-a)/(b-a)))
    return u*u*(3-2*u)

for frame in range(42):
    t = frame/41
    lift = ease(t, .08, .45)
    drift = ease(t, .31, .76)
    rise = ease(t, .39, .89)
    lid.location = (-1.24*drift, 1.55*drift, 1.42+1.38*lift-1.1*drift)
    lid.rotation_euler = (-.74*drift, -.37*lift, -.25*drift)
    lid.scale = (max(.001,1-ease(t,.49,.76)),)*3
    for part in lid.children:
        part.hide_render = t >= .76
    key.location.z = .61+1.95*rise+.105*sin(pi*ease(t,.75,1))
    key.rotation_euler = (0, .42*rise, (1-rise)*2.8)
    s.render.filepath = os.path.abspath(f'.local/render/opening{frame:02}.png')
    bpy.ops.render.render(write_still=True)
