import {
  ExtrudeGeometry, Group, Mesh, PerspectiveCamera, Scene, ShaderMaterial,
  Shape, Vector2, WebGLRenderer,
} from 'three';

// Three outlines traced in the original 1545px TV mark's coordinate system.
const outlines = [
  [[88,335],[692,335],[922,819],[1190,335],[1455,335],[908,1331],[544,560],[214,560]],
  [[760,338],[1120,338],[995,566],[870,566]],
  [[528,683],[759,1160],[759,1331],[528,1331]],
];

// Analytic studio reflections. The bands move across the bevels as the mark turns.
const vertexShader = `
  varying vec3 vNormal, vView, vLocal;
  void main() {
    vec4 p = modelViewMatrix * vec4(position, 1.);
    vView = -p.xyz;
    vNormal = normalMatrix * normal;
    vLocal = position;
    gl_Position = projectionMatrix * p;
  }
`;

const fragmentShader = `
  varying vec3 vNormal, vView, vLocal;
  uniform float time, glow;
  uniform vec2 contour[8];
  float edgeDistance(vec2 p) {
    float d = 1.;
    for (int i = 0; i < 8; i++) {
      vec2 a = contour[i];
      vec2 ab = contour[(i+1)%8]-a;
      vec2 nearPoint = a + ab*clamp(dot(p-a,ab)/dot(ab,ab),0.,1.);
      d = min(d, distance(p,nearPoint));
    }
    return d;
  }
  float band(float x, float width) {
    return exp(-abs(x) / width);
  }
  void main() {
    vec3 n = normalize(vNormal);
    vec3 r = reflect(-normalize(vView), n);
    vec3 lilac = vec3(.58,.41,1.);
    float x = r.x + .42*r.y + .35*vLocal.x - .22*vLocal.y;
    float sweep = x + .72*sin(time*.82);
    float light = band(sweep+.35,.27) + .5*band(r.y-.64,.12);
    float bevel = 1.-smoothstep(.118,.120,abs(vLocal.z));
    float spec = band(x-.57,.095) + band(sweep-.12,.055);
    vec3 c = vec3(.038,.029,.082) + lilac*(.025+.14*light);
    c += vec3(.62,.59,.68)*(.56*spec + .19*band(sweep-.1,.43));
    c *= .36+.64*abs(n.z);
    float edge = smoothstep(.108,.11,abs(vLocal.z))*bevel;
    c += edge * (lilac*(.7+light) + vec3(.8)*spec);
    c += lilac*.21*band(abs(vLocal.z)-.111,.012);
    float d = edgeDistance(vLocal.xy);
    float shine = .2+.75*band(sweep+.2,.31)+.6*band(r.y-.2,.25);
    c += glow*(lilac*band(d,.044)+vec3(.85)*band(d,.008))*shine*abs(n.z);
    gl_FragColor = vec4(c,1.);
  }
`;

export function mountCrystal(canvas, progress,speed=1,glow=1) {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const scene = new Scene();
  const camera = new PerspectiveCamera(36, 1, .1, 12);
  camera.position.z = 4.1;
  const mark = new Group();
  const time = { value: 0 };
  for (const outline of outlines) {
    const points = outline.map(([x,y]) => new Vector2((x-772)/705, (788-y)/705));
    // Both four-point paths repeat once to fill the eight segment slots.
    const contour = points.length === 8 ? points : [...points, ...points];
    const material = new ShaderMaterial({
      vertexShader, fragmentShader, uniforms: { time, glow:{value:glow}, contour: {value:contour} },
    });
    const geo = new ExtrudeGeometry(new Shape(points), {
      depth: .21, bevelThickness: .015, bevelSize: .012, bevelSegments: 5,
    });
    geo.translate(0, 0, -.105);
    mark.add(new Mesh(geo, material));
  }
  scene.add(mark);
  const size = new ResizeObserver(() => {
    const side = Math.min(1100, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)));
    renderer.setSize(side, side, false);
  });
  size.observe(canvas);

  const target = new Vector2();
  const tilt = new Vector2();
  function pointer(e) {
    target.set(e.clientX / innerWidth - .5, e.clientY / innerHeight - .5);
  }
  window.addEventListener('pointermove', pointer);
  let frame, start, last = 0;
  function render(now) {
    frame = requestAnimationFrame(render);
    if (progress.get() > .54 || now - last < 1000 / 65) return;
    last = now;
    start ??= now;
    const t = (now - start)*speed / 1000;
    tilt.lerp(target, .065);
    const turn = Math.max(0, Math.min(1, (t % 11 - 5) / 5));
    const angle = Math.PI * (1 - Math.cos(Math.PI * turn));
    mark.rotation.set(
      .16*Math.cos(t*.96) + tilt.y*.54,
      -.32*Math.cos(t*.72) + angle + tilt.x*.82 + progress.get()*2.4,
      -.06 + .095*Math.sin(t*.91) + .28*Math.sin(angle),
      'YXZ'
    );
    mark.position.y = .034*Math.sin(t*1.3);
    time.value = t;
    renderer.render(scene, camera);
    canvas.classList.add('ready');
  }
  const visibility = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) frame = requestAnimationFrame(render);
  });
  visibility.observe(canvas);
  return () => {
    visibility.disconnect();
    size.disconnect();
    window.removeEventListener('pointermove', pointer);
    cancelAnimationFrame(frame);
    mark.children.forEach(mesh => { mesh.geometry.dispose(); mesh.material.dispose(); });
    renderer.dispose();
    canvas.classList.remove('ready');
  };
}
