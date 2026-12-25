// clay.h - the clay-3d renderer: a CPU ray-marcher that makes everything look like thumbed playdough.
// Taken from the Animation Video repo, output/akal-dan-otak/kopi-lalu-tidur-3d/src-3d/kopi_full.cpp (look approved Dec 2026).
// A video includes this file and writes only its own film.cpp: sets, acting, camera keys. See README.md.

#include <algorithm>
#include <atomic>
#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <string>
#include <thread>
#include <vector>
#ifdef _WIN32
#include <fcntl.h>
#include <io.h>
#endif

constexpr int FPS = 30;
constexpr double PI = 3.14159265358979323846;

struct V {
    double x, y, z;
    V operator+(V a) const { return {x + a.x, y + a.y, z + a.z}; }
    V operator-(V a) const { return {x - a.x, y - a.y, z - a.z}; }
    V operator*(V a) const { return {x * a.x, y * a.y, z * a.z}; }
    V operator*(double s) const { return {x * s, y * s, z * s}; }
};
static double dot(V a, V b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static double len(V a) { return std::sqrt(dot(a, a)); }
static V unit(V a) { return a * (1.0 / len(a)); }
static V cross(V a, V b) { return {a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x}; }
static V mix(V a, V b, double t) { return a + (b - a) * t; }
static double sat(double x) { return std::clamp(x, 0.0, 1.0); }
static double smooth(double a, double b, double x) { double t = sat((x - a) / (b - a)); return t * t * (3 - 2 * t); }
static V hex(int c) { auto f = [](int v) { return std::pow(v / 255.0, 2.2); }; return {f(c >> 16 & 255), f(c >> 8 & 255), f(c & 255)}; }

static double h31(double x, double y, double z) {
    unsigned h = (unsigned)(long long)x * 73856093u ^ (unsigned)(long long)y * 19349663u ^ (unsigned)(long long)z * 83492791u;
    h ^= h >> 13; h *= 0x5bd1e995u; h ^= h >> 15; h *= 0x27d4eb2du; h ^= h >> 16;
    return (h & 0xffffff) / double(0x1000000);
}
static double noise3(V p) {
    double ix = std::floor(p.x), iy = std::floor(p.y), iz = std::floor(p.z);
    double fx = p.x - ix, fy = p.y - iy, fz = p.z - iz;
    fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); fz = fz * fz * (3 - 2 * fz);
    auto L = [&](double a, double b, double t) { return a + (b - a) * t; };
    double r[2][2][2];
    for (int k = 0; k < 2; ++k) for (int j = 0; j < 2; ++j) for (int i = 0; i < 2; ++i) r[k][j][i] = h31(ix + i, iy + j, iz + k);
    return L(L(L(r[0][0][0], r[0][0][1], fx), L(r[0][1][0], r[0][1][1], fx), fy),
             L(L(r[1][0][0], r[1][0][1], fx), L(r[1][1][0], r[1][1][1], fx), fy), fz);
}

// eased keyframes, clamped (smoothstep per segment)
static double ease(double t, std::initializer_list<double> ts, std::initializer_list<double> vs) {
    const double* T = ts.begin(); const double* Vv = vs.begin(); size_t n = ts.size();
    if (t <= T[0]) return Vv[0];
    for (size_t i = 1; i < n; ++i)
        if (t < T[i]) { double u = (t - T[i - 1]) / (T[i] - T[i - 1]); u = u * u * (3 - 2 * u); return Vv[i - 1] + (Vv[i] - Vv[i - 1]) * u; }
    return Vv[n - 1];
}
// spring pop in at t0, optional shrink out at t1
static double pop(double t, double t0, double t1 = 1e9) {
    if (t < t0 || t > t1 + 0.25) return 0;
    double a = t - t0, s = 1 - std::exp(-7 * a) * std::cos(13 * a);
    if (t > t1) s *= 1 - smooth(0, 0.25, t - t1);
    return std::max(0.0, s);
}

// ---------------------------------------------------------------- primitives
static double sdSphere(V p, double r) { return len(p) - r; }
static double sdRoundBox(V p, V b, double r) {
    V q{std::abs(p.x) - b.x + r, std::abs(p.y) - b.y + r, std::abs(p.z) - b.z + r};
    V m{std::max(q.x, 0.0), std::max(q.y, 0.0), std::max(q.z, 0.0)};
    return len(m) + std::min(std::max(q.x, std::max(q.y, q.z)), 0.0) - r;
}
static double sdCapsule(V p, V a, V b, double r) {
    V pa = p - a, ba = b - a;
    double h = sat(dot(pa, ba) / std::max(dot(ba, ba), 1e-12));
    return len(pa - ba * h) - r;
}
static double sdEllipsoid(V p, V r) {
    double k0 = len(V{p.x / r.x, p.y / r.y, p.z / r.z});
    double k1 = len(V{p.x / (r.x * r.x), p.y / (r.y * r.y), p.z / (r.z * r.z)});
    return k0 * (k0 - 1.0) / std::max(k1, 1e-9);
}
static double sdCyl(V p, double r, double h, double round) {
    double dx = std::sqrt(p.x * p.x + p.z * p.z) - r + round, dy = std::abs(p.y) - h + round;
    return std::min(std::max(dx, dy), 0.0) + len(V{std::max(dx, 0.0), std::max(dy, 0.0), 0}) - round;
}
static double sdTorusZ(V p, double R, double r) { return std::hypot(std::hypot(p.x, p.y) - R, p.z) - r; }  // ring in the xy plane
static double smin(double a, double b, double k) { double h = sat(0.5 + 0.5 * (b - a) / k); return b + (a - b) * h - k * h * (1 - h); }
static V rotX(V p, double a) { double c = std::cos(a), s = std::sin(a); return {p.x, c * p.y - s * p.z, s * p.y + c * p.z}; }
static V rotY(V p, double a) { double c = std::cos(a), s = std::sin(a); return {c * p.x + s * p.z, p.y, -s * p.x + c * p.z}; }
static V rotZ(V p, double a) { double c = std::cos(a), s = std::sin(a); return {c * p.x - s * p.y, s * p.x + c * p.y, p.z}; }

