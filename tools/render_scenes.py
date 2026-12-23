"""Original ROMANDEWI still-life illustrations, modelled and rendered from code.
  blender -b --factory-startup -P tools/render_scenes.py -- <out_dir> <scale%> <samples> [scene ...]
These are illustrations. They do not show ROMANDEWI's premises, products or staff.
"""
import bpy, sys, math, random, os
from mathutils import Vector, noise, Matrix

args = sys.argv[sys.argv.index('--') + 1:]
OUT, SCALE, SAMPLES, ONLY = args[0], int(args[1]), int(args[2]), args[3:]

# ---------- materials ----------
def hexc(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return tuple(((x / 12.92) if x <= .04045 else ((x + .055) / 1.055) ** 2.4) for x in c) + (1,)

def mat(name, color='#ffffff', rough=.5, metal=0, bump=None, bump_strength=.2, sss=0, trans=0, ior=1.45, emit=None, estr=0, coat=0, sheen=0, mix=None, mixscale=4):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    def s(k, v):
        if k in b.inputs: b.inputs[k].default_value = v
    s('Base Color', hexc(color)); s('Roughness', rough); s('Metallic', metal); s('IOR', ior)
    s('Transmission Weight', trans); s('Coat Weight', coat); s('Sheen Weight', sheen); s('Subsurface Weight', sss)
    if sss: s('Subsurface Radius', (1, .5, .25)); s('Subsurface Scale', .06)
    if emit: s('Emission Color', hexc(emit)); s('Emission Strength', estr)
    tc = nt.nodes.new('ShaderNodeTexCoord')
    if mix:
        n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = mixscale; n.inputs['Detail'].default_value = 8
        r = nt.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position = .35; r.color_ramp.elements[1].position = .68
        r.color_ramp.elements[0].color = hexc(color); r.color_ramp.elements[1].color = hexc(mix)
        nt.links.new(tc.outputs['Object'], n.inputs['Vector']); nt.links.new(n.outputs[0], r.inputs[0]); nt.links.new(r.outputs[0], b.inputs['Base Color'])
    if bump:
        n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = bump; n.inputs['Detail'].default_value = 5
        bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump_strength; bp.inputs['Distance'].default_value = .02
        nt.links.new(tc.outputs['Object'], n.inputs['Vector']); nt.links.new(n.outputs[0], bp.inputs['Height']); nt.links.new(bp.outputs[0], b.inputs['Normal'])
    return m

def ramp_mat(name, stops, rough=.45, sss=.15, bump=None):
    m = mat(name, rough=rough, sss=sss, bump=bump, bump_strength=.12); nt = m.node_tree
    b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    a = nt.nodes.new('ShaderNodeAttribute'); a.attribute_name = 'grad'
    r = nt.nodes.new('ShaderNodeValToRGB'); e = r.color_ramp.elements
    e[0].position, e[0].color = stops[0][0], hexc(stops[0][1]); e[1].position, e[1].color = stops[-1][0], hexc(stops[-1][1])
    for p, c in stops[1:-1]: x = e.new(p); x.color = hexc(c)
    nt.links.new(a.outputs['Fac'], r.inputs[0]); nt.links.new(r.outputs[0], b.inputs['Base Color'])
    return m

def wood_mat(name, a, b_):
    m = mat(name, a, rough=.38, coat=.15); nt = m.node_tree
    b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1.1, 14, 14)
    n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 1.6; n.inputs['Detail'].default_value = 10; n.inputs['Distortion'].default_value = .6
    r = nt.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position = .3; r.color_ramp.elements[1].position = .72
    r.color_ramp.elements[0].color = hexc(a); r.color_ramp.elements[1].color = hexc(b_)
    bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .15; bp.inputs['Distance'].default_value = .01
    L = nt.links.new
    L(tc.outputs['Object'], mp.inputs[0]); L(mp.outputs[0], n.inputs['Vector']); L(n.outputs[0], r.inputs[0]); L(r.outputs[0], b.inputs['Base Color']); L(n.outputs[0], bp.inputs['Height']); L(bp.outputs[0], b.inputs['Normal'])
    return m

# ---------- geometry ----------
def obj(name, verts, faces, m, smooth=True, grad=None):
    me = bpy.data.meshes.new(name); me.from_pydata(verts, [], faces); me.update()
    if grad:
        at = me.attributes.new('grad', 'FLOAT', 'POINT')
        for i, g in enumerate(grad): at.data[i].value = g
    for p in me.polygons: p.use_smooth = smooth
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); me.materials.append(m)
    return o

