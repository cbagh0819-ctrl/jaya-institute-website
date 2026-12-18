import os
import math
import bpy

# Clear default scene
bpy.ops.wm.read_factory_settings(use_empty=True)

PROJECT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
IMG_DIR = os.path.join(PROJECT_DIR, "public", "images")
OUT_DIR = os.path.join(PROJECT_DIR, "public", "models")
os.makedirs(OUT_DIR, exist_ok=True)
OUT_GLB = os.path.join(OUT_DIR, "jaya-campus.glb")


def make_pbr_mat(name, base_color=(0.8, 0.8, 0.8, 1.0), metallic=0.0, roughness=0.45, emission=None, emission_strength=0.0, alpha=1.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    bsdf = nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = base_color
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if "Alpha" in bsdf.inputs:
        bsdf.inputs["Alpha"].default_value = alpha
    if emission and "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = emission
        bsdf.inputs["Emission Strength"].default_value = emission_strength
    if alpha < 1.0:
        mat.blend_method = "BLEND" if hasattr(mat, "blend_method") else "OPAQUE"
    return mat


def make_image_mat(name, img_filename, roughness=0.35, emission_strength=0.35):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    bsdf = nodes.get("Principled BSDF")
    bsdf.inputs["Roughness"].default_value = roughness

    img_path = os.path.join(IMG_DIR, img_filename)
    if os.path.exists(img_path):
        tex_node = nodes.new("ShaderNodeTexImage")
        tex_node.image = bpy.data.images.load(img_path)
        links.new(tex_node.outputs["Color"], bsdf.inputs["Base Color"])
        if "Emission Color" in bsdf.inputs:
            links.new(tex_node.outputs["Color"], bsdf.inputs["Emission Color"])
            bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat


def add_box(name, loc, scale, mat, rot=(0.0, 0.0, 0.0)):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc, rotation=rot)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = scale
    if mat:
        obj.data.materials.append(mat)
    return obj


def add_plane_photo(name, loc, size_xy, rot, mat):
    bpy.ops.mesh.primitive_plane_add(size=1.0, location=loc, rotation=rot)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = (size_xy[0], size_xy[1], 1.0)
    if mat:
        obj.data.materials.append(mat)
    return obj


def add_cyl(name, loc, radius, depth, mat, rot=(0.0, 0.0, 0.0), verts=20):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=radius, depth=depth, location=loc, rotation=rot)
    obj = bpy.context.active_object
    obj.name = name
    if mat:
        obj.data.materials.append(mat)
    return obj


# Materials
mat_floor = make_pbr_mat("FloorTile", (0.11, 0.14, 0.21, 1.0), metallic=0.25, roughness=0.25)
mat_wood = make_pbr_mat("DeskWood", (0.42, 0.22, 0.10, 1.0), metallic=0.0, roughness=0.55)
mat_steel = make_pbr_mat("BrushedSteel", (0.82, 0.85, 0.90, 1.0), metallic=0.9, roughness=0.22)
mat_dark_metal = make_pbr_mat("DarkMetal", (0.08, 0.10, 0.14, 1.0), metallic=0.75, roughness=0.32)
mat_wall_green = make_pbr_mat("WallGreen", (0.16, 0.42, 0.34, 1.0), metallic=0.0, roughness=0.65)
mat_wall_cream = make_pbr_mat("WallCream", (0.90, 0.84, 0.72, 1.0), metallic=0.0, roughness=0.65)
mat_glass = make_pbr_mat("GlassTint", (0.12, 0.32, 0.65, 1.0), metallic=0.05, roughness=0.08, alpha=0.28)
mat_chair_orange = make_pbr_mat("ChairOrange", (0.92, 0.38, 0.10, 1.0), metallic=0.0, roughness=0.45)
mat_chair_black = make_pbr_mat("ChairBlack", (0.08, 0.08, 0.10, 1.0), metallic=0.0, roughness=0.5)
mat_neon_orange = make_pbr_mat("NeonOrange", (1.0, 0.45, 0.08, 1.0), emission=(1.0, 0.45, 0.08, 1.0), emission_strength=3.5)
mat_neon_cyan = make_pbr_mat("NeonCyan", (0.06, 0.65, 0.95, 1.0), emission=(0.06, 0.65, 0.95, 1.0), emission_strength=3.5)
mat_neon_green = make_pbr_mat("NeonGreen", (0.06, 0.75, 0.48, 1.0), emission=(0.06, 0.75, 0.48, 1.0), emission_strength=3.0)
mat_screen_glow = make_pbr_mat("ScreenGlow", (0.10, 0.40, 0.85, 1.0), emission=(0.15, 0.55, 0.98, 1.0), emission_strength=1.8)
mat_ac_white = make_pbr_mat("ACWhite", (0.92, 0.94, 0.97, 1.0), metallic=0.1, roughness=0.3)

# Real Google Maps Photo Materials
mat_photo_signboard = make_image_mat("PhotoSignboard", "exterior-signboard.jpg", roughness=0.3, emission_strength=0.45)
mat_photo_lab = make_image_mat("PhotoACLab", "ac-computer-lab.jpg", roughness=0.3, emission_strength=0.38)
mat_photo_hall = make_image_mat("PhotoTypeHall", "typewriting-hall.jpg", roughness=0.3, emission_strength=0.38)

# 1. Main Floor Platform & Tri-Color Neon Perimeter (Blender Z-up)
add_box("CampusFloor", (0, 0, -0.08), (5.8, 4.0, 0.16), mat_floor)
add_box("NeonFront", (0, -2.01, 0.01), (5.84, 0.05, 0.05), mat_neon_orange)
add_box("NeonLeft", (-2.91, 0, 0.01), (0.05, 4.04, 0.05), mat_neon_cyan)
add_box("NeonRight", (2.91, 0, 0.01), (0.05, 4.04, 0.05), mat_neon_green)