// ---------------------------------------------------------------- clay stroke font (grid 2 wide x 4 tall, advance 3)
struct Seg { double x0, y0, x1, y1; };
static std::vector<Seg> GLYPH[128];
static void initFont() {
    auto G = [](char c, std::initializer_list<Seg> s) { GLYPH[(int)c] = s; };
    G('0', {{0, 0, 2, 0}, {2, 0, 2, 4}, {2, 4, 0, 4}, {0, 4, 0, 0}});
    G('O', {{0, 0, 2, 0}, {2, 0, 2, 4}, {2, 4, 0, 4}, {0, 4, 0, 0}});
    G('1', {{1.2, 0, 1.2, 4}, {1.2, 4, 0.4, 3.3}});
    G('2', {{0, 4, 2, 4}, {2, 4, 2, 2}, {2, 2, 0, 2}, {0, 2, 0, 0}, {0, 0, 2, 0}});
    G('3', {{0, 4, 2, 4}, {2, 4, 2, 0}, {2, 0, 0, 0}, {0.6, 2, 2, 2}});
    G('4', {{0, 4, 0, 2}, {0, 2, 2, 2}, {2, 4, 2, 0}});
    G('5', {{2, 4, 0, 4}, {0, 4, 0, 2}, {0, 2, 2, 2}, {2, 2, 2, 0}, {2, 0, 0, 0}});
    G('S', {{2, 4, 0, 4}, {0, 4, 0, 2}, {0, 2, 2, 2}, {2, 2, 2, 0}, {2, 0, 0, 0}});
    G('6', {{2, 4, 0, 4}, {0, 4, 0, 0}, {0, 0, 2, 0}, {2, 0, 2, 2}, {2, 2, 0, 2}});
    G('7', {{0, 4, 2, 4}, {2, 4, 0.8, 0}});
    G('8', {{0, 0, 2, 0}, {2, 0, 2, 4}, {2, 4, 0, 4}, {0, 4, 0, 0}, {0, 2, 2, 2}});
    G('9', {{2, 2, 0, 2}, {0, 2, 0, 4}, {0, 4, 2, 4}, {2, 4, 2, 0}, {2, 0, 0, 0}});
    G(':', {{1, 1, 1, 1}, {1, 3, 1, 3}});
    G('R', {{0, 0, 0, 4}, {0, 4, 2, 4}, {2, 4, 2, 2}, {2, 2, 0, 2}, {0.8, 2, 2, 0}});
    G('U', {{0, 4, 0, 0}, {0, 0, 2, 0}, {2, 0, 2, 4}});
    G('M', {{0, 0, 0, 4}, {0, 4, 1, 2}, {1, 2, 2, 4}, {2, 4, 2, 0}});
    G('A', {{0, 0, 1, 4}, {1, 4, 2, 0}, {0.45, 1.6, 1.55, 1.6}});
    G('H', {{0, 0, 0, 4}, {2, 0, 2, 4}, {0, 2, 2, 2}});
    G('J', {{2, 4, 2, 0}, {2, 0, 0, 0}, {0, 0, 0, 1.2}});
    G('E', {{2, 4, 0, 4}, {0, 4, 0, 0}, {0, 0, 2, 0}, {0, 2, 1.5, 2}});
    G('N', {{0, 0, 0, 4}, {0, 4, 2, 0}, {2, 0, 2, 4}});
    G('I', {{1, 0, 1, 4}, {0.3, 0, 1.7, 0}, {0.3, 4, 1.7, 4}});
    G('T', {{0, 4, 2, 4}, {1, 4, 1, 0}});
    G('G', {{2, 4, 0, 4}, {0, 4, 0, 0}, {0, 0, 2, 0}, {2, 0, 2, 2}, {2, 2, 1, 2}});
    G('P', {{0, 0, 0, 4}, {0, 4, 2, 4}, {2, 4, 2, 2}, {2, 2, 0, 2}});
    G('L', {{0, 4, 0, 0}, {0, 0, 2, 0}});
    G('K', {{0, 0, 0, 4}, {0, 1.8, 2, 4}, {0.7, 2.5, 2, 0}});
    G('Z', {{0, 4, 2, 4}, {2, 4, 0, 0}, {0, 0, 2, 0}});
    G('?', {{0, 3, 0, 4}, {0, 4, 2, 4}, {2, 4, 2, 2.4}, {2, 2.4, 1, 1.8}, {1, 1.8, 1, 1.2}, {1, 0, 1, 0}});
    G('B', {{0, 0, 0, 4}, {0, 4, 1.6, 4}, {1.6, 4, 1.6, 2}, {0, 2, 2, 2}, {2, 2, 2, 0}, {2, 0, 0, 0}});
    G('C', {{2, 4, 0, 4}, {0, 4, 0, 0}, {0, 0, 2, 0}});
    G('D', {{0, 0, 0, 4}, {0, 4, 1.2, 4}, {1.2, 4, 2, 3}, {2, 3, 2, 1}, {2, 1, 1.2, 0}, {1.2, 0, 0, 0}});
    G('F', {{0, 0, 0, 4}, {0, 4, 2, 4}, {0, 2, 1.5, 2}});
    G('Q', {{0, 0, 2, 0}, {2, 0, 2, 4}, {2, 4, 0, 4}, {0, 4, 0, 0}, {1.2, 1, 2.3, -0.4}});
    G('V', {{0, 4, 1, 0}, {1, 0, 2, 4}});
    G('W', {{0, 4, 0, 0}, {0, 0, 1, 2}, {1, 2, 2, 0}, {2, 0, 2, 4}});
    G('X', {{0, 0, 2, 4}, {0, 4, 2, 0}});
    G('Y', {{0, 4, 1, 2}, {2, 4, 1, 2}, {1, 2, 1, 0}});
    G('!', {{1, 4, 1, 1.4}, {1, 0, 1, 0}});
    G('.', {{1, 0, 1, 0}});
    G('-', {{0.3, 2, 1.7, 2}});
    G('+', {{0.2, 2, 1.8, 2}, {1, 1.2, 1, 2.8}});
    G('/', {{0, 0, 2, 4}});
    G('%', {{0, 0, 2, 4}, {0.2, 3.6, 0.2, 3.6}, {1.8, 0.4, 1.8, 0.4}});
}
// text in a local frame: u right, v up, w toward the viewer. Centered on (0,0). Returns distance.
static double sdText(double u, double v, double w, const char* s, double sc, double rad) {
    int n = (int)std::strlen(s);
    double total = (n * 3 - 1) * sc, u0 = -total / 2, v0 = -2 * sc;
    double bound = sdRoundBox(V{u, v, w}, V{total / 2 + rad, 2 * sc + rad, rad}, 0);
    if (bound > rad * 2 + 0.02) return bound;
    double best = 1e9;
    for (int i = 0; i < n; ++i) {
        double ox = u0 + i * 3 * sc;
        if (u < ox - sc || u > ox + 3 * sc) continue;
        for (auto& g : GLYPH[(int)(unsigned char)s[i]]) {
            double ax = ox + g.x0 * sc, ay = v0 + g.y0 * sc, bx = ox + g.x1 * sc, by = v0 + g.y1 * sc;
            bool dotp = g.x0 == g.x1 && g.y0 == g.y1;
            double px = u - ax, py = v - ay, dx = bx - ax, dy = by - ay;
            double h = dotp ? 0 : sat((px * dx + py * dy) / (dx * dx + dy * dy));
            double ex = px - dx * h, ey = py - dy * h;
            best = std::min(best, std::sqrt(ex * ex + ey * ey + w * w) - rad * (dotp ? 1.35 : 1.0));
        }
    }
    return std::min(best, std::max(bound, best));
}

