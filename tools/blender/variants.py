"""Run in Blender with -- variants to render the four lower landings."""
from pathlib import Path

source=Path("tools/blender/door.py")
exec(compile(source.read_text(encoding="utf8"),str(source),"exec"))
scene=s
label = next(o for o in scene.objects if o.type == 'FONT')
vista = next(o for o in scene.objects if o.active_material and o.active_material.name == 'Vista')
door_light = next(o for o in scene.objects if o.type == 'LIGHT' and abs(o.location.x-2.24)<.01)
sky = next(o for o in scene.objects if o.type == 'LIGHT' and o.location.y > 5)
scene.render.resolution_percentage = 100
scene.eevee.taa_render_samples = 12
scene.render.image_settings.quality = 96
for i, (number, tint) in enumerate([
    ('3', (1, .51, .24)), ('2', (1, .32, .14)),
    ('1', (.50, .73, .59)), ('T', (1, .46, .17))
], start=1):
    label.data.body = number
    # Lower viewpoints see less sky. Keep architecture and camera path unchanged.
    vista.scale.y = 4.08 + i * .26
    vista.location.z = 2.26 + i * .12
    sky.data.energy = 295 - 32 * i
    door_light.data.color = tint
    door_light.data.energy = 82 if number != 'T' else 110
    render_descent(Path('.local/door-film',number))