def place(o, loc=(0, 0, 0), rot=(0, 0, 0), s=1):
    o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]; o.scale = (s, s, s) if not hasattr(s, '__len__') else s
    return o

def grid(nu, nv, f, m, name='grid', grad=None, wrap=False):
    vs = [f(i / (nu - 1), j / (nv - 1)) for i in range(nu) for j in range(nv)]
    fs = [(i*nv+j, (i+1)*nv+j, (i+1)*nv+j+1, i*nv+j+1) for i in range(nu-1) for j in range(nv-1)]
    g = [grad(i / (nu - 1), j / (nv - 1)) for i in range(nu) for j in range(nv)] if grad else None
    return obj(name, vs, fs, m, grad=g)

def lathe(profile, m, segs=96, sub=1, name='lathe'):
    vs, fs, n = [], [], len(profile)
    for k in range(segs):
        a = 2 * math.pi * k / segs
        vs += [(r * math.cos(a), r * math.sin(a), z) for r, z in profile]
    for k in range(segs):
        q = (k + 1) % segs
        fs += [(k*n+i, q*n+i, q*n+i+1, k*n+i+1) for i in range(n - 1)]
    o = obj(name, vs, fs, m)
    if sub: o.modifiers.new('s', 'SUBSURF').render_levels = sub
    return o

def empty(name='grp'):
    e = bpy.data.objects.new(name, None); bpy.context.scene.collection.objects.link(e); return e

def frangipani(loc, rot=(0, 0, 0), s=1, seed=0, pink=False):
    rnd = random.Random(seed); g = empty(); m = M['petal_pink' if pink else 'petal']
    for k in range(5):
        curl = .22 + rnd.uniform(-.05, .06)
        def f(u, v, curl=curl):
            w = .40 * (math.sin(math.pi * min(1, u * .93 + .035)) ** .62) * (.42 + .72 * u)
            x = (v - .5) * 2
            y = u * 1.0
            z = .30 * u - .26 * u * u * u + .10 * x * w * 2.1 - .10 * (x * x) * u * (1 - u * .4)
            z += curl * max(0, abs(x) - .62) * u * .55
            return (x * w + .10 * u * u, y + .02, z)
        p = grid(22, 15, f, m, 'petal', grad=lambda u, v: u + .10 * abs(v - .5))
        p.parent = g; p.rotation_euler = (math.radians(rnd.uniform(-4, 5)), math.radians(9), k * 2 * math.pi / 5 + rnd.uniform(-.05, .05))
        sd = p.modifiers.new('so', 'SOLIDIFY'); sd.thickness = .018
        p.modifiers.new('s', 'SUBSURF').render_levels = 2
    return place(g, loc, rot, s)

def leaf(loc, rot=(0, 0, 0), L=2, W=.5, bend=.5, s=1, m=None):
    def f(u, v):
        x = (v - .5) * 2; w = W * math.sin(math.pi * u ** .8) ** .85
        return (x * w, u * L, bend * math.sin(u * 2.4) * .8 + abs(x) * w * .30 + .015 * math.sin(u * 60 + abs(x) * 9) * abs(x))
    o = grid(90, 21, f, m or M['leaf'], 'leaf', grad=lambda u, v: abs(v - .5) * 2)
    o.modifiers.new('so', 'SOLIDIFY').thickness = .012; o.modifiers.new('s', 'SUBSURF').render_levels = 1
    return place(o, loc, rot, s)

def stone(loc, r=(1, .8, .4), rot=0, seed=0):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=6, radius=1); o = bpy.context.object
    for v in o.data.vertices:
        d = v.co.normalized(); n = noise.noise(d * .9 + Vector((seed * 7.1, 0, 0))) * .17 + noise.noise(d * 2.1 + Vector((0, seed * 3.3, 0))) * .04
        v.co = d * (1 + n)
    for p in o.data.polygons: p.use_smooth = True
    o.data.materials.append(M['stone']); return place(o, loc, (0, 0, rot), r)

def sweep_towel(path, width, m, thick=.10, seed=0, name='towel'):
    n = len(path); ny = 46
    vs, fs = [], []
    for i, (x, z) in enumerate(path):
        for j in range(ny):
            y = (j / (ny - 1) - .5) * width
            q = Vector((x * 1.3 + seed, y * 1.1, z * 1.3)); d = noise.noise(q) * .035
            vs.append((x + d, y + noise.noise(q + Vector((9, 0, 0))) * .03, z + d * .7))
    fs = [(i*ny+j, (i+1)*ny+j, (i+1)*ny+j+1, i*ny+j+1) for i in range(n-1) for j in range(ny-1)]
    o = obj(name, vs, fs, m); sd = o.modifiers.new('so', 'SOLIDIFY'); sd.thickness = thick; sd.offset = 0
    bv = o.modifiers.new('b', 'BEVEL'); bv.width = thick * .42; bv.segments = 3; bv.limit_method = 'ANGLE'
    o.modifiers.new('s', 'SUBSURF').render_levels = 1
    t = bpy.data.textures.new('terry', 'CLOUDS'); t.noise_scale = .022
    dp = o.modifiers.new('d', 'DISPLACE'); dp.texture = t; dp.strength = .022; dp.mid_level = .5
    return o