// ---------------------------------------------------------------- palette
enum Mat { M_NONE, M_GROUND, M_LINE, M_CAR, M_CAR2, M_DARK, M_LAMP, M_DASH, M_SKIN, M_HAIR, M_SHIRT_M, M_SHIRT_F, M_SHIRT_K,
           M_EYE, M_MOUTH, M_CUP, M_COFFEE, M_Z, M_TRUNK, M_LEAF, M_SIGN, M_SIGNLINE, M_SEAT, M_HUB, M_WOOD, M_AWN_R, M_AWN_C,
           M_PHONE, M_SCREEN, M_GLOW, M_CHIP, M_INK, M_SPARK, M_FLOOR_N, M_WALL_N, M_BOARD, M_AXIS, M_CURVE, M_PEAK,
           M_SHEET, M_BLANKET, M_PILLOW, M_COOKER, M_COOKLID, M_LIGHT_R, M_LIGHT_A, M_LIGHT_OFF, M_WINDOW, M_FRAME,
           M_DROWSY, M_TUBE, M_STAGE, M_BAR_P, M_BAR_K, M_BAR_T, M_ROAD, M_GRASS, M_STEAM, M_BOOTH, M_SNACK1, M_SNACK2,
           M_OWN };  // M_OWN + 0..15: colours the video adds with paint()
static V OWN_COL[16]; static bool OWN_FLAT[16];
// paint(0, 0xCC3344) then use own(0) as a material; flat = floor or wall (no thumb bumps)
static void paint(int i, int rgb, bool flat = false) { OWN_COL[i] = hex(rgb); OWN_FLAT[i] = flat; }
static Mat own(int i) { return (Mat)(M_OWN + i); }
static V matColor(Mat m) {
    switch (m) {
    case M_GROUND: return hex(0xD9C7A3);
    case M_LINE: return hex(0xF6F0E2);
    case M_CAR: return hex(0xE2583A);
    case M_CAR2: return hex(0x4F86C6);
    case M_DARK: return hex(0x2B2724);
    case M_LAMP: return hex(0xFFE7A8);
    case M_DASH: return hex(0x5A3B2E);
    case M_SKIN: return hex(0xE0A57C);
    case M_HAIR: return hex(0x2E211B);
    case M_SHIRT_M: return hex(0x3E7CC0);
    case M_SHIRT_F: return hex(0xE989A6);
    case M_SHIRT_K: return hex(0x5E9E5A);
    case M_EYE: return hex(0x221A17);
    case M_MOUTH: return hex(0x7A2A2A);
    case M_CUP: return hex(0xF5EEDF);
    case M_COFFEE: return hex(0x4A2C1C);
    case M_Z: return hex(0xF4B62F);
    case M_TRUNK: return hex(0x8A5A3B);
    case M_LEAF: return hex(0x6FAE4E);
    case M_SIGN: return hex(0x2F8A5E);
    case M_SIGNLINE: return hex(0xF6F0E2);
    case M_SEAT: return hex(0x6B4636);
    case M_HUB: return hex(0xB9B2A6);
    case M_WOOD: return hex(0xA8743F);
    case M_AWN_R: return hex(0xD9503A);
    case M_AWN_C: return hex(0xF3E6CC);
    case M_PHONE: return hex(0x24252B);
    case M_SCREEN: return hex(0x1D2A44);
    case M_GLOW: return hex(0xFFF1C9);
    case M_CHIP: return hex(0xFBF6EA);
    case M_INK: return hex(0x26343B);
    case M_SPARK: return hex(0xFFE38A);
    case M_FLOOR_N: return hex(0x3A4766);
    case M_WALL_N: return hex(0x34466A);
    case M_BOARD: return hex(0x1F2B45);
    case M_AXIS: return hex(0xE2DDCD);
    case M_CURVE: return hex(0xF4B62F);
    case M_PEAK: return hex(0xE67A3C);
    case M_SHEET: return hex(0xD8DCE8);
    case M_BLANKET: return hex(0x5C7FB8);
    case M_PILLOW: return hex(0xF1EDE4);
    case M_COOKER: return hex(0xF3EFE6);
    case M_COOKLID: return hex(0xC9C3B8);
    case M_LIGHT_R: return hex(0xFF4A3A);
    case M_LIGHT_A: return hex(0xFFB23A);
    case M_LIGHT_OFF: return hex(0x5A3530);
    case M_WINDOW: return hex(0xA9C6F0);
    case M_FRAME: return hex(0x8A6B52);
    case M_DROWSY: return hex(0x9A7BE0);
    case M_TUBE: return hex(0xDDE6F2);
    case M_STAGE: return hex(0x3A4A6E);
    case M_BAR_P: return hex(0x9AA3B5);
    case M_BAR_K: return hex(0xE67A3C);
    case M_BAR_T: return hex(0x5DB37E);
    case M_ROAD: return hex(0x6A625A);
    case M_GRASS: return hex(0x9DB85E);
    case M_STEAM: return hex(0xF4F1EA);
    case M_BOOTH: return hex(0xE7DCC6);
    case M_SNACK1: return hex(0xF4B62F);
    case M_SNACK2: return hex(0x3E7CC0);
    default: return m >= M_OWN ? OWN_COL[m - M_OWN] : V{0.5, 0.5, 0.5};
    }
}

