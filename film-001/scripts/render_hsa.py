import bpy, math, os
from mathutils import Vector

# Render the supplied HSA-700 STL without changing its geometry.
src = os.path.abspath(os.environ.get("HSA_STL", "public/models/HSA-700 U-01 V1.stl"))
out = os.path.abspath(os.environ.get("HSA_PREVIEW", "public/assets/hsa-700-preview.png"))
if not os.path.isfile(src):
    raise RuntimeError("Missing original HSA-700 STL: " + src)

bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)
try:
    bpy.ops.wm.stl_import(filepath=src)
except Exception:
    bpy.ops.import_mesh.stl(filepath=src)

objects=[o for o in bpy.context.scene.objects if o.type=="MESH"]
if not objects:
    raise RuntimeError("STL import produced no mesh objects.")
bpy.ops.object.select_all(action="DESELECT")
for o in objects:
    o.select_set(True)
bpy.context.view_layer.objects.active=objects[0]
bpy.ops.object.join()
model=bpy.context.view_layer.objects.active
model.name="HSA-700 U-01 V1 — original imported geometry"

# Centre the mesh for presentation only; do not alter shape, scale or proportions.
corners=[model.matrix_world @ Vector(c) for c in model.bound_box]
center=sum(corners, Vector())/8
model.location -= center
corners=[model.matrix_world @ Vector(c) for c in model.bound_box]
center=sum(corners, Vector())/8
radius=max((p-center).length for p in corners)
if radius <= 0:
    raise RuntimeError("The imported model has invalid bounds.")

mat=bpy.data.materials.new("BRUNO AERO | satin aerospace titanium")
mat.diffuse_color=(0.42,0.49,0.57,1)
mat.use_nodes=True
bs=mat.node_tree.nodes.get("Principled BSDF")
bs.inputs["Base Color"].default_value=(0.36,0.43,0.52,1)
bs.inputs["Metallic"].default_value=0.78
bs.inputs["Roughness"].default_value=0.29
model.data.materials.clear()
model.data.materials.append(mat)

scene=bpy.context.scene
scene.render.engine="BLENDER_EEVEE_NEXT" if "BLENDER_EEVEE_NEXT" in bpy.types.RenderSettings.bl_rna.properties["engine"].enum_items.keys() else "BLENDER_EEVEE"
scene.render.resolution_x=1080
scene.render.resolution_y=1200
scene.render.resolution_percentage=100
scene.render.image_settings.file_format="PNG"
scene.render.film_transparent=False
scene.world.color=(0.012,0.018,0.028)
scene.view_settings.view_transform="AgX"

def area(name, loc, energy, size, color):
    data=bpy.data.lights.new(name,"AREA")
    data.energy=energy
    data.shape="DISK"
    data.size=size
    data.color=color
    obj=bpy.data.objects.new(name,data)
    scene.collection.objects.link(obj)
    obj.location=Vector(loc)*radius
    direction=Vector((0,0,0))-obj.location
    obj.rotation_euler=direction.to_track_quat("-Z","Y").to_euler()
    return obj

area("Key | broad softbox", (2.4,-2.7,3.1), 1500, 2.6, (0.78,0.86,1.0))
area("Rim | cool edge", (-2.8,1.8,1.7), 1900, 2.0, (0.48,0.65,0.9))
area("Fill | neutral", (1.0,2.5,-1.2), 900, 2.4, (0.72,0.8,0.92))

cam_data=bpy.data.cameras.new("HSA-700 presentation camera")
cam=bpy.data.objects.new("HSA-700 presentation camera",cam_data)
scene.collection.objects.link(cam)
cam.location=Vector((1.7,-2.5,1.35)).normalized()*(radius*3.8)
cam.rotation_euler=(Vector((0,0,0))-cam.location).to_track_quat("-Z","Y").to_euler()
cam_data.type="ORTHO"
cam_data.ortho_scale=radius*2.65
scene.camera=cam

# Restrained atmospheric background and subtle bloom.
scene.use_nodes=True
nodes=scene.node_tree.nodes
links=scene.node_tree.links
nodes.clear()
rl=nodes.new("CompositorNodeRLayers")
gl=nodes.new("CompositorNodeGlare")
gl.glare_type="FOG_GLOW"
gl.threshold=1.6
gl.quality="HIGH"
comp=nodes.new("CompositorNodeComposite")
links.new(rl.outputs["Image"],gl.inputs["Image"])
links.new(gl.outputs["Image"],comp.inputs["Image"])
scene.render.filepath=out
os.makedirs(os.path.dirname(out),exist_ok=True)
bpy.ops.render.render(write_still=True)
print("Rendered authentic HSA-700 STL preview to",out)