def towel_roll(loc, rot=(0, 0, 0), s=1, width=2.0, m=None, turns=4.2, seed=0):
    p = []
    for i in range(210):
        a = i / 209 * turns * 2 * math.pi; r = .05 + .115 * a / (2 * math.pi) * 1.0
        p.append((r * math.cos(a), r * math.sin(a)))
    return place(sweep_towel(p, width, m or M['towel'], .095, seed), loc, rot, s)

def towel_fold(loc, rot=(0, 0, 0), s=1, L=2.2, width=1.5, layers=4, m=None, seed=0):
    p = []; h = .135
    for k in range(layers):
        xs = [(-L/2 + L * i / 24) for i in range(25)]
        if k % 2: xs.reverse()
        p += [(x, k * h) for x in xs]
        if k < layers - 1:
            sx = 1 if k % 2 == 0 else -1
            p += [(sx * (L/2 + h/2 * math.sin(a) * 1.0), k * h + h/2 - h/2 * math.cos(a)) for a in [math.pi * t / 7 for t in range(1, 7)]]
    return place(sweep_towel(p, width, m or M['towel'], .11, seed), loc, rot, s)

def flame(loc, s=1, power=14):
    prof = [(0, 0), (.045, .03), (.075, .10), (.078, .17), (.058, .27), (.030, .37), (.010, .45), (0, .50)]
    f = lathe(prof, M['flame'], 32); place(f, loc, s=s); f.visible_shadow = False
    l = bpy.data.lights.new('fl', 'POINT'); l.energy = power; l.color = (1, .55, .24); l.shadow_soft_size = .09 * s
    o = bpy.data.objects.new('fl', l); bpy.context.scene.collection.objects.link(o); o.location = (loc[0], loc[1], loc[2] + .26 * s)

def candle(loc, r=.34, h=1.0, power=14, m=None):
    prof = [(0, 0), (r * .96, 0), (r, .03), (r, h - .05), (r * .97, h), (r * .88, h + .005), (r * .78, h - .05), (r * .3, h - .085), (0, h - .085)]
    place(lathe(prof, m or M['wax']), loc)
    w = lathe([(0, 0), (.014, 0), (.012, .16), (0, .165)], M['wick'], 12); place(w, (loc[0], loc[1], loc[2] + h - .09), (4, 3, 0))
    flame((loc[0], loc[1], loc[2] + h + .01), .82, power)

def bowl(loc, r=1.2, h=.62, m=None, water=True, foot=True, s=1):
    out = [(0, .0), (r * .34, 0), (r * .36, .05), (r * .33, .09)] if foot else [(0, 0), (r * .5, 0)]
    out += [(r * (.33 + .67 * math.sin(t * math.pi / 2) ** .9), .09 + (h - .09) * (1 - math.cos(t * math.pi / 2))) for t in [i / 14 for i in range(1, 15)]]
    out += [(r * 1.035, h + .015), (r * 1.02, h + .04), (r * .97, h + .025)]
    out += [(r * .955 * (.03 + .97 * math.sin(t * math.pi / 2) ** .9), .13 + (h - .13) * (1 - math.cos(t * math.pi / 2))) for t in [i / 14 for i in range(14, -1, -1)]]
    place(lathe(out, m or M['brass'], 128), loc, s=s)
    if water:
        zr = .80; rr = r * .955 * math.sin(math.acos(max(-1, 1 - (h * zr - .13) / (h - .13)))) ** .9
        place(lathe([(0, 0), (rr * .5, 0), (rr * 1.0, 0)], M['water'], 96), (loc[0], loc[1], loc[2] + h * zr * s), s=s)
        return loc[2] + h * zr * s
    return None