struct D { double d; Mat m; };
static void un(D& a, double d, Mat m) { if (d < a.d) { a.d = d; a.m = m; } }

enum Mood { DAY, GOLD, NIGHT };  // warm noon, late sun, dark blue data room

// ---------------------------------------------------------------- base film: light, camera, characters, props, shading
struct Clay {
    double t = 0; int set = 0;
    Mood mood = DAY; double lamps = 0;  // lamps: 1 = headlights on
    V cam, fw, rt, upv; double tanHalf = 1;
    V sunDir, sunCol, skyLo, skyHi, skyAmb, bounceCol, frontCol, hazeCol; double hazeK = 0;
    virtual ~Clay() {}
    virtual void setup() = 0;          // read t and set; call light() and camKeys(); store the acting values
    virtual D world(V p) const = 0;    // the set: distance and material at p

    void light(Mood m) {
        mood = m;
        if (m == DAY) {
            sunDir = unit(V{0.55, 0.85, -0.45}); sunCol = hex(0xFFE9C4) * 2.6;
            skyLo = hex(0xF7D9A2); skyHi = hex(0x9CC8E0); skyAmb = hex(0xAFCBE0) * 0.55; bounceCol = hex(0xE8C998) * 0.35;
            frontCol = hex(0xFFE2C0) * 0.55; hazeCol = hex(0xF2D7A8); hazeK = 0.018;
        } else if (m == GOLD) {
            sunDir = unit(V{0.75, 0.42, -0.5}); sunCol = hex(0xFFC27A) * 2.7;
            skyLo = hex(0xF7B76A); skyHi = hex(0xC9A3C8); skyAmb = hex(0xE6B9A0) * 0.5; bounceCol = hex(0xE8A870) * 0.35;
            frontCol = hex(0xFFD2A0) * 0.5; hazeCol = hex(0xF2BE84); hazeK = 0.02;
        } else {
            sunDir = unit(V{0.45, 0.8, -0.6}); sunCol = hex(0xD4E0FF) * 1.55;
            skyLo = hex(0x18203A); skyHi = hex(0x2B3A60); skyAmb = hex(0x7A90C4) * 0.5; bounceCol = hex(0x4A5A80) * 0.3;
            frontCol = hex(0xC2CEEE) * 0.42; hazeCol = hex(0x1C2540); hazeK = 0.01;
        }
    }

    struct K { double t; V pos, tgt; double fov; };
    // Eased between keys. Two keys with the same t = a hard cut. locked = no handheld breath (scenes with overlay labels).
    void camKeys(const std::vector<K>& keys, bool locked = false) {
        int n = (int)keys.size();
        V pos = keys[n - 1].pos, tgt = keys[n - 1].tgt; double fov = keys[n - 1].fov;
        if (t <= keys[0].t) { pos = keys[0].pos; tgt = keys[0].tgt; fov = keys[0].fov; }
        else
            for (int i = 1; i < n; ++i)
                if (t < keys[i].t) {
                    double span = keys[i].t - keys[i - 1].t;
                    double u = span > 1e-9 ? smooth(0, 1, (t - keys[i - 1].t) / span) : 1;
                    pos = mix(keys[i - 1].pos, keys[i].pos, u); tgt = mix(keys[i - 1].tgt, keys[i].tgt, u);
                    fov = keys[i - 1].fov + (keys[i].fov - keys[i - 1].fov) * u;
                    break;
                }
        if (!locked) pos = pos + V{0.02 * std::sin(t * 1.3), 0.015 * std::sin(t * 1.7 + 1), 0};  // handheld breath
        cam = pos;
        fw = unit(tgt - pos);
        rt = unit(cross(V{0, 1, 0}, fw));
        upv = cross(fw, rt);
        tanHalf = std::tan(fov * 0.5 * PI / 180);
    }

