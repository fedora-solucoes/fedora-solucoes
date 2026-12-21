import { chromium } from "playwright";
import { writeFileSync } from "node:fs";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
for (let k = 0; k < 3; k++) {
  const url = await page.evaluate((k) => {
    const n = 1800,
      canvas = document.createElement("canvas");
    canvas.width = canvas.height = n;
    const ctx = canvas.getContext("2d"),
      img = ctx.createImageData(n, n),
      depth = new Float32Array(n * n).fill(-20);
    const { sin, cos, PI, exp, hypot } = Math;
    const norm = (a) => a.map((x) => x / hypot(...a));
    const cross = ([a, b, c], [x, y, z]) => [
      b * z - c * y,
      c * x - a * z,
      a * y - b * x,
    ];
    const diff = (a, b) => a.map((x, i) => x - b[i]);
    function path(t) {
      let r = 1.86 + 0.65 * cos(3 * t),
        a = 2 * t + 0.34;
      let x = r * cos(a),
        y = r * sin(a),
        z = 1.02 * sin(3 * t);
      if (k === 1) {
        x = 2.18 * cos(t);
        y = 1.65 * sin(t);
        z = 1.29 * sin(3 * t + 0.5);
      }
      if (k === 2) {
        x = 2.3 * sin(t);
        y = 1.56 * sin(2 * t);
        z = 1.22 * cos(t);
      }
      let u = 0.48,
        v = -0.45;
      return [
        x * cos(v) - (y * cos(u) - z * sin(u)) * sin(v),
        x * sin(v) + (y * cos(u) - z * sin(u)) * cos(v),
        y * sin(u) + z * cos(u),
      ];
    }
    const steps = 6200,
      m = 2400;
    function ring(i) {
      let t = (i * 2 * PI) / steps,
        p = path(t),
        d = norm(diff(path(t + 0.001), path(t - 0.001))),
        a = norm(cross(d, [0, 0, 1])),
        b = cross(d, a),
        w = t * (k === 1 ? 1.5 : 2) + 0.6;
      let out = new Float64Array(m * 3);
      for (let j = 0; j < m; j++) {
        let h = (j * 2 * PI) / m,
          f = cos(h),
          g = sin(h),
          s = 0.89 / Math.pow(f ** 4 + g ** 4, 0.25);
        let x = f * s,
          y = g * s * 0.58;
        for (let l = 0; l < 3; l++)
          out[3 * j + l] =
            p[l] +
            a[l] * (x * cos(w) - y * sin(w)) +
            b[l] * (x * sin(w) + y * cos(w));
      }
      return out;
    }
    let prev = ring(-1);
    const light = (v, w) => exp((-v * v) / w);
    for (let i = 0; i <= steps; i++) {
      let row = ring(i);
      for (let j = 0; j < m; j++) {
        let o = j * 3,
          q = (o + 3) % row.length,
          x = row[o],
          y = row[o + 1],
          z = row[o + 2];
        let ax = row[q] - x,
          ay = row[q + 1] - y,
          az = row[q + 2] - z,
          bx = prev[o] - x,
          by = prev[o + 1] - y,
          bz = prev[o + 2] - z;
        let X = ay * bz - az * by,
          Y = az * bx - ax * bz,
          Z = ax * by - ay * bx,
          L = hypot(X, Y, Z);
        X /= L;
        Y /= L;
        Z /= L;
        let u = 2 * X * Z,
          v = 2 * Y * Z,
          w = 2 * Z * Z - 1;
        let h = v + 0.34 * u - 0.14 * x + 0.11 * sin(3 * y + w);
        let shade =
          8 +
          25 * (1 - w) +
          150 * light(h + 0.6, 0.09) +
          124 * light(h + 0.49, 0.004) +
          105 * light(h - 0.64, 0.014) +
          150 * light(u - 0.77 + 0.18 * y, 0.018) +
          110 * light(u + 0.83, 0.002) +
          100 * light(w + 0.86, 0.01);
        shade *=
          (0.54 + 0.46 * Math.min(1, (z + 1.6) / 2)) *
          (0.94 + 0.044 * sin(j * 0.47) + 0.036 * sin(j * 2.31));
        let hot = light(h - 0.36, 0.0018) * Math.max(0, u) * 150;
        let index =
          Math.round(900 + (y + 0.05) * 252) * n + Math.round(900 + x * 252);
        for (let l = 0; l < 4; l++) {
          let a = index + (l % 2) + (l > 1 ? n : 0);
          if (depth[a] >= z) continue;
          depth[a] = z;
          let r = a * 4;
          img.data[r] = shade * 0.99 + hot;
          img.data[r + 1] = shade + hot * 0.28;
          img.data[r + 2] = shade * 1.025;
          img.data[r + 3] = 255;
        }
      }
      prev = row;
    }
    ctx.putImageData(img, 0, 0);
    const final = document.createElement("canvas");
    final.width = final.height = 1280;
    const c = final.getContext("2d");
    c.imageSmoothingQuality = "high";
    c.drawImage(canvas, 0, 0, 1280, 1280);
    return final.toDataURL("image/webp", 0.95);
  }, k);
  writeFileSync(
    "public/forma-" + k + ".webp",
    Buffer.from(url.split(",")[1], "base64"),
  );
}
await browser.close();