def bottle(loc, s=1, tall=1.0, m=None):
    r = .34; H = 1.05 * tall
    out = [(0, 0), (r * .92, 0), (r, .05), (r, H - .16), (r * .93, H - .05), (r * .60, H + .06), (r * .40, H + .12), (r * .38, H + .30), (r * .43, H + .31), (r * .43, H + .36), (r * .30, H + .36)]
    inn = [(r * .29, H + .30), (r * .30, H + .12), (r * .52, H + .01), (r * .86, H - .09), (r * .91, H - .18), (r * .91, .09), (r * .8, .06), (0, .06)]
    place(lathe(out + inn, m or M['amber']), loc, s=s)
    place(lathe([(0, .065), (r * .79, .065), (r * .90, .10), (r * .90, H * .66), (0, H * .66)], M['oil']), loc, s=s)
    place(lathe([(0, 0), (r * .27, 0), (r * .31, .26), (r * .30, .30), (0, .30)], M['cork']), (loc[0], loc[1], loc[2] + (H + .20) * s), s=s)

def cloth(size=14, amp=.16, m=None, z=0, seed=0, dir=.5, center=(0, 0), fall=2.6):
    def f(u, v):
        x, y = (u - .5) * size, (v - .5) * size
        a = x * math.cos(dir) + y * math.sin(dir); b = -x * math.sin(dir) + y * math.cos(dir)
        q = noise.noise(Vector((a * .55 + seed, b * .13, seed))); w = 1 - abs(noise.noise(Vector((a * .9, b * .22, seed + 4)))) * 2.4
        d = math.hypot(x - center[0], y - center[1]); k = min(1, max(.04, (d - .6) / fall))
        return (x, y, z + amp * k * (q * 1.1 + max(0, w) ** 3 * .75))
    o = grid(230, 230, f, m or M['linen'], 'cloth'); o.modifiers.new('s', 'SUBSURF').render_levels = 1; return o

def slab(loc, dim, m, bev=.03, rot=0):
    bpy.ops.mesh.primitive_cube_add(size=1); o = bpy.context.object; o.scale = dim; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    b = o.modifiers.new('b', 'BEVEL'); b.width = bev; b.segments = 4; o.data.materials.append(m)
    return place(o, loc, (0, 0, rot))

def kawung(loc, cols, rows, r=.62, m=None, rot=(90, 0, 0), t=.035):
    """Carved screen of interlocking circles: the four-petal kawung motif."""
    cu = bpy.data.curves.new('kawung', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = t; cu.bevel_resolution = 2; cu.extrude = .05
    d = r * math.sqrt(2)
    for i in range(cols):
        for j in range(rows):
            for off in (0, .5):
                sp = cu.splines.new('BEZIER'); sp.bezier_points.add(3); sp.use_cyclic_u = True
                cx, cy = (i + off - cols / 2) * d, (j + off - rows / 2) * d; k = .5523 * r
                P = [((r, 0), (0, k)), ((0, r), (-k, 0)), ((-r, 0), (0, -k)), ((0, -r), (k, 0))]
                for bp, (c, h) in zip(sp.bezier_points, P):
                    bp.co = (cx + c[0], cy + c[1], 0); bp.handle_right = (cx + c[0] + h[0], cy + c[1] + h[1], 0); bp.handle_left = (cx + c[0] - h[0], cy + c[1] - h[1], 0)
    o = bpy.data.objects.new('kawung', cu); bpy.context.scene.collection.objects.link(o); cu.materials.append(m or M['darkwood']); return place(o, loc, rot)

def area(loc, target, size, power, color=(1, .82, .64)):
    l = bpy.data.lights.new('a', 'AREA'); l.energy = power; l.size = size; l.color = color
    o = bpy.data.objects.new('a', l); bpy.context.scene.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()

def cam(loc, target, lens=60, f=2.8, focus=None):
    c = bpy.data.cameras.new('c'); c.lens = lens; o = bpy.data.objects.new('c', c); bpy.context.scene.collection.objects.link(o)
    o.location = loc; o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    c.dof.use_dof = True; c.dof.aperture_fstop = f * .16; c.dof.focus_distance = (Vector(focus or target) - Vector(loc)).length
    bpy.context.scene.camera = o

def bokeh(y=9, n=26, xr=(-7, 7), zr=(.4, 5), seed=1, s=.055):
    rnd = random.Random(seed)
    for _ in range(n):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=s * rnd.uniform(.6, 1.3), location=(rnd.uniform(*xr), y + rnd.uniform(-1, 1.5), rnd.uniform(*zr)))
        bpy.context.object.data.materials.append(M['bokeh'])

def world(color, strength):
    w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True
    b = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); b.inputs[0].default_value = hexc(color); b.inputs[1].default_value = strength

def wall(m, y=6):
    grid(2, 2, lambda u, v: ((u - .5) * 50, y, v * 26 - 6), m, 'wall')

def table(m, z=0):
    grid(2, 2, lambda u, v: ((u - .5) * 50, (v - .5) * 24, z), m, 'table')