    // ---------------------------------------------------------- characters and props
    void head(D& r, V p, V c, double rad, double eyesOpen, double eyeScale, double mouth, bool bun, Mat hair = M_HAIR) const {
        V q = p - c;
        double bound = len(q) - rad * 1.6;
        if (bound > 0.05) { un(r, bound, M_SKIN); return; }
        un(r, sdSphere(q, rad), M_SKIN);
        V hq = q - V{0, rad * 0.18, rad * 0.12};
        double hr = std::max(sdSphere(hq, rad * 1.02), -(q.y - rad * 0.05) - 0.5 * (q.z + rad * 0.2));
        un(r, hr, hair);
        if (bun) un(r, sdSphere(q - V{0, rad * 0.75, rad * 0.75}, rad * 0.42), hair);
        un(r, sdSphere(q - V{0, -rad * 0.08, -rad * 0.98}, rad * 0.17), M_SKIN);
        un(r, sdEllipsoid(q - V{rad * 0.98, -rad * 0.05, 0}, V{rad * 0.12, rad * 0.2, rad * 0.16}), M_SKIN);
        un(r, sdEllipsoid(q - V{-rad * 0.98, -rad * 0.05, 0}, V{rad * 0.12, rad * 0.2, rad * 0.16}), M_SKIN);
        double er = rad * 0.13 * eyeScale;
        double ey = std::max(er * std::min(eyesOpen, 1.0), rad * 0.03);
        for (int s = -1; s <= 1; s += 2)
            un(r, sdEllipsoid(q - V{s * rad * 0.36, rad * 0.16, -rad * 0.9}, V{er, ey, er * 0.7}), M_EYE);
        double mh = rad * (0.035 + 0.17 * mouth), mw = rad * (0.2 - 0.05 * mouth);
        un(r, sdEllipsoid(q - V{0, -rad * 0.42, -rad * 0.86}, V{mw, mh, rad * 0.09}), M_MOUTH);
    }
    void zee(D& r, V p, V c, double s) const {
        if (s <= 0.01) return;
        V q = rotZ(p - c, 0.15);
        double w = 0.16 * s, th = 0.035 * s;
        double d = sdCapsule(q, V{-w, w, 0}, V{w, w, 0}, th);
        d = std::min(d, sdCapsule(q, V{w, w, 0}, V{-w, -w, 0}, th));
        d = std::min(d, sdCapsule(q, V{-w, -w, 0}, V{w, -w, 0}, th));
        un(r, d, M_Z);
    }
    // rising zzz over c between t0 and t1
    void zzz(D& r, V p, V c, double t0, double t1, double size = 1.0) const {
        if (t < t0 || t > t1) return;
        if (len(p - (c + V{0.15, 0.2, 0})) > 0.8 * size) { un(r, len(p - (c + V{0.15, 0.2, 0})) - 0.7 * size, M_Z); return; }
        double fade = 1 - smooth(t1 - 0.3, t1, t);
        for (int i = 0; i < 3; ++i) {
            if (t - t0 < i * 0.35) continue;
            double a = std::fmod(t - t0 + i * 0.6, 1.8) / 1.8;
            double s = smooth(0, 0.15, a) * (1 - smooth(0.8, 1.0, a)) * (0.7 + 0.25 * i) * size * fade;
            zee(r, p, c + V{0.3 * a, 0.4 * a, -0.05 * a} * size, s);
        }
    }
    void cup(D& r, V p, V c, double tilt, bool full, double sc = 1.0) const {
        V q = rotX(p - c, tilt) * (1.0 / sc);
        double body = sdCyl(q - V{0, 0.08, 0}, 0.075, 0.1, 0.02);
        double inner = sdCyl(q - V{0, 0.15, 0}, 0.058, 0.08, 0.01);
        un(r, std::max(body, -inner) * sc, M_CUP);
        if (full) un(r, sdCyl(q - V{0, 0.13, 0}, 0.06, 0.03, 0.005) * sc, M_COFFEE);
    }
    // a billboard chip that faces the camera, clay letters on a cream slab
    void chip(D& r, V p, V c, const char* s, double sc, double popS, Mat bg = M_CHIP, Mat fg = M_INK) const {
        if (popS <= 0.01) return;
        V q = (p - c) * (1.0 / popS);
        double u = dot(q, rt), v = dot(q, upv), w = -dot(q, fw);
        int n = (int)std::strlen(s);
        double hw = ((n * 3 - 1) * sc) / 2 + sc * 1.6, hh = 2 * sc + sc * 1.5, dep = sc * 0.9;
        double bound = sdRoundBox(V{u, v, w}, V{hw, hh, dep * 2}, 0) * popS;
        if (bound > 0.06) { un(r, bound, bg); return; }
        un(r, sdRoundBox(V{u, v, w}, V{hw, hh, dep}, std::min(hh, hw) * 0.45) * popS, bg);
        un(r, sdText(u, v, w - dep, s, sc, sc * 0.42) * popS, fg);
    }
    void sparkles(D& r, V p, V c, double t0, double t1) const {
        if (t < t0 || t > t1) return;
        if (len(p - c) > 0.6) { un(r, len(p - c) - 0.5, M_SPARK); return; }
        for (int i = 0; i < 5; ++i) {
            double a = i * 1.2566 + t * 0.8, ph = std::fmod(t * 2.2 + i * 0.37, 1.0);
            double s = std::sin(ph * PI) * 0.04 * (1 - smooth(t1 - 0.3, t1, t));
            V sp = c + V{std::cos(a) * 0.35, 0.12 * std::sin(a * 2) + 0.05 * i - 0.1, std::sin(a) * 0.12};
            if (s > 0.003) un(r, sdSphere(p - sp, s), M_SPARK);
        }
    }