# 2. Corner Steel Pillars & Roof Frame
for idx, (px, py) in enumerate([(-2.82, -1.92), (2.82, -1.92), (-2.82, 1.92), (2.82, 1.92)]):
    add_box(f"Pillar_{idx}", (px, py, 1.38), (0.12, 0.12, 2.76), mat_steel)

add_box("RoofSlab", (0, 0, 2.82), (5.86, 4.04, 0.14), mat_dark_metal)

# 3. Front Signboard Header (using real Google Maps exterior signboard photo!)
add_box("SignboardBacking", (0, -1.92, 2.52), (5.6, 0.14, 0.62), mat_dark_metal)
add_plane_photo("SignboardPhoto", (0, -2.00, 2.52), (5.4, 0.56), (math.radians(90), 0, 0), mat_photo_signboard)

# 4. Back Wall & Side Walls (Signature Green + Cream accent)
add_box("BackWall", (0, 1.94, 1.36), (5.64, 0.10, 2.72), mat_wall_green)
add_box("LeftWall", (-2.84, 0.3, 1.36), (0.10, 3.3, 2.72), mat_wall_cream)
add_box("RightGlassWall", (2.84, 0.0, 1.36), (0.04, 3.7, 2.65), mat_glass)

# Entrance Stainless Steel Railing (inspired by exterior-signboard.jpg)
add_cyl("RailPost1", (-2.6, -2.15, 0.42), 0.025, 0.84, mat_steel)
add_cyl("RailPost2", (-1.1, -2.15, 0.42), 0.025, 0.84, mat_steel)
add_cyl("RailTopBar", (-1.85, -2.15, 0.84), 0.025, 1.56, mat_steel, rot=(0, math.radians(90), 0))

# 5. Back Wall Framed Real Photos + Wall-Mounted Split AC & TV
add_box("FrameLab", (-1.45, 1.87, 1.55), (1.75, 0.05, 1.15), mat_dark_metal)
add_plane_photo("PhotoLabWall", (-1.45, 1.84, 1.55), (1.65, 1.05), (math.radians(90), 0, 0), mat_photo_lab)

add_box("FrameHall", (1.45, 1.87, 1.55), (1.75, 0.05, 1.15), mat_dark_metal)
add_plane_photo("PhotoHallWall", (1.45, 1.84, 1.55), (1.65, 1.05), (math.radians(90), 0, 0), mat_photo_hall)

# Split AC Unit on Back Wall
add_box("SplitAC", (0, 1.82, 2.38), (1.15, 0.22, 0.30), mat_ac_white)
add_box("SplitACVent", (0, 1.71, 2.28), (1.02, 0.03, 0.05), mat_dark_metal)

# 6. Left Side: Manual Typewriting Desks & 3D Typewriters
add_box("TypingDesk", (-1.95, 0.15, 0.38), (0.78, 2.45, 0.76), mat_wood)
for i, ty in enumerate([-0.65, 0.15, 0.95]):
    # Typewriter body
    add_box(f"TypewriterBase_{i}", (-1.90, ty, 0.84), (0.38, 0.42, 0.16), mat_dark_metal)
    # Typewriter carriage
    add_cyl(f"TypewriterRoller_{i}", (-2.04, ty, 0.94), 0.04, 0.40, mat_steel, rot=(math.radians(90), 0, 0), verts=14)
    # Chair
    add_cyl(f"TypingChairBase_{i}", (-1.25, ty, 0.24), 0.20, 0.48, mat_chair_orange, verts=16)

# 7. Right Side: Computer Lab Workstations (Monitors + Keyboards + Chairs)
add_box("ComputerDesk", (1.95, 0.15, 0.38), (0.78, 2.45, 0.76), mat_wood)
for i, cy in enumerate([-0.65, 0.15, 0.95]):
    # Monitor stand & screen
    add_box(f"MonitorStand_{i}", (2.10, cy, 0.86), (0.08, 0.10, 0.20), mat_dark_metal)
    add_box(f"MonitorBody_{i}", (2.06, cy, 1.04), (0.04, 0.56, 0.34), mat_dark_metal)
    add_box(f"MonitorScreen_{i}", (2.035, cy, 1.04), (0.01, 0.52, 0.30), mat_screen_glow)
    # Keyboard
    add_box(f"Keyboard_{i}", (1.76, cy, 0.78), (0.16, 0.42, 0.02), mat_dark_metal)
    # Chair
    add_cyl(f"CompChair_{i}", (1.28, cy, 0.24), 0.20, 0.48, mat_chair_black, verts=16)

# 8. Center Front: Interactive Brushed-Aluminum Admission Kiosk
add_box("KioskBase", (0.0, -0.85, 0.45), (1.18, 0.68, 0.90), mat_steel)
add_box("KioskAccent", (0.0, -1.20, 0.45), (0.90, 0.02, 0.18), mat_neon_cyan)
add_box("KioskTabletFrame", (0.0, -0.88, 0.98), (1.18, 0.74, 0.06), mat_dark_metal, rot=(math.radians(-32), 0, 0))
add_box("KioskScreen", (0.0, -0.90, 1.015), (1.08, 0.64, 0.02), mat_screen_glow, rot=(math.radians(-32), 0, 0))

# Export packed GLB
bpy.ops.export_scene.gltf(
    filepath=OUT_GLB,
    export_format="GLB",
    export_yup=True,
    export_texcoords=True,
    export_normals=True,
    export_materials="EXPORT",
)
print("EXPORTED_GLB:", OUT_GLB, "SIZE:", os.path.getsize(OUT_GLB))