M = {}
def materials():
    M.clear()
    M.update(
        petal=ramp_mat('petal', [(0, '#e79a1c'), (.20, '#f6c23c'), (.42, '#fdeebb'), (.62, '#fff8ef'), (1, '#fffaf5')]),
        petal_pink=ramp_mat('petalp', [(0, '#e8961a'), (.18, '#f7b53e'), (.40, '#fbd9b8'), (.68, '#f3b3bd'), (1, '#dc7f93')]),
        leaf=ramp_mat('leaf', [(0, '#7f9a4c'), (.07, '#3f6330'), (1, '#24452a')], rough=.32, sss=.05, bump=30),
        stone=mat('stone', '#17151a', rough=.30, bump=26, bump_strength=.10, mix='#2b272c', mixscale=3, coat=.35),
        towel=mat('towel', '#f6ead8', rough=.95, bump=120, bump_strength=.7, sheen=.5),
        towel_blush=mat('towelb', '#e2a6ae', rough=.95, bump=120, bump_strength=.7, sheen=.5),
        towel_burg=mat('towelr', '#6d1730', rough=.95, bump=120, bump_strength=.7, sheen=.4),
        linen=mat('linen', '#efdfc8', rough=.85, bump=260, bump_strength=.25, sheen=.3),
        blushcloth=mat('blushcloth', '#dba0a8', rough=.7, bump=260, bump_strength=.2, sheen=.4),
        silk=mat('silk', '#5c1027', rough=.42, bump=300, bump_strength=.08, sheen=.4),
        wax=mat('wax', '#fbeeda', rough=.42, sss=.9), waxb=mat('waxb', '#eab7ba', rough=.42, sss=.9),
        wick=mat('wick', '#1a1210', rough=.9), flame=mat('flame', '#ffb35a', emit='#ff9436', estr=9),
        brass=mat('brass', '#c98f45', rough=.24, metal=1, bump=9, bump_strength=.10),
        water=mat('water', '#ffffff', rough=.0, trans=1, ior=1.33, bump=1.6, bump_strength=.10),
        amber=mat('amber', '#b8560f', rough=.03, trans=1, ior=1.5), oil=mat('oil', '#e09a2c', rough=.02, trans=1, ior=1.4),
        cork=mat('cork', '#b58352', rough=.85, bump=40, mix='#8c5f38', mixscale=18),
        wood=wood_mat('wood', '#3a1d12', '#7c472a'), darkwood=wood_mat('dw', '#24100c', '#4b2417'), palewood=wood_mat('pw', '#a8774a', '#cfa172'),
        plaster=mat('plaster', '#3f0f1e', rough=.9, bump=3, bump_strength=.25, mix='#571729', mixscale=.5),
        creamwall=mat('creamwall', '#ecd8bd', rough=.95, bump=3, bump_strength=.2),
        blushwall=mat('blushwall', '#dfa7ab', rough=.95, bump=3, bump_strength=.2),
        glow=mat('glow', '#000000', emit='#ff9a5e', estr=.46), bokeh=mat('bokeh', '#000000', emit='#ffa552', estr=10),
        ceramic=mat('ceramic', '#f3e6d3', rough=.28, coat=.4, bump=5, bump_strength=.06),
    )

def dark_set(center=(0, 0), screen=True, tz=0):
    world('#2a0d14', .25); wall(M['plaster'], 7); table(M['wood'], tz)
    if screen:
        kawung((3.2, 6.1, 3.0), 9, 7, .78); grid(2, 2, lambda u, v: (-2.6 + u * 11.5, 6.6, v * 9 - 1.4), M['glow'], 'glow')
    area((-6, -1.5, 6), (1, 0, .5), 3.5, 420, (1, .78, .58)); area((5.5, 4.2, 4.5), (0, 0, .6), 2, 260, (1, .55, .42)); area((1, -7, 5), (1, 0, .5), 6, 90, (1, .8, .75))

def light_set(wm, tm, sun=1.0):
    world('#fff0dd', .42); wall(M[wm], 5.5); 
    if tm: table(M[tm])
    area((-6, -1, 5.5), (0, 0, .4), 2.2, 620 * sun, (1, .86, .70)); area((5, -5, 5), (0, 0, .4), 6, 130, (1, .88, .84))