    // A whole person. feet = floor point under the hips; yaw 0 faces the camera side (-z). Hands are local offsets
    // from the feet (x right on screen when yaw is 0), so a hand can hold a prop placed at the same spot.
    struct Pose {
        V feet{0, 0, 0}; double yaw = 0, sit = 0;           // sit 1 = on a seat 0.5 high, thighs forward
        double droop = 0, turn = 0;                         // head tips to the side / turns
        double eyes = 1, eyeScale = 1, mouth = 0; bool bun = false;
        V handL{-0.42, 0.95, -0.12}, handR{0.42, 0.95, -0.12};
        Mat shirt = M_SHIRT_M, pants = M_DARK, hair = M_HAIR;
    };
    void person(D& r, V p, const Pose& a) const {
        V q = rotY(p - a.feet, a.yaw);
        double bound = sdRoundBox(q - V{0, 1.15, -0.15}, V{1.15, 1.35, 1.0}, 0.2);
        if (bound > 0.1) { un(r, bound, a.shirt); return; }
        double hip = 0.85 - 0.28 * a.sit;
        for (int s = -1; s <= 1; s += 2) {
            V h{s * 0.14, hip, 0}, knee = mix(V{s * 0.15, 0.45, -0.02}, V{s * 0.17, hip, -0.5}, a.sit), foot{s * 0.16, 0.09, -0.04 - 0.48 * a.sit};
            un(r, smin(sdCapsule(q, h, knee, 0.13), sdCapsule(q, knee, foot, 0.11), 0.05), a.pants);
            un(r, sdEllipsoid(q - foot - V{0, 0, -0.07}, V{0.12, 0.09, 0.19}), M_DARK);
        }
        un(r, sdCapsule(q, V{0, hip + 0.12, 0}, V{0, hip + 0.62, 0}, 0.26), a.shirt);
        V nk{0, hip + 0.86, 0};
        V hq = rotZ(rotY(q - nk, a.turn), a.droop) + nk;
        head(r, hq, nk + V{0, 0.27, -0.03}, 0.26, a.eyes, a.eyeScale, a.mouth, a.bun, a.hair);
        for (int s = -1; s <= 1; s += 2) {
            V sh{s * 0.24, hip + 0.62, 0}, hd = s < 0 ? a.handL : a.handR;
            hd.y -= 0.28 * a.sit;
            V el = mix(sh, hd, 0.5) + V{s * 0.1, -0.05, 0.04};
            un(r, sdCapsule(q, sh, el, 0.085), a.shirt);
            un(r, sdCapsule(q, el, hd, 0.07), M_SKIN);
            un(r, sdSphere(q - hd, 0.09), M_SKIN);
        }
    }
    // steam or smoke puffs rising from c
    void steam(D& r, V p, V c, double size = 1) const {
        if (len(p - (c + V{0, 0.4 * size, 0})) > 0.75 * size) { un(r, len(p - (c + V{0, 0.4 * size, 0})) - 0.6 * size, M_STEAM); return; }
        for (int i = 0; i < 3; ++i) {
            double a = std::fmod(t * 0.6 + i * 0.33, 1.0), s = 0.09 * size * std::sin(a * PI);
            if (s > 0.01) un(r, sdSphere(p - (c + V{0.06 * std::sin(a * 9 + i), 0.8 * a, 0} * size), s), M_STEAM);
        }
    }

    D car(V p, Mat body, bool seats) const {
        D r{1e9, M_NONE};
        un(r, sdRoundBox(p - V{0, 0.82, 0.1}, V{1.08, 0.40, 1.95}, 0.32), body);
        un(r, sdRoundBox(p - V{0, 2.52, 0.42}, V{1.0, 0.09, 0.98}, 0.09), body);
        for (int s = -1; s <= 1; s += 2) {
            un(r, sdCapsule(p, V{s * 0.93, 1.15, -0.70}, V{s * 0.92, 2.48, -0.45}, 0.075), body);
            un(r, sdCapsule(p, V{s * 0.93, 1.15, 1.30}, V{s * 0.92, 2.48, 1.30}, 0.09), body);
        }
        un(r, sdRoundBox(p - V{0, 1.28, -0.58}, V{0.92, 0.09, 0.16}, 0.08), M_DASH);
        V sw = rotX(p - V{0.42, 1.50, -0.32}, 1.15);
        double tor = std::hypot(std::sqrt(sw.x * sw.x + sw.z * sw.z) - 0.2, sw.y) - 0.035;
        un(r, tor, M_DARK);
        un(r, sdCapsule(p, V{0.42, 1.36, -0.42}, V{0.42, 1.28, -0.55}, 0.04), M_DARK);
        if (seats) un(r, sdRoundBox(p - V{-0.45, 1.55, 0.78}, V{0.34, 0.5, 0.12}, 0.11), M_SEAT);  // passenger seat
        for (int sx = -1; sx <= 1; sx += 2)
            for (int sz = -1; sz <= 1; sz += 2) {
                V w = p - V{sx * 1.0, 0.4, sz * 1.25 + 0.1};
                V wq{w.y, w.x, w.z};
                un(r, sdCyl(wq, 0.4, 0.15, 0.08), M_DARK);
                un(r, sdSphere(w - V{sx * 0.12, 0, 0}, 0.13), M_HUB);
            }
        for (int s = -1; s <= 1; s += 2) un(r, sdSphere(p - V{s * 0.68, 0.95, -1.86}, 0.15), M_LAMP);
        double grin = sdCapsule(p, V{-0.32, 0.62, -1.88}, V{0.32, 0.62, -1.88}, 0.05);
        grin = smin(grin, sdCapsule(p, V{-0.32, 0.62, -1.88}, V{-0.42, 0.72, -1.84}, 0.05), 0.03);
        grin = smin(grin, sdCapsule(p, V{0.32, 0.62, -1.88}, V{0.42, 0.72, -1.84}, 0.05), 0.03);
        un(r, grin, M_DARK);
        // tail lights and a bumper roll at the back
        for (int s = -1; s <= 1; s += 2) un(r, sdRoundBox(p - V{s * 0.75, 1.0, 2.04}, V{0.16, 0.08, 0.04}, 0.04), M_LIGHT_R);
        un(r, sdCapsule(p, V{-0.8, 0.55, 2.08}, V{0.8, 0.55, 2.08}, 0.06), M_DARK);
        return r;
    }
    void trees(D& r, V p, const double (*tr)[3], int n) const {
        for (int i = 0; i < n; ++i) {
            V b{tr[i][0], 0, tr[i][1]}; double s = tr[i][2];
            double bound = len(p - (b + V{0, 2.2 * s, 0})) - 2.2 * s;
            if (bound > 0.1) { un(r, bound, M_LEAF); continue; }
            un(r, sdCapsule(p, b, b + V{0, 1.9 * s, 0}, 0.16 * s), M_TRUNK);
            double c = sdSphere(p - (b + V{0, 2.5 * s, 0}), 0.85 * s);
            c = smin(c, sdSphere(p - (b + V{0.55 * s, 2.1 * s, 0.1}), 0.6 * s), 0.12);
            c = smin(c, sdSphere(p - (b + V{-0.5 * s, 2.15 * s, -0.1}), 0.62 * s), 0.12);
            un(r, c, M_LEAF);
        }
    }

    // ---------------------------------------------------------- shading
    V normal(V p) const {
        const double e = 0.0012;
        return unit(V{world(p + V{e, 0, 0}).d - world(p - V{e, 0, 0}).d, world(p + V{0, e, 0}).d - world(p - V{0, e, 0}).d,
                      world(p + V{0, 0, e}).d - world(p - V{0, 0, e}).d});
    }
    double shadow(V o, V d) const {
        double res = 1, tt = 0.08, ph = 1e9;
        for (int i = 0; i < 64 && tt < 12; ++i) {
            double h = world(o + d * tt).d;
            if (h < 0.0008) return 0;
            double y = std::min(h * h / (2 * ph), h * 0.999), dd = std::sqrt(h * h - y * y);
            res = std::min(res, 40 * dd / std::max(1e-4, tt - y));
            ph = h;
            tt += std::clamp(h, 0.01, 0.25);
        }
        return smooth(0, 1, res);
    }
    double ao(V p, V n) const {
        double occ = 0, w = 1;
        for (int i = 1; i <= 5; ++i) {
            double h = 0.03 * i;
            occ += (h - world(p + n * h).d) * w;
            w *= 0.7;
        }
        return sat(1 - 3.2 * occ);
    }
    V sky(V d) const { double h = sat(d.y * 1.4 + 0.1); return mix(skyLo, skyHi, std::pow(h, 0.8)); }
    V emission(Mat m) const {
        switch (m) {
        case M_GLOW: return hex(0xFFF1C9) * 1.6;
        case M_SCREEN: return hex(0x1D2A44) * 0.4;
        case M_SPARK: return hex(0xFFE38A) * 1.2;
        case M_LIGHT_R: return hex(0xFF4A3A) * (mood == NIGHT ? 1.8 : 0.6);
        case M_LIGHT_A: return hex(0xFFB23A) * 1.8;
        case M_WINDOW: return hex(0xA9C6F0) * (mood == NIGHT ? 0.9 : 0.25);
        case M_LAMP: return hex(0xFFE7A8) * (0.25 + 0.9 * lamps);
        default: return {0, 0, 0};
        }
    }

    V shade(V o, V d, double& depth) const {
        double tt = 0.05; D h{1e9, M_NONE}; bool hit = false;
        for (int i = 0; i < 180 && tt < 90; ++i) {
            h = world(o + d * tt);
            if (h.d < 0.0006 * (1 + tt)) { hit = true; break; }
            tt += h.d * 0.85;
        }
        depth = tt;
        if (!hit) return sky(d);
        V p = o + d * tt;
        V n = normal(p);
        for (int k = 0; k < 3; ++k) p = p - n * world(p).d;
        V n0 = n;
        V nb{noise3(p * 7.0) - 0.5, noise3(p * 7.0 + V{3, 1, 7}) - 0.5, noise3(p * 7.0 + V{9, 4, 2}) - 0.5};
        V nf{noise3(p * 23.0) - 0.5, noise3(p * 23.0 + V{5, 2, 1}) - 0.5, noise3(p * 23.0 + V{1, 8, 3}) - 0.5};
        bool flat = h.m == M_GROUND || h.m == M_ROAD || h.m == M_GRASS || h.m == M_FLOOR_N || h.m == M_WALL_N || (h.m >= M_OWN && OWN_FLAT[h.m - M_OWN]);
        if (!flat) n = unit(n + nb * 0.12 + nf * 0.05);
        else n = unit(n + nf * 0.04);
        V alb = matColor(h.m);
        if (flat) alb = alb * (0.88 + 0.2 * noise3(V{p.x * 1.3, p.y * 1.3, p.z * 1.3}));
        alb = alb * (0.93 + 0.12 * noise3(p * 4.0));
        double ndl = std::max(0.0, dot(n, sunDir));
        double sh = ndl > 0 ? shadow(p + n0 * 0.02, sunDir) : 0;
        double occ = ao(p, n0);
        double front = std::max(0.0, dot(n, d * -1.0));
        V c = alb * (sunCol * (ndl * sh) + skyAmb * (occ * (0.6 + 0.4 * n.y)) + bounceCol * (occ * sat(-n.y * 0.7 + 0.3)) + frontCol * (front * occ));
        V hv = unit(sunDir - d);
        c = c + sunCol * (std::pow(std::max(0.0, dot(n, hv)), 24) * 0.12 * sh);
        c = c + (mood != NIGHT ? hex(0xFFD9A0) : hex(0x9FB4E8)) * (std::pow(1 - front, 3) * 0.18 * occ);
        c = c + emission(h.m);
        double f = std::exp(-tt * hazeK);
        return c * f + hazeCol * (1 - f);
    }
};