# ---------- scenes ----------
def s_hero_evening():
    dark_set()
    slab((1.9, .35, .09), (5.0, 2.5, .18), M['darkwood'], .04, 4)
    towel_roll((3.95, .95, .74), (0, 0, 14), 1, 1.7, seed=1); towel_roll((2.80, .85, .74), (0, 0, 10), 1, 1.7, M['towel_blush'], seed=5); towel_roll((3.38, .95, 1.70), (0, 0, 12), .96, 1.6, seed=9)
    candle((.35, .5, .18), .33, 1.25); candle((-.42, .95, .18), .30, .78); candle((1.05, 1.15, .18), .27, 1.72)
    stone((1.15, -.42, .42), (.56, .43, .25), 15, 1); stone((1.2, -.40, .83), (.43, .35, .19), -20, 2); stone((1.18, -.42, 1.14), (.29, .24, .14), 40, 3)
    frangipani((2.25, -.55, .22), (4, -6, 20), .46, 1); frangipani((-.15, -.65, .06), (10, 4, 70), .42, 2, True); frangipani((3.45, -.62, .24), (8, 0, 10), .40, 3)
    leaf((3.6, -.6, .24), (0, 0, -52), 2.4, .42, .34); leaf((3.4, -.2, .22), (0, 0, -80), 2.0, .38, .4)
    bokeh(5.2, 16, (-9, -1), (.5, 4.2), 4, .04)
    cam((-.7, -8.6, 2.5), (-.05, .3, 1.35), 45, 1.6, (1.2, -.3, .8))

def s_hero_water():
    dark_set(tz=-.6); cloth(22, .22, M['silk'], .02, 3, .5, (1.9, .2), 2)
    z = bowl((2.1, .1, .05), 1.75, .80)
    for i, (x, y, r, k) in enumerate([(1.55, -.35, 20, 0), (2.55, .35, 100, 1), (2.45, -.65, 200, 0), (1.55, .65, 280, 1), (2.05, .05, 50, 0)]): frangipani((x, y, z - .02), (0, 0, r), .43, i + 20, bool(k))
    candle((4.35, 1.05, .05), .34, 1.35); candle((3.95, 1.75, .05), .3, .85); candle((.15, 1.75, .05), .3, 1.1)
    frangipani((.15, -.95, .16), (8, 0, 30), .48, 41); frangipani((3.6, -1.5, .18), (12, 0, 130), .44, 42, True)
    leaf((-.3, .1, .2), (0, 0, 130), 2.0, .42, .3); bokeh(5.2, 14, (-9, -1), (.8, 4.5), 9, .04)
    cam((-.8, -7.4, 4.3), (.2, .2, .75), 48, 1.8, (2.0, -.4, .8))

def s_hero_stones():
    dark_set(screen=True); slab((2.2, .2, .08), (4.6, 2.6, .16), M['palewood'], .05, -3)
    for i, (z, r) in enumerate([(.47, (.98, .78, .31)), (.98, (.78, .62, .25)), (1.39, (.58, .47, .20)), (1.72, (.40, .33, .15))]): stone((1.35 + (i % 2) * .05, -.05, z), r, i * 37, i + 11)
    frangipani((1.36, -.20, 1.98), (42, 0, 12), .46, 7, True)
    towel_fold((3.35, .55, .24), (0, 0, 8), .92, 2.0, 1.5, 4, seed=3); towel_fold((3.38, .58, .76), (0, 0, 5), .90, 1.95, 1.45, 4, M['towel_burg'], 7); frangipani((3.25, .1, 1.36), (6, 0, 50), .42, 8)
    candle((.05, .75, .16), .31, .95); candle((2.25, 1.25, .16), .28, 1.65); stone((.35, -.75, .22), (.42, .34, .17), 20, 31)
    leaf((-.1, -.2, .2), (0, 0, 125), 1.7, .36, .3); bokeh(5.2, 16, (-9, -1), (.5, 4.5), 14, .04)
    cam((-.9, -8.4, 2.3), (-.3, .2, 1.35), 50, 1.7, (1.4, -.2, 1.2))

def s_relaxing():
    light_set('creamwall', None); cloth(15, .20, M['linen'], 0, 2, .7, (0, 0), 2.2)
    towel_fold((0, .2, .10), (0, 0, 14), 1.1, 2.3, 1.7, 4, seed=1); towel_fold((.03, .22, .70), (0, 0, 10), 1.06, 2.25, 1.65, 4, M['towel_blush'], 4); towel_roll((.02, .2, 1.72), (0, 0, 98), .86, 2.0, seed=8)
    frangipani((-.35, -.72, 1.33), (30, 0, 15), .42, 3); frangipani((-1.55, -1.15, .10), (6, 0, 60), .52, 4); frangipani((1.35, -1.35, .10), (8, 0, 20), .46, 5, True)
    leaf((1.2, .2, .15), (0, 0, -60), 2.4, .5, .5); leaf((1.0, .6, .2), (0, 0, -30), 2.6, .5, .9)
    cam((-1.1, -8.2, 3.5), (.05, 0, .95), 62, 2.2, (-.2, -.7, 1.1))

def s_aroma():
    light_set('blushwall', 'palewood')
    bottle((-.45, .3, 0), 1.35, 1.15); bottle((.75, .75, 0), 1.2, .72); 
    bowl((.55, -.85, 0), .66, .36, M['ceramic'], False); frangipani((.55, -.85, .30), (0, 0, 10), .42, 2)
    candle((1.75, .15, 0), .36, .72, 9, M['waxb']); frangipani((-1.45, -.75, .06), (6, 0, 40), .5, 3, True)
    leaf((-.9, .8, .05), (12, 0, 38), 2.9, .55, 1.0); leaf((-1.0, .9, .05), (24, 0, 66), 2.4, .5, .9); leaf((-1.3, -.1, .04), (0, 0, 105), 1.7, .36, .25)
    cam((-.7, -8.0, 2.3), (.1, 0, .92), 62, 2.2, (-.4, 0, .9))

def s_tradisional():
    dark_set(screen=False, tz=-.6); kawung((0, 3.6, 2.7), 7, 6, .74); grid(2, 2, lambda u, v: ((u - .5) * 14, 4.3, v * 10 - 1), M['glow'], 'g')
    cloth(20, .14, M['silk'], .0, 6, 1.1, (0, 0), 2)
    bowl((.25, .35, .05), 1.12, .66, None, False)
    for i in range(9): frangipani((.25 + .52 * math.cos(i * 2.4) * (i / 9) ** .4, .35 + .52 * math.sin(i * 2.4) * (i / 9) ** .4, .60 + .10 * (1 - i / 9)), (12 * math.sin(i), 12 * math.cos(i), i * 50), .38, i + 60, i % 3 == 0)
    candle((-1.35, .75, .04), .32, 1.15); candle((1.75, .95, .04), .30, .8); frangipani((-.95, -.95, .10), (8, 0, 80), .46, 77); frangipani((1.35, -.85, .10), (8, 0, 20), .42, 78, True)
    leaf((-.4, -.6, .1), (0, 0, 118), 2.2, .28, .3); leaf((.9, -.4, .1), (0, 0, -112), 2.2, .28, .3)
    cam((-.5, -8.0, 3.0), (.1, .2, 1.05), 60, 2.0, (.2, -.2, .8))

def s_kaki():
    light_set('creamwall', 'wood', .9)
    z = bowl((0, .3, 0), 1.75, .86, M['ceramic'])
    for i, (x, y, r, k) in enumerate([(-.6, -.15, 20, 1), (.5, .15, 90, 0), (-.05, .95, 200, 1), (.25, -.55, 280, 1), (-.85, .7, 140, 0), (.95, .85, 10, 1)]): frangipani((x, y, z - .02), (0, 0, r), .40, i + 90, bool(k))
    towel_roll((2.75, .55, .57), (0, 0, 12), .95, 1.7, M['towel_blush'], seed=2); stone((-1.75, -1.15, .2), (.48, .38, .19), 10, 41); stone((-1.12, -1.5, .16), (.36, .28, .15), 60, 42); frangipani((1.45, -1.5, .06), (6, 0, 40), .46, 99)
    leaf((-1.9, .3, .05), (6, 0, 60), 2.3, .5, .6)
    cam((-.7, -7.6, 4.7), (.35, .05, .5), 47, 2.4, (0, -.3, .75))

def s_offer():
    """Three candles, three lengths of pause: 60, 90, 120."""
    world('#3a1019', .5); wall(M['plaster'], 4.2); table(M['silk'])
    slab((0, .1, .07), (4.6, 1.7, .14), M['darkwood'], .05)
    candle((-1.35, .1, .14), .40, .95, 12); candle((0, .1, .14), .40, 1.45, 12); candle((1.35, .1, .14), .40, 1.95, 12)
    frangipani((-.62, -.78, .20), (10, 0, 30), .40, 5); frangipani((2.0, -.62, .22), (10, 0, 100), .38, 6, True)
    area((-5, -2, 5), (0, 0, .8), 3, 260, (1, .74, .58)); area((4, -6, 4), (0, 0, 1), 5, 80, (1, .8, .78))
    cam((-.4, -8.6, 2.2), (.05, 0, 1.25), 62, 2.4, (0, -.2, 1.2))