static V aces(V c) {
    auto f = [](double x) { return sat((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14)); };
    return {f(c.x), f(c.y), f(c.z)};
}

// Which set is on screen from which frame. fade = crossfade length in frames (0 = hard cut).
struct Cut { int from; int set; int fade; };
struct Show { int frames; std::vector<Cut> cuts; };
static void setsFor(const Show& s, int frame, int& a, int& b, double& w) {
    a = b = s.cuts[0].set; w = 0;
    for (size_t i = 1; i < s.cuts.size(); ++i) {
        auto& c = s.cuts[i];
        if (frame >= c.from + c.fade) { a = b = c.set; w = 0; }
        else if (frame >= c.from) { a = s.cuts[i - 1].set; b = c.set; w = (frame - c.from + 0.5) / c.fade; }
    }
}

template <class Film> static void renderSet(double t, int s, int W, int ss, std::vector<V>& img) {
    Film F;
    F.t = t; F.set = s; F.setup();
    int H = W * 16 / 9;
    img.assign(size_t(W) * H, V{0, 0, 0});
    std::atomic<int> next{0};
    auto work = [&] {
        for (int y; (y = next++) < H;)
            for (int x = 0; x < W; ++x) {
                V acc{0, 0, 0};
                for (int sy = 0; sy < ss; ++sy)
                    for (int sx = 0; sx < ss; ++sx) {
                        double px = (x + (sx + 0.5) / ss) / W * 2 - 1, py = 1 - (y + (sy + 0.5) / ss) / H * 2;
                        V d = unit(F.fw + F.rt * (px * F.tanHalf * W / H) + F.upv * (py * F.tanHalf));
                        double dep;
                        acc = acc + F.shade(F.cam, d, dep);
                    }
                img[size_t(y) * W + x] = acc * (1.0 / (ss * ss));
            }
    };
    unsigned n = std::max(1u, std::thread::hardware_concurrency());
    std::vector<std::thread> pool;
    for (unsigned i = 0; i < n; ++i) pool.emplace_back(work);
    for (auto& th : pool) th.join();
}

template <class Film> static void render(const Show& show, int frame, int W, int ss, std::vector<unsigned char>& out) {
    double t = frame / double(FPS);
    int a, b; double w;
    setsFor(show, frame, a, b, w);
    std::vector<V> img, img2;
    renderSet<Film>(t, a, W, ss, img);
    if (w > 0) {
        renderSet<Film>(t, b, W, ss, img2);
        for (size_t i = 0; i < img.size(); ++i) img[i] = mix(img[i], img2[i], w);
    }
    int H = W * 16 / 9;
    out.resize(size_t(W) * H * 3);
    for (int y = 0; y < H; ++y)
        for (int x = 0; x < W; ++x) {
            V c = img[size_t(y) * W + x] * 0.95;
            double u = (x + 0.5) / W - 0.5, v = (y + 0.5) / H - 0.5;
            c = c * (1.0 - 0.45 * (u * u + v * v * 0.5));
            c = aces(c);
            unsigned char* o = &out[(size_t(y) * W + x) * 3];
            o[0] = (unsigned char)std::lround(255 * sat(std::pow(c.x, 1 / 2.2)));
            o[1] = (unsigned char)std::lround(255 * sat(std::pow(c.y, 1 / 2.2)));
            o[2] = (unsigned char)std::lround(255 * sat(std::pow(c.z, 1 / 2.2)));
        }
}

// film <first> <last> [width=720] [ss=1]  > ppm stream
// film proj <frame> x y z               pixel position at 1080x1920, for overlay labels
// film frames                           total frame count
template <class Film> int clayMain(int argc, char** argv, const Show& show) {
#ifdef _WIN32
    _setmode(_fileno(stdout), _O_BINARY);
#endif
    initFont();
    if (argc >= 2 && std::string(argv[1]) == "frames") { std::printf("%d\n", show.frames); return 0; }
    if (argc >= 6 && std::string(argv[1]) == "proj") {
        int f = std::atoi(argv[2]);
        int a, b; double w; setsFor(show, f, a, b, w);
        Film F; F.t = f / double(FPS); F.set = b; F.setup();
        V p{std::atof(argv[3]), std::atof(argv[4]), std::atof(argv[5])};
        V d = p - F.cam;
        double z = dot(d, F.fw), x = dot(d, F.rt) / z, y = dot(d, F.upv) / z;
        double px = (x / (F.tanHalf * 9.0 / 16.0) + 1) / 2 * 1080, py = (1 - y / F.tanHalf) / 2 * 1920;
        std::printf("%.0f %.0f\n", px, py);
        return 0;
    }
    if (argc < 3) { std::fprintf(stderr, "usage: film <first> <last> [width=720] [supersample=1]\n"); return 1; }
    int first = std::clamp(std::atoi(argv[1]), 0, show.frames - 1), last = std::clamp(std::atoi(argv[2]), first, show.frames - 1);
    int W = std::clamp((argc > 3 ? std::atoi(argv[3]) : 720) / 9 * 9, 180, 2160);
    int ss = argc > 4 ? std::atoi(argv[4]) : 1;
    std::vector<unsigned char> buf;
    for (int f = first; f <= last; ++f) {
        render<Film>(show, f, W, ss, buf);
        std::fprintf(stdout, "P6\n%d %d\n255\n", W, W * 16 / 9);
        std::fwrite(buf.data(), 1, buf.size(), stdout);
        std::fflush(stdout);
        std::fprintf(stderr, "\rframe %d (%d-%d)", f, first, last);
    }
    std::fprintf(stderr, "\n");
    return 0;
}