def s_flower():
    light_set('blushwall', None, .9); cloth(14, .20, M['blushcloth'], 0, 8, .4, (0, 0), 1.6)
    frangipani((-.1, 0, .14), (14, -4, 10), 1.0, 1); frangipani((1.45, .85, .16), (6, 8, 80), .86, 2, True); frangipani((-1.55, 1.05, .16), (4, -10, 150), .84, 3)
    cam((-.5, -4.6, 3.6), (.05, .28, .3), 62, 2.2, (-.1, -.1, .4))

def s_lantern():
    dark_set(screen=False); kawung((0, 2.4, 2.8), 9, 7, .62); grid(2, 2, lambda u, v: ((u - .5) * 14, 3.3, v * 10 - 1), M['glow'], 'g')
    candle((-.75, .3, 0), .36, 1.5); candle((.15, .75, 0), .33, 2.1); candle((.55, -.15, 0), .34, .95)
    leaf((1.2, .4, .04), (10, 0, -50), 2.4, .5, .8); frangipani((-.2, -.8, .06), (8, 0, 40), .46, 6)
    cam((-.4, -7.6, 2.1), (.1, .2, 1.45), 60, 1.8, (0, 0, 1.2))

def s_stones():
    light_set('creamwall', None); cloth(14, .16, M['linen'], 0, 12, 1.0, (0, 0), 1.8)
    for i, (z, r) in enumerate([(.30, (1.02, .80, .30)), (.80, (.80, .64, .25)), (1.20, (.60, .48, .19))]): stone((.0 + (i % 2) * .06, 0, z), r, i * 41, i + 21)
    frangipani((.03, -.16, 1.50), (44, 0, 20), .52, 4); stone((1.45, -.55, .2), (.52, .42, .2), 30, 28); stone((-1.5, .5, .18), (.45, .36, .18), 80, 29)
    leaf((-.8, .6, .1), (4, 0, 55), 2.2, .45, .5); frangipani((-1.15, -.95, .10), (6, 0, 90), .44, 9, True)
    cam((-.8, -7.6, 2.6), (.05, 0, .85), 64, 2.2, (0, -.3, .9))

def s_linen():
    light_set('creamwall', 'palewood')
    for i, mm in enumerate(['towel', 'towel_blush', 'towel_burg']): towel_roll((-1.28 + i * 1.24, .2, .58), (0, 0, 9 + i * 2), 1, 1.8, M[mm], seed=i * 3)
    towel_roll((-.64, .25, 1.60), (0, 0, 10), .98, 1.7, M['towel_blush'], seed=20); towel_roll((.60, .25, 1.60), (0, 0, 12), .98, 1.7, seed=23)
    frangipani((-.1, -1.45, .06), (10, 0, 0), .50, 3); leaf((1.8, .1, .03), (4, 0, -55), 2.3, .5, .6); frangipani((-1.9, -1.05, .05), (6, 0, 30), .46, 4, True)
    cam((-1.2, -8.0, 2.5), (.05, 0, 1.0), 60, 2.6, (-.1, -.8, 1.0))

W, P, Q = (1920, 1080), (1120, 1400), (1400, 1120)
SCENES = {
    'hero-evening': (s_hero_evening, W), 'hero-water': (s_hero_water, W), 'hero-stones': (s_hero_stones, W),
    'relaxing': (s_relaxing, P), 'aromaterapi': (s_aroma, P), 'tradisional': (s_tradisional, P), 'kaki-bahu-kepala': (s_kaki, P),
    'offer': (s_offer, Q), 'flower': (s_flower, Q), 'lantern': (s_lantern, P), 'stones': (s_stones, Q), 'linen': (s_linen, Q),
}
for name, (fn, (w, h)) in SCENES.items():
    if ONLY and name not in ONLY: continue
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene; materials(); fn()
    sc.render.engine = 'CYCLES'; c = sc.cycles; c.samples = SAMPLES; c.use_denoising = True; c.max_bounces = 10; c.sample_clamp_indirect = 6; c.caustics_reflective = False; c.caustics_refractive = False
    pr = bpy.context.preferences.addons['cycles'].preferences
    for dt in ('OPTIX', 'CUDA'):
        try:
            pr.compute_device_type = dt; pr.get_devices()
            for d in pr.devices: d.use = d.type == dt
            c.device = 'GPU'; break
        except Exception as e: print('gpu', dt, e)
    sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = w, h, SCALE
    try: sc.view_settings.look = 'AgX - Medium High Contrast'
    except Exception as e: print('look', e)
    sc.view_settings.exposure = .35
    sc.render.image_settings.file_format = 'PNG'; sc.render.filepath = os.path.join(OUT, name + '.png')
    bpy.ops.render.render(write_still=True); print('DONE', name, flush=True)
